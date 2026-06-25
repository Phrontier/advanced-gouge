import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { seedCards } from "../data/seedData";
import { CardListRow } from "./CardListRow";

describe("CardListRow", () => {
  it("shows the question and answer and can star or hide", async () => {
    const user = userEvent.setup();
    const card = seedCards[0];
    const onUpdateState = vi.fn();

    render(<CardListRow card={card} states={{}} onUpdateState={onUpdateState} />);

    expect(screen.getByText(card.question)).toBeInTheDocument();
    expect(screen.getByText(card.answer)).toBeInTheDocument();

    await user.click(screen.getByLabelText("Star card"));
    await user.click(screen.getByLabelText("Hide card"));

    expect(onUpdateState).toHaveBeenCalledTimes(2);
    expect(onUpdateState.mock.calls[0][0]).toMatchObject({ cardId: card.id, starred: true });
    expect(onUpdateState.mock.calls[1][0]).toMatchObject({ cardId: card.id, hidden: true });
  });
});
