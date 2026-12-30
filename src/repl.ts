import { createInterface } from "readline";
import { getCommands } from "./commands.js";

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
      const commandName = words[0];
      const commands = getCommands();
      if (!Object.hasOwn(commands, commandName)) {
        console.log(
          `Unknown command: "${commandName}". Type "help" for a list of commands.`,
        );
        rl.prompt();
        return;
      }
      try {
        const cmd = commands[commandName];
        cmd.callback(commands);
      } catch (err) {
        console.log(err);
      }
      rl.prompt();
    } catch (err) {
      if (err instanceof Error) {
        rl.prompt();
        return;
      }
    }
  });
}
