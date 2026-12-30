export function cleanInput(input: string): string[] {
  const trimInput = input.trim();
  if (trimInput.length === 0) {
    throw new Error("Error: input cannot be empty");
  }
  return trimInput.toLowerCase().split(/\s+/);
}
