import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { faqs } from "../../data/faqs";
import Faq from "./Faq";

describe("Faq", () => {
  it("opens one answer at a time and closes it on a second click", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const [first, second] = faqs;
    const question = (item) => screen.getByRole("button", { name: item.question });

    expect(screen.getByText(first.answer)).not.toBeVisible();

    await user.click(question(first));
    expect(screen.getByText(first.answer)).toBeVisible();
    expect(question(first)).toHaveAttribute("aria-expanded", "true");

    await user.click(question(second));
    expect(screen.getByText(first.answer)).not.toBeVisible();
    expect(screen.getByText(second.answer)).toBeVisible();

    await user.click(question(second));
    expect(screen.getByText(second.answer)).not.toBeVisible();
  });
});
