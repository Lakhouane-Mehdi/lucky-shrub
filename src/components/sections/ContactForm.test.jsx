import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ContactForm from "./ContactForm";

const nameBox = () => screen.getByLabelText("Name");
const emailBox = () => screen.getByLabelText("Email");
const messageBox = () => screen.getByLabelText("What can we help with?");
const send = (user) => user.click(screen.getByRole("button", { name: "Send request" }));

async function fillIn(user) {
  await user.type(nameBox(), "Sam");
  await user.type(emailBox(), "sam@example.com");
  await user.type(messageBox(), "I need help with my garden");
}

describe("ContactForm", () => {
  it("thanks the visitor and clears the form after a valid submit", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillIn(user);
    await send(user);

    expect(screen.getByRole("status")).toHaveTextContent("Thanks");
    expect(nameBox()).toHaveValue("");
    expect(emailBox()).toHaveValue("");
    expect(messageBox()).toHaveValue("");
  });

  it("removes the thank-you message when the next submit has errors", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillIn(user);
    await send(user);
    await send(user);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(nameBox()).toBeInvalid();
    expect(emailBox()).toBeInvalid();
    expect(messageBox()).toBeInvalid();
  });

  it("keeps what was typed and explains the problem next to the field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(nameBox(), "Sam");
    await send(user);

    expect(nameBox()).toHaveValue("Sam");
    expect(nameBox()).toBeValid();
    expect(emailBox()).toHaveAccessibleDescription("Please enter a valid email.");
  });
});
