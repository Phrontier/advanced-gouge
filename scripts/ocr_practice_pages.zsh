#!/bin/zsh
set -euo pipefail

ROOT="${0:A:h:h}"
OUTPUT="$ROOT/output/systems/practice_ocr_lines.tsv"
IMAGE_DIR="/private/tmp/advanced_gouge_systems_practice_pages_150"

mkdir -p "$ROOT/output/systems"
: > "$OUTPUT"

read -r -d '' SWIFT_CODE <<'SWIFT' || true
import AppKit
import Foundation
import Vision

let env = ProcessInfo.processInfo.environment
let path = env["OCR_IMAGE"]!
let page = Int(env["OCR_PAGE"]!)!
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
        let text = candidate.string
            .replacingOccurrences(of: "\t", with: " ")
            .replacingOccurrences(of: "\n", with: " ")
        print("\(page)\t\(box.minX * imageWidth)\t\((1.0 - box.maxY) * imageHeight)\t\(box.width * imageWidth)\t\(box.height * imageHeight)\t\(candidate.confidence)\t\(text)")
    }
}

request.recognitionLevel = .accurate
request.usesLanguageCorrection = false

let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
try handler.perform([request])
SWIFT

for image in "$IMAGE_DIR"/practice-norm-*.png; do
  page="${image:t:r}"
  page="${page##*-}"
  OCR_IMAGE="$image" OCR_PAGE="$page" swift -e "$SWIFT_CODE" >> "$OUTPUT"
done
