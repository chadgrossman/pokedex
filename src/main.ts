import { startREPL } from "./repl.js";
import { initState, type State } from "./state.js";

const cache_timer: number = 300_000;

async function main() {
  const state = initState(cache_timer);
  await startREPL(state);
}

main();
