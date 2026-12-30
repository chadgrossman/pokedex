import { createInterface } from "readline";

export function cleanInput(input: string): string[] {
  const trimInput = input.trim();
  if (trimInput.length === 0) {
    throw new Error("Error: input cannot be empty");
  }
  return trimInput.toLowerCase().split(/\s+/);
}

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", async (input) => {
    try {
      const words = cleanInput(input);
      console.log(`Your command was: ${words[0]}`);
      rl.prompt();
    } catch (err) {
      if (err instanceof Error) {
        rl.prompt();
        return;
      }
    }
  });
}
