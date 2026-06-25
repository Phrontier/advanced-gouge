#!/usr/bin/env python3
from __future__ import annotations

import csv
import json
import os
import re
import shutil
import subprocess
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import pdfplumber
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "systems"
TMP = Path("/private/tmp/advanced_gouge_systems_practice_pages_150")
PYTHON = Path("/Users/conwaybolt/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3")
PDFTOPPM = Path("/Users/conwaybolt/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pdftoppm")

PRIMARY_PDF = Path("/Users/conwaybolt/Downloads/T-44C systems.pdf")
CAI_PDF = Path("/Users/conwaybolt/Downloads/Sys CAI Questions.pdf")
PRACTICE_PDF = Path("/Users/conwaybolt/Downloads/Systems Practice Test (150 Questions) - Answers.pdf")
REVIEW_PDF = Path("/Users/conwaybolt/Downloads/Systems Review Questions.docx.pdf")

SOURCE_PRIORITY = {
    "T-44C systems.pdf": 4,
    "Systems Practice Test (150 Questions) - Answers.pdf": 3,
    "Sys CAI Questions.pdf": 2,
    "Systems Review Questions.docx.pdf": 1,
}

DECKS = [
    {
        "id": "systems-review",
        "slug": "systems-review",
        "title": "T-44C Systems - Primary",
        "description": "High-quality T-44C Systems questions generated only from the primary source PDF.",
        "sourceLabel": "T-44C systems.pdf",
        "exportName": "primarySystemsCards",
        "prefix": "sys-pri",
    },
    {
        "id": "systems-cai-questions",
        "slug": "systems-cai-questions",
        "title": "Systems CAI Questions",
        "description": "Supplemental Systems CAI question bank kept separate from the primary deck.",
        "sourceLabel": "Sys CAI Questions.pdf",
        "exportName": "systemsCaiCards",
        "prefix": "sys-cai",
    },
    {
        "id": "systems-practice-test",
        "slug": "systems-practice-test",
        "title": "Systems Practice Test",
        "description": "Supplemental scanned practice-test questions with selected answers detected from the source.",
        "sourceLabel": "Systems Practice Test (150 Questions) - Answers.pdf",
        "exportName": "systemsPracticeTestCards",
        "prefix": "sys-prac",
    },
    {
        "id": "systems-review-questions",
        "slug": "systems-review-questions",
        "title": "Systems Review Questions",
        "description": "Supplemental Systems review-sheet questions kept separate from the primary deck.",
        "sourceLabel": "Systems Review Questions.docx.pdf",
        "exportName": "systemsReviewQuestionCards",
        "prefix": "sys-rev",
    },
]

DECK_BY_ID = {deck["id"]: deck for deck in DECKS}
SOURCE_TO_DECK = {
    PRIMARY_PDF.name: "systems-review",
    CAI_PDF.name: "systems-cai-questions",
    PRACTICE_PDF.name: "systems-practice-test",
    REVIEW_PDF.name: "systems-review-questions",
}


@dataclass
class Candidate:
    question: str
    answer: str
    choices: list[str] = field(default_factory=list)
    source: str = ""
    page: int | None = None
    notes: list[str] = field(default_factory=list)
    generated_distractors: bool = False


def clean_text(value: str) -> str:
    value = value.replace("\u2022", "").replace("\uf0a7", "")
    value = value.replace("(cid:0)", " -> ")
    value = re.sub(r"\s+", " ", value)
    value = value.strip(" -\t\n\r")
    fixes = {
        "useble": "usable",
        "exhause": "exhaust",
        "luburicates": "lubricates",
        "Pnuematic": "Pneumatic",
        "pressuziation": "pressurization",
        "Deg F": "deg F",
        "Deg C": "deg C",
        "T44": "T-44C",
        "T44C": "T-44C",
    }
    for wrong, right in fixes.items():
        value = value.replace(wrong, right)
    return value.strip()


def normalize_for_key(value: str) -> str:
    value = clean_text(value).lower()
    value = re.sub(r"\([^)]*\)", " ", value)
    value = re.sub(r"[_\W]+", " ", value)
    value = re.sub(r"\b(the|a|an|of|to|and|or|in|is|are|with|which|what|when|while)\b", " ", value)
    return re.sub(r"\s+", " ", value).strip()


def stable_slug(value: str) -> str:
    value = normalize_for_key(value)
    parts = value.split()[:8]
    return "-".join(parts)[:72] or "item"


def question_type(question: str, answer: str, choices: list[str]) -> str:
    q = question.lower()
    a = answer.lower()
    if a in {"true", "false"} or "true/false" in q or "(t/f)" in q or "t or f" in q:
        return "true_false"
    if len(choices) == 2 and {c.lower() for c in choices} == {"true", "false"}:
        return "true_false"
    return "multiple_choice"


def make_question(text: str) -> str:
    text = clean_text(text)
    text = re.sub(r"\s+\?", "?", text)
    if text.endswith("?"):
        return text
    if "____" in text or "___" in text or text.lower().startswith(("select ", "choose ")):
        return text
    return text + "."


def strip_choice_prefix(text: str) -> tuple[str | None, str]:
    match = re.match(r"^([A-Da-d])[\.)]\s*(.*)$", text.strip())
    if match:
        return match.group(1).upper(), clean_text(match.group(2))
    return None, clean_text(text)


def rows_from_pdf(path: Path, split_x: float, min_top: float = 0, max_top: float = 760) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with pdfplumber.open(path) as pdf:
        for page_number, page in enumerate(pdf.pages, start=1):
            words = page.extract_words(use_text_flow=False, keep_blank_chars=False)
            grouped: list[list[dict[str, Any]]] = []
            for word in sorted(words, key=lambda w: (round(w["top"] / 3) * 3, w["x0"])):
                top = float(word["top"])
                if top < min_top or top > max_top:
                    continue
                if grouped and abs(float(grouped[-1][0]["top"]) - top) <= 4:
                    grouped[-1].append(word)
                else:
                    grouped.append([word])
            for group in grouped:
                left = " ".join(w["text"] for w in group if float(w["x0"]) < split_x)
                right = " ".join(w["text"] for w in group if float(w["x0"]) >= split_x)
                rows.append(
                    {
                        "page": page_number,
                        "top": min(float(w["top"]) for w in group),
                        "left": clean_text(left),
                        "right": clean_text(right),
                    }
                )
    return rows


def append_candidate(candidates: list[Candidate], question: str, answer: str, choices: list[str], source: str, page: int | None, notes: list[str] | None = None) -> None:
    question = make_question(question)
    answer = clean_text(answer)
    choices = dedupe_preserve([clean_text(c) for c in choices if clean_text(c)])
    if not question or not answer:
        return
    if len(question) < 4 or len(answer) < 1:
        return
    candidates.append(Candidate(question=question, answer=answer, choices=choices, source=source, page=page, notes=notes or []))


