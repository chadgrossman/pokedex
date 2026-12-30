import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: " All the \nwhitespace\nHERE",
    expected: ["all", "the", "whitespace", "here"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    try {
      const actual = cleanInput(input);
      expect(actual).toEqual(expected);
    } catch (err) {
      expect(err).toEqual(expected);
    }
  });
});
