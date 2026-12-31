import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  console.log("You Pokedex:");
  for (const pokemon of Object.keys(state.pokedex)) {
    console.log(`- ${pokemon}`);
  }
}