def dedupe_preserve(values: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for value in values:
        key = normalize_for_key(value)
        if key and key not in seen:
            result.append(value)
            seen.add(key)
    return result


def extract_primary() -> list[Candidate]:
    rows = rows_from_pdf(PRIMARY_PDF, split_x=360, min_top=55, max_top=740)
    candidates: list[Candidate] = []
    current_question: list[str] = []
    current_choices: list[str] = []
    current_page: int | None = None
    pending_answer: str | None = None

    def flush(answer: str | None = None):
        nonlocal current_question, current_choices, current_page, pending_answer
        final_answer = answer or pending_answer
        if final_answer and current_question:
            append_candidate(
                candidates,
                " ".join(current_question),
                final_answer,
                current_choices,
                PRIMARY_PDF.name,
                current_page,
                ["Primary source"] if current_choices else ["Primary source; source supplied no choices"],
            )
        current_question = []
        current_choices = []
        current_page = None
        pending_answer = None

    for row in rows:
        left = row["left"]
        right = row["right"]
        if not left and not right:
            continue
        if left.startswith("T-44C systems") or left.startswith("Study online") or re.match(r"^\d+ / \d+", left):
            continue
        label, choice_text = strip_choice_prefix(left)
        if label:
            current_choices.append(choice_text)
            if right:
                pending_answer = right
            continue
        if current_question and pending_answer:
            flush()
        if right and not current_question and left:
            current_question = [left]
            current_page = row["page"]
            pending_answer = right
            continue
        if left:
            if current_question and pending_answer and right:
                flush()
            if current_question and pending_answer and not right:
                current_question.append(left)
                continue
            if current_question and not current_choices and re.search(r"[.?)]$", " ".join(current_question)) and right:
                flush()
            if not current_question:
                current_page = row["page"]
            current_question.append(left)
        if right:
            pending_answer = right
    flush()
    return candidates


def extract_cai() -> list[Candidate]:
    with pdfplumber.open(CAI_PDF) as pdf:
        text = "\n".join(page.extract_text() or "" for page in pdf.pages)
    candidates: list[Candidate] = []
    blocks = re.split(r"(?m)^(?=\d+\.\s)", text)
    for block in blocks:
        block = block.strip()
        if not re.match(r"^\d+\.\s", block):
            continue
        block = re.sub(r"(?m)^BIV$|^VT-31$|^26-21$", "", block).strip()
        lines = [clean_text(line) for line in block.splitlines() if clean_text(line)]
        if not lines:
            continue
        first = re.sub(r"^\d+\.\s*", "", lines[0])
        q_lines = [first]
        answer_lines: list[str] = []
        in_answer = False
        for line in lines[1:]:
            if re.match(r"^[a-z]\.\s*", line):
                in_answer = True
                answer_lines.append(re.sub(r"^[a-z]\.\s*", "", line))
            elif in_answer:
                if re.match(r"^\d+\.\s", line):
                    break
                answer_lines.append(line)
            else:
                q_lines.append(line)
        question = " ".join(q_lines)
        answer = "; ".join(a for a in answer_lines if a and not a.startswith("*"))
        append_candidate(candidates, question, answer, [], CAI_PDF.name, None, ["Supplemental CAI source; source supplied no choices"])
    return candidates


def extract_review() -> list[Candidate]:
    rows = rows_from_pdf(REVIEW_PDF, split_x=310, min_top=245, max_top=745)
    candidates: list[Candidate] = []
    q_parts: list[str] = []
    a_parts: list[str] = []
    current_page: int | None = None

    def flush():
        nonlocal q_parts, a_parts, current_page
        if q_parts and a_parts:
            append_candidate(
                candidates,
                " ".join(q_parts),
                "; ".join(a_parts),
                [],
                REVIEW_PDF.name,
                current_page,
                ["Supplemental review source; source supplied no choices"],
            )
        q_parts = []
        a_parts = []
        current_page = None

    for row in rows:
        left = row["left"]
        right = row["right"]
        new_left = left.startswith("●") or bool(left and not q_parts and right)
        if new_left and q_parts:
            flush()
        if left:
            if not current_page:
                current_page = row["page"]
            q_parts.append(left.lstrip("● ").strip())
        if right:
            a_parts.append(right.lstrip("● o ").strip())
    flush()
    return candidates


def render_practice_pages() -> list[Path]:
    TMP.mkdir(parents=True, exist_ok=True)
    existing = sorted(TMP.glob("practice-norm-*.png"))
    if len(existing) >= 45:
        return existing
    subprocess.run(
        [str(PDFTOPPM), "-png", "-r", "150", str(PRACTICE_PDF), str(TMP / "practice")],
        check=True,
    )
    normalized: list[Path] = []
    for image in sorted(TMP.glob("practice-*.png")):
        if image.name.startswith("practice-norm-"):
            continue
        output = image.with_name(image.name.replace("practice-", "practice-norm-"))
        Image.open(image).convert("RGB").save(output, optimize=False)
        normalized.append(output)
    return sorted(normalized)


def blue_dot_centers(image_path: Path) -> list[tuple[float, float]]:
    image = Image.open(image_path).convert("RGB")
    pixels = image.load()
    width, height = image.size
    blue: set[tuple[int, int]] = set()
    for y in range(height):
        for x in range(width):
            r, g, b = pixels[x, y]
            if b > 135 and g > 70 and r < 95 and b > r * 2:
                blue.add((x, y))
    seen: set[tuple[int, int]] = set()
    centers: list[tuple[float, float]] = []
    for point in list(blue):
        if point in seen:
            continue
        stack = [point]
        seen.add(point)
        xs: list[int] = []
        ys: list[int] = []
        while stack:
            x, y = stack.pop()
            xs.append(x)
            ys.append(y)
            for nx in (x - 1, x, x + 1):
                for ny in (y - 1, y, y + 1):
                    if (nx, ny) in blue and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
        if len(xs) > 25:
            centers.append((sum(xs) / len(xs), sum(ys) / len(ys)))
    return sorted(centers, key=lambda p: p[1])


def ocr_practice(images: list[Path]) -> list[dict[str, Any]]:
    cache = OUTPUT / "practice_ocr_lines.json"
    if cache.exists():
        cached = json.loads(cache.read_text())
        if cached:
            return cached
    tsv_cache = OUTPUT / "practice_ocr_lines.tsv"
    if tsv_cache.exists() and tsv_cache.stat().st_size > 0:
        lines: list[dict[str, Any]] = []
        for row in tsv_cache.read_text().splitlines():
            parts = row.split("\t", 6)
            if len(parts) != 7:
                continue
            lines.append(
                {
                    "page": int(parts[0]),
                    "x": float(parts[1]),
                    "y": float(parts[2]),
                    "width": float(parts[3]),
                    "height": float(parts[4]),
                    "confidence": float(parts[5]),
                    "text": parts[6],
                }
            )
        cache.write_text(json.dumps(lines, indent=2, sort_keys=True))
        return lines
    lines: list[dict[str, Any]] = []
    swift_template = r'''
import AppKit
import Foundation
import Vision
let path = __PATH__
let page = __PAGE__
let url = URL(fileURLWithPath: path)
guard let image = NSImage(contentsOf: url),
      let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil)
else { fatalError("image") }
let imageWidth = Double(cgImage.width)
let imageHeight = Double(cgImage.height)
let request = VNRecognizeTextRequest { request, error in
    if let error {
        fputs("OCR failed: \(error)\n", stderr)
        return
    }
    guard let observations = request.results as? [VNRecognizedTextObservation] else { return }
    for observation in observations {
        guard let candidate = observation.topCandidates(1).first else { continue }
        let box = observation.boundingBox
        let text = candidate.string.replacingOccurrences(of: "\t", with: " ").replacingOccurrences(of: "\n", with: " ")
        print("\(page)\t\(box.minX * imageWidth)\t\((1.0 - box.maxY) * imageHeight)\t\(box.width * imageWidth)\t\(box.height * imageHeight)\t\(candidate.confidence)\t\(text)")
    }
}
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
try handler.perform([request])
'''
    for image in images:
        page_match = re.search(r"(\d+)$", image.stem)
        page = int(page_match.group(1)) if page_match else len(lines) + 1
        code = swift_template.replace("__PATH__", json.dumps(str(image))).replace("__PAGE__", str(page))
        env = os.environ.copy()
        env.pop("CLANG_MODULE_CACHE_PATH", None)
        env.pop("SWIFT_MODULE_CACHE_PATH", None)
        result = subprocess.run(["swift", "-e", code], check=True, capture_output=True, text=True, env=env)
        for row in result.stdout.splitlines():
            parts = row.split("\t", 6)
            if len(parts) != 7:
                continue
            lines.append(
                {
                    "page": int(parts[0]),
                    "x": float(parts[1]),
                    "y": float(parts[2]),
                    "width": float(parts[3]),
                    "height": float(parts[4]),
                    "confidence": float(parts[5]),
                    "text": parts[6],
                }
            )
    cache.write_text(json.dumps(lines, indent=2, sort_keys=True))
    return lines


def extract_practice() -> tuple[list[Candidate], list[dict[str, Any]]]:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    images = render_practice_pages()
    lines = ocr_practice(images)
    by_page: dict[int, list[dict[str, Any]]] = defaultdict(list)
    for line in lines:
        by_page[int(line["page"])].append(line)
    blue_by_page = {int(re.search(r"(\d+)$", image.stem).group(1)): blue_dot_centers(image) for image in images}
    diagnostics: list[dict[str, Any]] = []
    candidates: list[Candidate] = []

    def question_number(text: str) -> int | None:
        normalized = text.strip()
        normalized = re.sub(r"^[|Il]\s*", "1", normalized)
        normalized = re.sub(r"^B(?=\d)", "8", normalized)
        match = re.match(r"^(\d{1,3})\s*[:.\-]?", normalized)
        if match and (":" in normalized[:6] or "." in normalized[:6] or "-" in normalized[:6]):
            return int(match.group(1))
        if re.match(r"^\d{1,3}$", normalized):
            return int(normalized)
        return None

    def strip_question_number(text: str) -> str:
        normalized = text.strip()
        normalized = re.sub(r"^[|Il]\s*", "1", normalized)
        normalized = re.sub(r"^B(?=\d)", "8", normalized)
        return clean_text(re.sub(r"^\d{1,3}\s*[:.\-]?\s*", "", normalized))

    def visual_rows(lines_for_page: list[dict[str, Any]]) -> list[dict[str, Any]]:
        rows: list[list[dict[str, Any]]] = []
        for line in sorted(lines_for_page, key=lambda line: (line["y"], line["x"])):
            if rows and abs(rows[-1][0]["y"] - line["y"]) <= 16:
                rows[-1].append(line)
            else:
                rows.append([line])
        result = []
        for row in rows:
            row = sorted(row, key=lambda line: line["x"])
            text = clean_text(" ".join(str(line["text"]) for line in row))
            result.append(
                {
                    "text": text,
                    "x": min(float(line["x"]) for line in row),
                    "y": sum(float(line["y"]) for line in row) / len(row),
                    "height": max(float(line["height"]) for line in row),
                }
            )
        return result

    for page, page_lines in sorted(by_page.items()):
        page_rows = visual_rows(page_lines)
        selected_ys = [center[1] for center in blue_by_page.get(page, [])]
        question_starts = [i for i, line in enumerate(page_rows) if question_number(line["text"]) is not None]
        question_starts.append(len(page_rows))
        for start, end in zip(question_starts, question_starts[1:]):
            chunk = page_rows[start:end]
            if not chunk:
                continue
            first = chunk[0]
            q_number = question_number(first["text"])
            if q_number is None:
                continue
            question_lines = [strip_question_number(first["text"])]
            choice_lines: list[dict[str, Any]] = []
            choice_started = False
            for line in chunk[1:]:
                text = clean_text(line["text"])
                if not text or text.lower().startswith(("student", "date", "page", "t-44c systems", "-44c systems")):
                    continue
                bare_symbol = normalize_for_key(text) in {"o", "0"} or text in {"•", "O", "o", "|"}
                is_choice = line["y"] > first["y"] + 30 and (line["x"] < 150 or choice_started) and not question_number(text)
                if is_choice:
                    choice_started = True
                    if bare_symbol and choice_lines and abs(choice_lines[-1]["y"] - line["y"]) <= 18:
                        continue
                    choice_lines.append({**line, "text": text})
                elif not choice_started:
                    question_lines.append(text)
            question = " ".join(question_lines)
            choices = [clean_text(c["text"].lstrip("•oO0| ").strip()) for c in choice_lines]
            choices = [c for c in choices if c and not re.match(r"^\d+\s*[:.]", c)]
            if not choices:
                continue
            chosen = None
            meaningful_choices = [c for c in choice_lines if clean_text(c["text"].lstrip("•oO0| ").strip())]
            best_distance = 9999.0
            for c in meaningful_choices:
                cy = c["y"] + c["height"] / 2
                distance = min([abs(cy - sy) for sy in selected_ys] or [9999.0])
                if distance < best_distance and distance < 28:
                    best_distance = distance
                    chosen = clean_text(c["text"].lstrip("•oO0| ").strip())
            diagnostics.append({"page": page, "question_number": q_number, "choices": len(choices), "selected": chosen})
            if chosen:
                append_candidate(
                    candidates,
                    question,
                    chosen,
                    choices,
                    PRACTICE_PDF.name,
                    page,
                    ["Scanned practice test; selected answer detected from blue dot"],
                )
    return candidates, diagnostics


def clean_answer_label(value: str) -> str:
    value = clean_text(value)
    value = re.sub(r"^[A-Ea-e][\.)]\s*", "", value)
    return clean_text(value)


def clean_choice_text(value: str) -> str:
    value = clean_answer_label(value)
    value = re.split(r"\s+[A-E]\.\s+", value, maxsplit=1)[0]
    return clean_text(value)


def align_answer_to_choice(answer: str, choices: list[str]) -> str:
    answer_key = normalize_for_key(answer)
    for choice in choices:
        if answer_key and answer_key == normalize_for_key(choice):
            return choice
    for choice in choices:
        choice_key = normalize_for_key(choice)
        if answer_key and answer_key in choice_key and len(choice_key) > len(answer_key):
            return choice
    return answer


def recover_primary_candidates(candidates: list[Candidate]) -> tuple[list[Candidate], list[dict[str, Any]]]:
    recovered: list[Candidate] = []
    audit: list[dict[str, Any]] = []

    def add(source: Candidate, question: str, answer: str, choices: list[str], reason: str) -> None:
        append_candidate(
            recovered,
            question,
            answer,
            choices,
            PRIMARY_PDF.name,
            source.page,
            [f"Primary recovery: {reason}"],
        )
        audit.append(
            {
                "sourceQuestion": source.question,
                "sourceAnswer": source.answer,
                "page": source.page,
                "recoveredQuestion": question,
                "recoveredAnswer": answer,
                "reason": reason,
            }
        )

    for item in candidates:
        q = clean_text(item.question)
        a = clean_answer_label(item.answer)
        nq = normalize_for_key(q)
        na = normalize_for_key(a)

        if "t 44c length height wingspan" in nq:
            choices = ["35ft 6in", "14ft 2.6in", "50ft 2.9 in", "20 kts"]
            add(item, "What is the T-44C length?", "35ft 6in", choices, "split dimensions into atomic cards")
            add(item, "What is the T-44C height?", "14ft 2.6in", choices, "split dimensions into atomic cards")
            add(item, "What is the T-44C wingspan?", "50ft 2.9 in", choices, "split dimensions into atomic cards")

        if "all landings" in nq and "maximum sink rate" in nq:
            add(item, "What type of landings are required in the T-44C?", "flared", ["flared", "non-flared", "power-off", "touch-and-go only"], "split landing limit into atomic cards")
            add(item, "What is the maximum T-44C sink rate at touchdown?", "600fpm", ["600fpm", "500fpm", "700fpm", "800fpm"], "split landing limit into atomic cards")

        if "maximum ramp weight" in nq and "takeoff weight" in nq and "maximum landing weight" in nq:
            choices = ["9710lbs", "9650lbs", "9168lbs", "9900lbs"]
            add(item, "What is the maximum ramp weight of the T-44C?", "9710lbs", choices, "split aircraft weights into atomic cards")
            add(item, "What is the maximum takeoff weight of the T-44C?", "9650lbs", choices, "split aircraft weights into atomic cards")
            add(item, "What is the maximum landing weight of the T-44C?", "9168lbs", choices, "split aircraft weights into atomic cards")

        if "vmo" in nq and "below" in nq and "decreases" in nq:
            add(item, "What is T-44C Vmo below 15,500 ft MSL?", "227KIAS", ["227KIAS", "220KIAS", "145KIAS", "110KIAS"], "split Vmo statement into atomic cards")
            add(item, "Above what altitude does T-44C Vmo begin decreasing?", "15,500ft", ["15,500ft", "13,000ft", "18,500ft", "31,000ft"], "split Vmo statement into atomic cards")
            add(item, "How much does T-44C Vmo decrease per 1,000 ft above 15,500 ft MSL?", "4KIAS", ["4KIAS", "5KIAS", "10KIAS", "20KIAS"], "split Vmo statement into atomic cards")

        if "fuel system capacity" in nq and "387 6" in na:
            add(item, "What is the total T-44C fuel system capacity?", "387.6 US Gallons", ["387.6 US Gallons", "384 US Gallons", "300 lbs", "28 gallons"], "split fuel capacity statement into atomic cards")
            add(item, "How much of the T-44C fuel system capacity is usable?", "384 US Gallons", ["384 US Gallons", "387.6 US Gallons", "300 lbs", "28 gallons"], "split fuel capacity statement into atomic cards")
        if "wet compass big 5" in nq:
            add(item, "What are the wet-compass big five items?", "windshield deice, windshield wipers, air conditioner, electric heat, vent blower", ["windshield deice, windshield wipers, air conditioner, electric heat, vent blower", "windshield heat, prop deice, cabin heat, vent blower, pitot heat", "wet compass, turn indicator, ESIS, RTU, audio panel", "air conditioner, cabin dump, safety valve, outflow valve, ram air door"], "recover wet-compass big-five list")

        if "natops start procedures" in nq and "1090" in na and "925" in na:
            add(item, "What is the maximum ITT allowed on start?", "1090 C", ["1090 C", "925 C", "790 C", "765 C"], "split NATOPS start ITT limits into atomic cards")
            add(item, "During start, when should the condition lever be moved to FUEL CUTOFF for rising ITT?", "925 C", ["925 C", "1090 C", "790 C", "765 C"], "split NATOPS start ITT limits into atomic cards")

        if "compressor stalls" in nq and "progressive bleed valve" in na:
            add(item, "What prevents compressor stalls at low N1 speeds?", "Compressor progressive bleed valve", ["Compressor progressive bleed valve", "Electrically controlled bleed air valve", "Flow control valve", "Fuel control heat"], "recover compressor bleed-valve fact from wrapped item")
        if nq == "cycles you may not be" and "able obtain takeoff power" in na:
            add(item, "If the compressor progressive bleed valve fails to close completely, what may happen during takeoff?", "You may not be able to obtain takeoff power", ["You may not be able to obtain takeoff power", "The engine will immediately flame out", "The propeller will feather automatically", "The boost pump will fail"], "recover compressor bleed-valve symptom")
        if nq == "you may have" and "advance power lever" in na:
            add(item, "If the compressor progressive bleed valve fails to close completely, what may be required for cruise power?", "Advance the power lever farther forward than normal", ["Advance the power lever farther forward than normal", "Retard the condition lever to low idle", "Open the crossfeed valve", "Turn the prop sync switch off"], "recover compressor bleed-valve cruise symptom")

        if (("oil system" in nq and "capacity" in nq) or "measured by oil dipstick" in nq) and ("14 quarts" in na or "5 quarts" in na):
            add(item, "What is each engine oil system's total capacity?", "14 Quarts", ["14 Quarts", "9 quarts", "5 Quarts", "20 quarts"], "split oil quantity statement into atomic cards")
            add(item, "How much oil in the tank is measurable by the dipstick?", "5 Quarts", ["5 Quarts", "14 Quarts", "9 quarts", "20 quarts"], "split oil quantity statement into atomic cards")

        if "maximum torque allowed for takeoff" in nq and ("1315" in na or "1520" in na):
            add(item, "What is the maximum takeoff torque at 2200 RPM on a standard day at sea level?", "1315 ft-lbs", ["1315 ft-lbs", "1520 ft-lbs", "2500 ft-lbs", "790 ft-lbs"], "recover takeoff torque limit")
            add(item, "What is the maximum takeoff torque at 1900 RPM on a standard day at sea level?", "1520 ft-lbs", ["1520 ft-lbs", "1315 ft-lbs", "2500 ft-lbs", "790 ft-lbs"], "recover takeoff torque limit")

        if "itt gauges" in nq and "n1 and n2" in na:
            add(item, "Where do the ITT gauges sense hot gases?", "between the N1 and N2 turbines", ["between the N1 and N2 turbines", "in the exhaust stacks", "in the combustion chamber prior to the N1 compressor turbine", "between the axial and centrifugal compressors"], "recover ITT probe location from wrapped item")

        if "select the true statement" in nq and "fire detector" in na:
            add(item, "Which statement about the T-44C fire detector system is true?", "The T-44C fire detector system detects infrared radiation", ["The T-44C fire detector system detects infrared radiation", "The fire extinguisher agent consists of two pounds of carbon dioxide", "The fire extinguisher squib cannot be fired unless the battery is ON", "The fire detector system operates with battery and generators OFF"], "recover fire detector multiple-choice item")

        if "power lever movement flight range controls" in nq and "n1" in na:
            add(item, "What does power lever movement in the flight (alpha) range control?", "N1", ["N1", "propeller blade angle", "fuel cutoff only", "starter-generator output"], "split alpha/beta power-lever statement")
            add(item, "What does power lever movement in the beta range control?", "prop pitch (blade angle)", ["prop pitch (blade angle)", "N1", "fuel cutoff only", "starter-generator output"], "split alpha/beta power-lever statement")

        if "el paso" in nq and "itt limit" in na:
            add(item, "On a very hot day at El Paso, what limit will you probably reach first on takeoff?", "the ITT limit of 790 C before the torque limit", ["the ITT limit of 790 C before the torque limit", "the torque limit of 1315 ft-lb before the ITT limit", "the ITT limit of 790 deg F before the torque limit", "the torque limiter due to high density altitude"], "recover hot-and-high power-limit scenario")

        if "beginning of the reverse range" in nq or "prop pitch from" in nq:
            add(item, "From the beginning of reverse range to full reverse, what blade-angle range is controlled?", "5 to -11 degrees", ["5 to -11 degrees", "15 to -5 degrees", "25 to 35 degrees", "87 degrees"], "split reverse-range propeller statement")
            add(item, "What happens to N1 as the power lever moves from the beginning of reverse range to full reverse?", "Increase N1 RPM", ["Increase N1 RPM", "Decrease N1 RPM", "Feather the propeller", "Disarm autofeather"], "split reverse-range propeller statement")

        if "propeller rpm increase to 2200" in nq or "propeller linkage failure" in na:
            add(item, "If propeller RPM increases to 2200 RPM and the prop lever cannot reduce it, what has failed?", "Propeller Linkage Failure", ["Propeller Linkage Failure", "Primary governor", "Overspeed governor", "Fuel topping governor"], "recover propeller linkage failure scenario")

        if "simulat" in nq and "engine failure" in nq and "deactivation" in na:
            add(item, "With autofeather armed, what happens if a power lever is retarded to idle to simulate an engine failure?", "Deactivation of the autofeather system", ["Deactivation of the autofeather system", "The right prop feathers", "The left AUTOFEATHER ARMED light flashes", "Only the right AUTOFEATHER ARMED light extinguishes"], "recover autofeather simulated-failure scenario")

        if "reduction gearbox" in nq and "2420" in na:
            add(item, "Above what propeller speed can reduction gearbox and/or engine power turbine damage occur?", "2420 RPM", ["2420 RPM", "2332 RPM", "2288 RPM", "2200 RPM"], "recover propeller overspeed damage limit")
        if "lower blade angles" in nq and "oil pressure" in na:
            add(item, "What drives propeller blades toward lower blade angles?", "Oil Pressure", ["Oil Pressure", "Feathering spring", "Blade shank counterweights", "Return springs"], "recover propeller low-pitch force")

        if "prop governor test" in nq or "overspeed governor" == na:
            add(item, "What does the PROP GOVERNOR TEST switch test?", "Overspeed Governor", ["Overspeed Governor", "Primary governor", "Fuel topping governor", "Propeller synchrophaser"], "recover prop governor test item")

        if "fuel crossfeed light" in nq and "failed boost" in na:
            add(item, "What does a yellow FUEL CROSSFEED light with a flashing fault warning indicate?", "A boost pump failure; the crossfeed valve can be closed to identify the failed pump", ["A boost pump failure; the crossfeed valve can be closed to identify the failed pump", "A crossfeed valve failure", "A transfer pump failure", "A normal suction-lift indication"], "recover crossfeed fault scenario")
        if "two hours into your cross country" in nq or "las vegas" in nq:
            add(item, "If one nacelle tank reads lower with no annunciators and switches normal, what may have failed?", "the nacelle low-level float switch; transfer override should not be used", ["the nacelle low-level float switch; transfer override should not be used", "the transfer pump; use transfer override", "the boost pump; open crossfeed", "nothing; this is always normal"], "recover fuel-quantity float-switch scenario")
        if "good news" in nq and "suction lift" in nq:
            add(item, "What is the good news and bad news of using suction lift instead of crossfeed after a boost pump failure?", "all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft", ["all fuel remains usable, but the engine can lose power or flame out in a rapid climb above 13,000 ft", "range is normal with no bad news", "crossfeed must stay open and fuel imbalance is impossible", "gravity feed begins when the nacelle tank falls below 3/8 full"], "recover suction-lift tradeoff")
        if "crossfeeding requires crossfeed valve open" in nq or "feeding side boost pump on receiving side boost pump off" in na:
            add(item, "To extend range single-engine using crossfeed, how should the boost pumps be configured?", "feeding side boost pump on, receiving side boost pump off", ["feeding side boost pump on, receiving side boost pump off", "feeding side boost pump off, receiving side boost pump on", "both boost pumps on", "both boost pumps off"], "recover single-engine crossfeed setup")
        if "right transfer pump circuit breaker" in nq and "28 gallons" in na:
            add(item, "If the right transfer pump circuit breaker pops and cannot be reset, what is the correct result?", "the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light", ["the RH transfer pump is inoperative; up to 28 gallons are unusable; no RH NO FUEL TRANSFER light", "the RH transfer pump operates in override", "the RH NO FUEL TRANSFER light illuminates after 30 seconds", "the right boost pump suctions fuel from the wing tanks"], "recover transfer-pump circuit-breaker scenario")

        if "parking brake" in nq and "left seat brake pedals" in na:
            add(item, "Which brake pedals can set the parking brake?", "left seat brake pedals", ["left seat brake pedals", "right seat brake pedals", "either left or right seat brake pedals", "neither seat; it is electrically set"], "recover parking brake fact")
        if "nosewheel steering" in nq and "48" in na:
            add(item, "When augmented by main wheel braking, how far can the nosewheel deflect left or right of center?", "48 degrees", ["48 degrees", "43 degrees", "15 degrees", "87 degrees"], "recover nosewheel steering limit")
        if "wheels up warning system" in nq and "79 n1" in na:
            add(item, "With a nose gear unsafe indication, when will the wheels-up warning system activate?", "if both power levers are retarded below 79% N1", ["if both power levers are retarded below 79% N1", "any time the gear handle is down", "only with full flaps", "only when one power lever is below 85% N1"], "recover wheels-up warning condition")
        if "unsafe right main landing gear" in nq and "prop sync" in na:
            add(item, "Which switch can help troubleshoot an unsafe right main landing gear with the handle down?", "PROP SYNC switch; right main uplock switch", ["PROP SYNC switch; right main uplock switch", "GRND MAX heat; generator load", "PROP GOVERNOR TEST switch; left main uplock", "Cabin dump switch; safety valve"], "recover right-main gear troubleshooting")
        if "unsafe left main landing gear" in nq and "grnd max" in na:
            add(item, "How can an unsafe left main landing gear be checked with the gear handle down?", "turn electric heat to GRND MAX and observe a generator load increase", ["turn electric heat to GRND MAX and observe a generator load increase", "turn PROP SYNC on and observe the PROP SYNC light", "press WARNING HORN SILENCE", "place CABIN PRESS CONTROL to DUMP"], "recover left-main gear troubleshooting")
        if "warning horn silence" in nq:
            add(item, "When will the landing gear WARNING HORN SILENCE button work?", "If the flaps are up or at the approach position", ["If the flaps are up or at the approach position", "Only with full flaps", "Only below 79% N1", "Only with the gear handle up"], "recover gear warning horn silence condition")
        if "cabin press control" in nq and "dump" in nq:
            add(item, "When may CABIN PRESS CONTROL be placed to DUMP, and what does it do?", "fume elimination; opens the safety valve and ram air door", ["fume elimination; opens the safety valve and ram air door", "normal climb; closes the safety valve", "gear troubleshooting; opens the outflow valve only", "emergency descent; closes the ram air door"], "recover cabin dump function")

        if "starter generator" in nq and "28vdc" in na:
            add(item, "What output is each T-44C starter-generator rated to provide?", "28VDC with a rated output of 250 amps", ["28VDC with a rated output of 250 amps", "24 VDC with a rated output of 42 amps", "28 VAC with a rated output of 250 amps", "24 VDC for 5 amp-hours"], "recover starter-generator rating")
        if "hot battery bus" in nq or "hot battery bus" in na:
            add(item, "Which DC bus is always powered when the main battery is connected?", "the hot battery bus", ["the hot battery bus", "the avionics essential bus", "the No. 1 fuel bus", "the main avionics bus"], "recover hot battery bus fact")
        if "right current limiter fails" in nq:
            add(item, "If the right current limiter fails while both generators are online, what equipment is lost?", "No equipment is lost, but the generators cannot operate in parallel", ["No equipment is lost, but the generators cannot operate in parallel", "The copilot PFD is lost", "The right fuel quantity gauge goes to zero", "All right-side buses are deenergized"], "recover current limiter failure effect")
        if "current limiter fails in flight" in nq and "load meter split" in na:
            add(item, "If the right current limiter fails in flight with no other malfunctions, what might the crew notice?", "possibly nothing, or a load-meter split greater than 0.1", ["possibly nothing, or a load-meter split greater than 0.1", "the right fuel quantity gauge reads zero", "a battery discharge with no generator lights", "loss of the copilot flight director"], "recover current-limiter indication")
        if "gen control box undervoltage" in nq:
            add(item, "At what voltage does generator control box undervoltage protection activate?", "18V", ["18V", "20V", "24V", "31V"], "recover generator undervoltage threshold")
        if "engine shp" in nq:
            add(item, "What shaft horsepower is the T-44C engine rated at?", "550", ["550", "750", "850", "1,315"], "recover engine SHP")
        if "manufactured" in nq and "wichita" in na:
            add(item, "Where is the T-44C manufactured?", "Wichita, Kansas", ["Wichita, Kansas", "Beechcraft, Texas", "Corpus Christi, Texas", "Pensacola, Florida"], "recover manufacturer location")
        if "external power" in nq or "external power recept" in nq:
            add(item, "Where is the external power receptacle located?", "right wing", ["right wing", "left wing", "nose baggage compartment", "aft fuselage"], "recover external power receptacle location")
        if "shutoff valve for fuel entering the fuel manifold" in nq:
            add(item, "What acts as the shutoff valve for fuel entering the fuel manifold?", "engine start control unit", ["engine start control unit", "fuel topping governor", "boost pump", "crossfeed valve"], "recover fuel manifold shutoff component")
        if "full flaps" in nq:
            add(item, "How many degrees is full flaps?", "43 deg", ["43 deg", "35%", "15 deg", "48 degrees"], "recover full-flap angle")
        if "left gear uplock" in nq and "grd max" in na:
            add(item, "How can the left gear uplock be checked?", "GRD MAX; observe generator voltage/load", ["GRD MAX; observe generator voltage/load", "PROP SYNC; observe right main uplock", "Pull the master power circuit breaker", "Use the landing gear warning horn silence button"], "recover left gear uplock check")
        if "cabin pressure does not exceed 4 7" in nq:
            add(item, "Which valve ensures cabin pressure does not exceed 4.7 PSID?", "outflow valve", ["outflow valve", "safety valve", "ambient air solenoid", "flow control valve"], "recover cabin pressure valve")
        if "windshield heat" in nq and "95" in na:
            add(item, "When windshield heat is active, what surface temperature does the controller maintain?", "95 deg F", ["95 deg F", "70 deg F", "90 deg F", "10 to 99 C"], "recover windshield heat temperature")

    return [*candidates, *recovered], audit


def polish_primary_question(question: str, answer: str) -> str:
    question = clean_text(question)
    question = re.sub(r"^E\.\s*B,\s*C,\s*and\s*D\s+", "", question)
    question = re.sub(r"\s*\(True/False\)\s*", "", question, flags=re.IGNORECASE)
    question = re.sub(r"_{2,}", "____", question)
    question = re.sub(r"(?<=[A-Za-z\)])____", " ____", question)
    question = re.sub(r"\s+([?.])", r"\1", question)
    question = question.strip(". ")

    lower = question.lower()
    if lower.startswith("in albuquerque") and "your takeoff" in lower:
        return "At Albuquerque, NM (field elevation 5355 ft MSL) on an August afternoon (40C), your takeoff will ____."
    if lower.startswith("in flight you shut down the left engine") and "single-engine crossfeed" in lower:
        return "After shutting down the left engine and using single-engine crossfeed to maximize range, which configuration is correct?"
    if lower.startswith("when actuating the landing gear, coasting and over-travel"):
        return "When actuating the landing gear, what prevents coasting and over-travel?"
    if lower == "t-44c length, height, wingspan":
        return "What are the T-44C length, height, and wingspan?"
    if lower == "max crosswind component":
        return "What is the maximum crosswind component for the T-44C?"
    if lower == "4 sources of dc power":
        return "What are the four sources of DC power on the T-44C?"
    if lower == "purpose of battery":
        return "What are the main purposes of the T-44C main battery?"
    if lower == "type of engine":
        return "What type of engine is installed on the T-44C?"
    if lower in {"t44 manufactured in", "t-44c manufactured in"}:
        return "Where is the T-44C manufactured?"
    if lower == "compression ratio":
        return "What is the T-44C engine compression ratio?"
    if lower == "rgb reduction ratio":
        return "What is the reduction gearbox ratio?"
    if lower == "flight idle":
        return "What blade angle corresponds to flight idle?"
    if lower == "beta":
        return "What blade-angle range defines beta?"
    if lower == "reverse":
        return "What blade-angle range defines reverse?"
    if lower == "fire extinguisher contains":
        return "What does each fire extinguisher contain?"
    if lower == "compressor bleed valve":
        return "At what N1 range does the compressor bleed valve operate?"
    if lower == "prop lever is connected to the":
        return "What is the prop lever connected to?"
    if lower == "condition lever is connected to the":
        return "What is the condition lever connected to?"
    if lower == "what is considered a feathered prop":
        return "What is considered a feathered propeller?"
    if lower == "vmca conditions":
        return "What are the T-44C Vmca conditions?"
    if lower == "nws deg of turn":
        return "What are the T-44C nosewheel steering turn limits?"
    if lower == "landing gear uses what switch":
        return "What switch position does the landing gear warning system use?"
    if lower == "autoignition solenoid":
        return "When does the autoignition solenoid operate?"
    if lower == "autofeather solenoid":
        return "When does the autofeather solenoid operate?"
    if lower == "can you operate weather radar on deck":
        return "Can you operate the weather radar on deck?"
    if lower == "external power receptable located":
        return "Where is the external power receptacle located?"
    if lower == "prop gov test resets to":
        return "What RPM range does the prop governor test reset to?"
    if lower == "fuel topping governor kicks in at":
        return "At what RPM does the fuel topping governor activate?"
    if lower == "overspeed governor keeps rpm below":
        return "What RPM limit does the overspeed governor maintain?"
    if lower == "fuel system capacity":
        return "What is the T-44C fuel system capacity?"
    if lower == "oil system capacity":
        return "What is the T-44C oil system capacity?"
    if lower == "oil tank capacity":
        return "What is the T-44C oil tank capacity?"
    if lower == "transfer pump rate":
        return "What is the transfer pump rate?"
    if lower == "how many fuel drains each wing":
        return "How many fuel drains are on each wing?"
    if lower == "boost pump psi":
        return "What pressure does the boost pump provide?"
    if lower == "what switch is only on copilot yoke":
        return "What switch is only on the copilot yoke?"
    if lower == "where is pilots go-around around switch":
        return "Where is the pilot's go-around switch?"
    if lower == "aileron trim tab deg":
        return "How many degrees of aileron trim-tab travel are available?"
    if lower == "approach flaps %":
        return "What flap setting is used for approach flaps?"
    if lower == "full flaps degrees":
        return "What is the full-flaps position?"
    if lower == "recommended manual gear extension speed":
        return "What is the recommended manual landing gear extension speed?"
    if lower == "how to check left gear uplock":
        return "How can the left gear uplock be checked?"
    if lower == "how many heating elements with electric heat in norm":
        return "How many heating elements operate with electric heat in NORM?"
    if lower == "what automatically turns of electric heater":
        return "What automatically turns off the electric heater?"
    if lower == "cabin pressure does not exceed 4.9":
        return "Which valve keeps cabin pressure from exceeding 4.9 PSID?"
    if lower == "cabin pressure does not exceed 4.7":
        return "Which valve keeps cabin pressure from exceeding 4.7 PSID?"
    if lower == "rate knob controller":
        return "What cabin climb/descent rate range is controlled by the rate knob?"
    if lower == "wet compass big 5":
        return "What are the wet-compass big five items?"
    if lower.startswith("wet compass big 5"):
        return "What are the wet-compass big five items?"
    if lower.startswith("air used to pressurize the main cabin"):
        return "Where is the air used to pressurize the main cabin taken from?"
    if lower.startswith("with the boost pump failed flying with crossfeed valve open"):
        return "With a boost pump failed, what is the effect of flying with the crossfeed valve open?"
    if "elevator trim tab is an anti-servo tab" in lower:
        return "True or false: The elevator trim tab is an anti-servo tab that moves in the same direction as the elevator?"
    if lower.startswith("battery can power"):
        return "In a dual-generator failure with a depleted main battery, what can the auxiliary battery power?"
    if lower.startswith("current limiter"):
        return "How many amps is the current limiter slow-blow fuse?"
    if lower.startswith("% of air is used for combustion") or "air is used for combustion" in lower:
        return "What percent of engine air is used for combustion, and what is the remaining air used for?"
    if lower.startswith("the speed of the compressor"):
        return "What is the compressor speed at 100%?"
    if lower.startswith("the landing gear are prevented from trying to extend"):
        return "What prevents the landing gear from trying to extend when pulling 3 Gs in flight?"
    if lower.startswith("the ____ has priority over the cockpit electric heater"):
        return "What has priority over the cockpit electric heater to prevent high generator loading?"
    if lower.startswith("with the landing gear handle down the switch"):
        return "Which switch can help troubleshoot an unsafe right main landing gear with the handle down?"
    if "engine failure after takeoff" in lower and "nose attitude" in lower:
        return "After an engine failure after takeoff, what Vyse speed should you maintain?"
    if lower.startswith("all landings must be"):
        return "What landing attitude and maximum sink rate are required for all T-44C landings?"

    if answer.lower() in {"true", "false"}:
        statement = question.rstrip("?")
        if not statement.lower().startswith("true or false"):
            return f"True or false: {statement}?"

    if lower.startswith(("select ", "choose ")):
        return question if question.endswith("?") else question + "."
    if "____" in question:
        return question if question.endswith((".", "?")) else question + "."
    if lower.endswith(" deg") or lower.endswith(" deg."):
        return f"What is the {question.rstrip('.')}?"
    if question.endswith("?"):
        return question
    if len(question.split()) <= 6 and not lower.startswith(("what ", "which ", "when ", "where ", "how ")):
        return f"What is the T-44C Systems value for {question}?"
    return question + "?"


def is_low_value_primary(item: Candidate) -> bool:
    if any(note.startswith("Primary recovery:") for note in item.notes):
        return False
    raw = clean_text(item.question)
    question = normalize_for_key(raw)
    answer = normalize_for_key(item.answer)
    atomic_recovered_patterns = [
        "t 44c length height wingspan",
        "all landings must be",
        "maximum ramp weight",
        "vmo",
        "fuel system capacity",
        "natops start procedures",
        "compressor stalls",
        "you may have",
        "maximum torque allowed for takeoff",
        "oil system has a total capacity",
        "power lever movement flight range controls",
        "beta range controls",
        "beginning of the reverse range",
        "prop pitch from",
        "propeller rpm increase to 2200",
        "left propeller rpm increase to 2200rpm",
        "will not reduce left propeller rpm",
        "procedure in natops will be successful in feathering prop",
        "procedure natops will be successful feathering prop",
        "reduction gearbox",
        "excess rpm prop blades driven lower blade angles",
        "left torque drops to 200 ft lbs",
        "prop governor test",
        "fuel crossfeed light",
        "two hours into your cross country",
        "good news using suction lift",
        "crossfeeding requires crossfeed valve open",
        "right transfer pump circuit breaker",
        "wheels up warning system",
        "unsafe right main landing gear",
        "unsafe left main landing gear",
        "parking brake",
        "nosewheel steering",
        "warning horn silence",
        "cabin press control switch",
        "starter generator located",
        "right current limiter fails",
        "gen control box undervoltage",
        "items powered only by hot battery bus",
        "engine shp",
        "manufactured",
        "external power recept",
        "shutoff valve for fuel entering fuel manifold",
        "full flaps degrees",
        "cabin pressure does not exceed 4 7",
        "windshield heat active",
        "wet compass big 5",
        "itt gauges",
        "select true statement",
    ]
    if any(pattern in question for pattern in atomic_recovered_patterns):
        return True
    if "total fuel system capacity is 387 6" in answer:
        return True
    if len(question) < 5 or len(answer) < 1:
        return True
    unusable_prefixes = (
        "cycles ",
        "pedals ",
        "measured by ",
        "lever to ",
        "high density altitude ",
        "the condition lever ",
        "of the ",
        "pump pump ",
        "regain fuel transfer ",
        "in a rapid climb above ",
        "be operated in override mode ",
        "right green autoignition ",
        "to ____ hours ",
        "will not see ",
        "elevator, ",
        "takeoff roll.",
        "with corresponding ",
        "handle out ",
        "deflected up to ",
        "dynamic braking action ",
        "with the runway ",
        "help determine ",
        "for your destination ",
        "procedure, ",
        "essential bus ",
        "down which ",
        "and may show ",
        "amp discharge.",
        "of action ",
        "most likely reason ",
        "guisher.",
        "order to prevent ",
        "switch is open ",
        "no effect on cabin temp ",
    )
    if raw.lower().startswith(unusable_prefixes):
        return True
    if raw.endswith(("will have to move", "can be", "in the oil tank can be", "and you _______")):
        return True
    if question in {"t 44c systems", "study online"}:
        return True
    if answer in {"none"} and len(question.split()) < 4:
        return True
    return False


def generated_distractors(answer: str, all_answers: list[str], count: int = 3) -> list[str]:
    answer_key = normalize_for_key(answer)
    answer_tokens = set(answer_key.split())
    answer_has_digit = any(ch.isdigit() for ch in answer)
    domain: list[str] = []
    lower = answer.lower()
    if "," in answer:
        if "flared" in lower and "600" in lower:
            domain = ["Flared, 500 fpm", "Non-flared, 600 fpm", "Flared, 800 fpm"]
        elif "35ft" in lower and "50ft" in lower:
            domain = [
                "35ft 6in, 14ft 2.6in, 49ft 2.9 in",
                "36ft 6in, 14ft 2.6in, 50ft 2.9 in",
                "35ft 6in, 15ft 2.6in, 50ft 2.9 in",
            ]
        elif "9710" in lower and "9650" in lower:
            domain = [
                "9650lbs, 9710lbs, 9168lbs",
                "9710lbs, 9650lbs, 9650lbs",
                "9900lbs, 9650lbs, 9168lbs",
            ]
    elif "kias" in lower:
        domain = ["91 KIAS", "102 KIAS", "120 KIAS", "145 KIAS"]
    elif " kts" in lower:
        domain = ["15 kts", "25 kts", "30 kts", "35 kts"]
    elif "fpm" in lower:
        domain = ["500 fpm", "700 fpm", "800 fpm", "1000 fpm"]
    elif "ft-lbs" in lower or "ft-lb" in lower:
        domain = ["1315 ft-lbs at 2200 RPM", "1520 ft-lbs at 2200 RPM", "2500 ft-lbs for 2 seconds"]
    elif re.search(r"\b\d+\s*c\b", lower):
        domain = ["790 C", "925 C", "1090 C", "10 to 99 C"]
    elif "vdc" in lower or re.fullmatch(r"\d+\s*v", lower):
        domain = ["24 VDC", "28VDC", "31V", "18V"]
    elif "amp" in lower:
        domain = ["250 amps", "325 amps", "100 amps", "42 amps"]
    domain = [item for item in domain if normalize_for_key(item) != answer_key]
    if len(domain) >= count:
        return dedupe_preserve(domain)[:count]

    scored: list[tuple[int, str]] = []
    for other in all_answers:
        other = clean_text(other)
        key = normalize_for_key(other)
        if not key or key == answer_key or len(other) > 90:
            continue
        other_is_bare_number = bool(re.fullmatch(r"\d+(?:\.\d+)?%?", other.strip()))
        if not answer_has_digit and (other_is_bare_number or len(key) <= 2):
            continue
        if re.match(r"^\d+\.\s", other) or other.lower().startswith(("able to ", "to advance ")):
            continue
        tokens = set(key.split())
        score = len(answer_tokens & tokens)
        if score > 0 or any(ch.isdigit() for ch in answer + other):
            scored.append((score, other))
    fallback = [
        "False" if answer.lower() == "true" else "True",
        "Not installed on the T-44C",
        "Only during ground operations",
        "Only when battery power is unavailable",
        "No aircraft limitation applies",
    ]
    result = list(domain)
    for _, value in sorted(scored, key=lambda item: (-item[0], len(item[1]))):
        if normalize_for_key(value) != answer_key:
            result.append(value)
        if len(dedupe_preserve(result)) >= count:
            break
    result = dedupe_preserve(result)
    for value in fallback:
        if len(result) >= count:
            break
        if normalize_for_key(value) != answer_key:
            result.append(value)
    return dedupe_preserve(result)[:count]


def build_deck_cards(candidates: list[Candidate], deck_id: str, id_prefix: str, primary: bool = False) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    grouped: dict[str, list[Candidate]] = defaultdict(list)
    skipped: list[dict[str, Any]] = []
    for index, item in enumerate(candidates):
        item.answer = clean_answer_label(item.answer)
        item.choices = dedupe_preserve([clean_choice_text(choice) for choice in item.choices])
        if primary and "coasting over travel" in normalize_for_key(item.question) and normalize_for_key(item.answer) == "limit switches":
            item.answer = "Limit switches and dynamic braking action"
        item.answer = align_answer_to_choice(item.answer, item.choices)
        if primary and is_low_value_primary(item):
            skipped.append({"question": item.question, "answer": item.answer, "deckId": deck_id, "reason": "Dropped low-value primary item"})
            continue
        item.question = polish_primary_question(item.question, item.answer) if primary else make_question(item.question)
        key = normalize_for_key(item.question)
        if "____" in item.question and len(key) < 8:
            key = normalize_for_key(f"{item.question} {item.answer}")
        if len(key) < 8:
            skipped.append({"question": item.question, "answer": item.answer, "deckId": deck_id, "reason": "Question too short after cleanup"})
            continue
        grouped[key].append(item)

    all_answers = [item.answer for item in candidates if item.answer]
    final: list[dict[str, Any]] = []
    used_ids: Counter[str] = Counter()

    for key, items in grouped.items():
        answer_groups: dict[str, list[Candidate]] = defaultdict(list)
        for item in items:
            answer_groups[normalize_for_key(item.answer)].append(item)
        ranked_answers = sorted(
            answer_groups.items(),
            key=lambda pair: (max(SOURCE_PRIORITY.get(i.source, 0) for i in pair[1]), len(pair[1])),
            reverse=True,
        )
        answer_key, winning_items = ranked_answers[0]
        if len(ranked_answers) > 1:
            skipped.append(
                {
                    "question": winning_items[0].question,
                    "keptAnswer": winning_items[0].answer,
                    "deckId": deck_id,
                    "otherAnswers": [group[0].answer for _, group in ranked_answers[1:]],
                    "reason": "Duplicate question with different answer in same deck; kept highest-confidence answer",
                }
            )

        best = sorted(winning_items, key=lambda item: (len(item.choices), SOURCE_PRIORITY.get(item.source, 0), -len(item.question)), reverse=True)[0]
        source_items = items
        sources = sorted({f"{i.source}" + (f" p.{i.page}" if i.page else "") for i in source_items})
        choices = []
        for item in winning_items:
            choices.extend(item.choices)
        choices = dedupe_preserve(choices)
        generated = False
        qtype = question_type(best.question, best.answer, choices)
        if qtype == "true_false":
            choices = ["True", "False"]
            best.answer = "True" if best.answer.lower().startswith("t") else "False"
        else:
            choices = [c for c in choices if normalize_for_key(c) != normalize_for_key(best.answer)]
            choices.insert(0, best.answer)
            choices = dedupe_preserve(choices)
            if len(choices) < 4:
                choices.extend(generated_distractors(best.answer, all_answers, 4 - len(choices)))
                choices = dedupe_preserve(choices)
                generated = True
            choices = choices[:4]
            if normalize_for_key(best.answer) not in {normalize_for_key(c) for c in choices}:
                choices = [best.answer, *choices[:3]]
        if qtype == "multiple_choice" and len(choices) < 4:
            skipped.append({"question": best.question, "answer": best.answer, "deckId": deck_id, "reason": "Could not produce four usable choices"})
            continue
        if len(choices) < 2:
            skipped.append({"question": best.question, "answer": best.answer, "reason": "Could not produce usable choices"})
            continue
        base_id = f"{id_prefix}-" + stable_slug(best.question)
        used_ids[base_id] += 1
        card_id = base_id if used_ids[base_id] == 1 else f"{base_id}-{used_ids[base_id]}"
        priority = max(SOURCE_PRIORITY.get(i.source, 0) for i in source_items)
        confidence = "high" if primary else "supplemental"
        notes = sorted({note for i in source_items for note in i.notes})
        if generated:
            notes.append("Distractors generated from answers in the same source deck")
        final.append(
            {
                "id": card_id,
                "deckId": deck_id,
                "question": best.question,
                "answer": best.answer,
                "type": qtype,
                "choices": choices,
                "explanation": f"Correct answer: {best.answer}. Sources: {', '.join(sources)}.",
                "orderIndex": 0,
                "sources": sources,
                "confidence": confidence,
                "reviewNotes": "; ".join(dedupe_preserve(notes)),
                "generatedDistractors": generated,
            }
        )

    for index, item in enumerate(final, start=1):
        item["orderIndex"] = index
        item["id"] = f"{id_prefix}-{index:03d}"
    return final, skipped


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def write_card_array(lines: list[str], export_name: str, cards: list[dict[str, Any]]) -> None:
    lines.append(f"export const {export_name}: Card[] = [")
    for card in cards:
        lines.append("  {")
        lines.append(f'    id: "{card["id"]}",')
        lines.append(f'    deckId: "{card["deckId"]}",')
        lines.append(f'    question: {ts_string(card["question"])},')
        lines.append(f'    answer: {ts_string(card["answer"])},')
        lines.append(f'    type: "{card["type"]}",')
        lines.append(f'    choices: {json.dumps(card["choices"], ensure_ascii=False)},')
        lines.append(f'    explanation: {ts_string(card["explanation"])},')
        lines.append(f'    orderIndex: {card["orderIndex"]}')
        lines.append("  },")
    lines.append("];")
    lines.append("")


def write_generated_ts(cards_by_deck: dict[str, list[dict[str, Any]]]) -> None:
    path = ROOT / "src" / "data" / "systemsCards.generated.ts"
    lines = ['import type { Card } from "../types";', ""]
    for deck in DECKS:
        write_card_array(lines, deck["exportName"], cards_by_deck[deck["id"]])
    export_names = ", ".join(deck["exportName"] for deck in DECKS)
    lines.append(f"export const allSystemsCards: Card[] = [{export_names}].flat();")
    lines.append("")
    path.write_text("\n".join(lines))


def sql_literal(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def write_seed_sql(cards_by_deck: dict[str, list[dict[str, Any]]]) -> None:
    path = ROOT / "supabase" / "seed.sql"
    all_cards = [card for deck in DECKS for card in cards_by_deck[deck["id"]]]
    deck_rows = [(deck["id"], deck["slug"], deck["title"], deck["description"], deck["sourceLabel"], True) for deck in DECKS]
    lines = [
        "insert into public.decks (id, slug, title, description, source_label, published)",
        "values",
    ]
    lines.extend(
        [
            "  (" + ", ".join([sql_literal(r[0]), sql_literal(r[1]), sql_literal(r[2]), sql_literal(r[3]), sql_literal(r[4]), "true" if r[5] else "false"]) + ")" + ("," if i < len(deck_rows) - 1 else "")
            for i, r in enumerate(deck_rows)
        ]
    )
    lines.extend(
        [
            "on conflict (id) do update",
            "set",
            "  slug = excluded.slug,",
            "  title = excluded.title,",
            "  description = excluded.description,",
            "  source_label = excluded.source_label,",
            "  published = excluded.published,",
            "  updated_at = now();",
            "",
            "delete from public.decks where id in ('contact-fti', 'formation');",
            "",
            "delete from public.cards where deck_id in ('systems-review', 'systems-cai-questions', 'systems-practice-test', 'systems-review-questions');",
            "",
            "insert into public.cards (id, deck_id, question, answer, type, choices, explanation, order_index)",
            "values",
        ]
    )
    for index, card in enumerate(all_cards):
        lines.append("  (")
        lines.append(f"    {sql_literal(card['id'])},")
        lines.append(f"    {sql_literal(card['deckId'])},")
        lines.append(f"    {sql_literal(card['question'])},")
        lines.append(f"    {sql_literal(card['answer'])},")
        lines.append(f"    {sql_literal(card['type'])},")
        lines.append(f"    {sql_literal(json.dumps(card['choices'], ensure_ascii=False))}::jsonb,")
        lines.append(f"    {sql_literal(card['explanation'])},")
        lines.append(f"    {card['orderIndex']}")
        lines.append("  )" + ("," if index < len(all_cards) - 1 else ""))
    lines.append("on conflict (id) do update")
    lines.append("set")
    lines.append("  deck_id = excluded.deck_id,")
    lines.append("  question = excluded.question,")
    lines.append("  answer = excluded.answer,")
    lines.append("  type = excluded.type,")
    lines.append("  choices = excluded.choices,")
    lines.append("  explanation = excluded.explanation,")
    lines.append("  order_index = excluded.order_index,")
    lines.append("  updated_at = now();")
    lines.append("")
    path.write_text("\n".join(lines))


def write_bank_artifacts(base_name: str, title: str, cards: list[dict[str, Any]]) -> None:
    (OUTPUT / f"{base_name}.json").write_text(json.dumps(cards, indent=2, ensure_ascii=False))
    with (OUTPUT / f"{base_name}.csv").open("w", newline="") as file:
        writer = csv.DictWriter(
            file,
            fieldnames=["id", "deckId", "question", "answer", "type", "choices", "sources", "confidence", "reviewNotes", "generatedDistractors"],
        )
        writer.writeheader()
        for card in cards:
            writer.writerow(
                {
                    "id": card["id"],
                    "deckId": card["deckId"],
                    "question": card["question"],
                    "answer": card["answer"],
                    "type": card["type"],
                    "choices": " | ".join(card["choices"]),
                    "sources": " | ".join(card["sources"]),
                    "confidence": card["confidence"],
                    "reviewNotes": card["reviewNotes"],
                    "generatedDistractors": card["generatedDistractors"],
                }
            )
    md = [f"# {title}", "", f"Total app-ready cards: {len(cards)}", ""]
    for card in cards:
        md.append(f"## {card['orderIndex']}. {card['question']}")
        md.append("")
        md.append(f"- Answer: {card['answer']}")
        md.append(f"- Choices: {'; '.join(card['choices'])}")
        md.append(f"- Sources: {'; '.join(card['sources'])}")
        md.append(f"- Confidence: {card['confidence']}")
        md.append(f"- Notes: {card['reviewNotes']}")
        md.append("")
    (OUTPUT / f"{base_name}.md").write_text("\n".join(md))


def write_artifacts(cards_by_deck: dict[str, list[dict[str, Any]]], skipped: list[dict[str, Any]], diagnostics: dict[str, Any]) -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for stale in [
        "systems_master_bank.json",
        "systems_master_bank.csv",
        "systems_master_bank.md",
        "systems_skipped_or_conflicting.json",
        "systems_generation_report.json",
    ]:
        stale_path = OUTPUT / stale
        if stale_path.exists():
            stale_path.unlink()
    write_bank_artifacts("primary_systems_master_bank", "T-44C Systems Primary Master Bank", cards_by_deck["systems-review"])
    write_bank_artifacts("supplemental_cai_questions_bank", "Systems CAI Supplemental Bank", cards_by_deck["systems-cai-questions"])
    write_bank_artifacts("supplemental_practice_test_bank", "Systems Practice Test Supplemental Bank", cards_by_deck["systems-practice-test"])
    write_bank_artifacts("supplemental_review_questions_bank", "Systems Review Questions Supplemental Bank", cards_by_deck["systems-review-questions"])
    (OUTPUT / "split_skipped_items.json").write_text(json.dumps(skipped, indent=2, ensure_ascii=False))
    (OUTPUT / "primary_recovered_items.json").write_text(json.dumps(diagnostics.get("primary_recovered_items", []), indent=2, ensure_ascii=False))
    (OUTPUT / "primary_discarded_items.json").write_text(
        json.dumps([item for item in skipped if item.get("deckId") == "systems-review"], indent=2, ensure_ascii=False)
    )
    (OUTPUT / "split_generation_report.json").write_text(json.dumps(diagnostics, indent=2, ensure_ascii=False))


def validate_cards(cards: list[dict[str, Any]]) -> list[str]:
    errors: list[str] = []
    seen_ids: set[str] = set()
    seen_order: set[tuple[str, int]] = set()
    for card in cards:
        if card["id"] in seen_ids:
            errors.append(f"Duplicate id {card['id']}")
        seen_ids.add(card["id"])
        order_key = (card["deckId"], card["orderIndex"])
        if order_key in seen_order:
            errors.append(f"Duplicate orderIndex {card['orderIndex']} in {card['deckId']}")
        seen_order.add(order_key)
        if card["deckId"] not in DECK_BY_ID:
            errors.append(f"{card['id']}: invalid deck id {card['deckId']}")
        if card["type"] not in {"multiple_choice", "true_false"}:
            errors.append(f"{card['id']}: invalid type")
        normalized_choices = [normalize_for_key(c) for c in card["choices"]]
        if normalize_for_key(card["answer"]) not in normalized_choices:
            errors.append(f"{card['id']}: answer not present in choices")
        if len(normalized_choices) != len(set(normalized_choices)):
            errors.append(f"{card['id']}: duplicate choices")
        if not card["explanation"]:
            errors.append(f"{card['id']}: missing explanation")
    return errors


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    raw_primary_candidates = extract_primary()
    primary_candidates, primary_recovery_audit = recover_primary_candidates(raw_primary_candidates)
    cai_candidates = extract_cai()
    review_candidates = extract_review()
    practice, practice_diagnostics = extract_practice()
    source_counts = {
        "primary_raw": len(raw_primary_candidates),
        "primary_after_recovery": len(primary_candidates),
        "cai": len(cai_candidates),
        "review": len(review_candidates),
        "practice": len(practice),
    }

    cards_by_deck: dict[str, list[dict[str, Any]]] = {}
    skipped: list[dict[str, Any]] = []
    deck_inputs = {
        "systems-review": (primary_candidates, True),
        "systems-cai-questions": (cai_candidates, False),
        "systems-practice-test": (practice, False),
        "systems-review-questions": (review_candidates, False),
    }
    for deck in DECKS:
        cards, deck_skipped = build_deck_cards(deck_inputs[deck["id"]][0], deck["id"], deck["prefix"], primary=deck_inputs[deck["id"]][1])
        cards_by_deck[deck["id"]] = cards
        skipped.extend(deck_skipped)

    all_cards = [card for deck in DECKS for card in cards_by_deck[deck["id"]]]
    errors = validate_cards(all_cards)
    primary_discarded = [item for item in skipped if item.get("deckId") == "systems-review"]
    diagnostics = {
        "source_counts": source_counts,
        "card_counts": {deck["id"]: len(cards_by_deck[deck["id"]]) for deck in DECKS},
        "primary_raw_candidate_count": len(raw_primary_candidates),
        "primary_after_recovery_candidate_count": len(primary_candidates),
        "primary_recovered_count": len(primary_recovery_audit),
        "primary_recovered_items": primary_recovery_audit,
        "primary_discarded_count": len(primary_discarded),
        "primary_trace": {
            "raw_candidates": len(raw_primary_candidates),
            "recovered_atomic_cards_added": len(primary_recovery_audit),
            "candidate_rows_after_recovery": len(primary_candidates),
            "app_cards_kept": len(cards_by_deck["systems-review"]),
            "discarded_candidate_rows": len(primary_discarded),
        },
        "candidate_count": len(primary_candidates) + len(cai_candidates) + len(review_candidates) + len(practice),
        "final_card_count": len(all_cards),
        "skipped_count": len(skipped),
        "validation_errors": errors,
        "practice_detection": {
            "questions_seen": len(practice_diagnostics),
            "questions_with_selected_answer": sum(1 for item in practice_diagnostics if item["selected"]),
            "ambiguous_or_missing": [item for item in practice_diagnostics if not item["selected"]][:40],
        },
    }
    write_artifacts(cards_by_deck, skipped, diagnostics)
    write_generated_ts(cards_by_deck)
    write_seed_sql(cards_by_deck)
    if errors:
        raise SystemExit("\n".join(errors))
    print(json.dumps(diagnostics, indent=2))


if __name__ == "__main__":
    main()
