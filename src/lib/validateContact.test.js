import { describe, expect, it } from "vitest";
import { validateContact } from "./validateContact";

const valid = {
  name: "Sam",
  email: "sam@example.com",
  message: "I need help with my garden",
};

describe("validateContact", () => {
  it("accepts a complete form", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it.each(["first.last+tag@mail.co.uk", " sam@example.com "])(
    "accepts the email %j",
    (email) => {
      expect(validateContact({ ...valid, email })).toEqual({});
    }
  );

  it.each(["", "@", "sam@", "@example.com", "sam@example", "a b@example.com", "a@@b.com"])(
    "rejects the email %j",
    (email) => {
      expect(Object.keys(validateContact({ ...valid, email }))).toEqual(["email"]);
    }
  );

  it("rejects a name made of spaces", () => {
    expect(Object.keys(validateContact({ ...valid, name: "   " }))).toEqual(["name"]);
  });

  it("needs a message of at least 10 characters, ignoring outer spaces", () => {
    expect(validateContact({ ...valid, message: "1234567890" })).toEqual({});
    expect(Object.keys(validateContact({ ...valid, message: " 123456789 " }))).toEqual([
      "message",
    ]);
  });

  it("reports every problem at once", () => {
    const errors = validateContact({ name: "", email: "", message: "" });
    expect(Object.keys(errors)).toEqual(["name", "email", "message"]);
  });
});
