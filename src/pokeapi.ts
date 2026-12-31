import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(interval: number) {
    this.cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const fullURL = !pageURL ? `${PokeAPI.baseURL}/location-area` : pageURL;
    const cached = this.cache.get<ShallowLocations>(fullURL);
    if (cached !== undefined) {
      return cached;
    }
    try {
      const resp = await fetch(fullURL, { method: "GET" });

      if (!resp.ok) {
        throw new Error(`${resp.status} ${resp.statusText}`);
      }

      const locations: ShallowLocations = await resp.json();
      this.cache.add(fullURL, locations);
      return locations;
    } catch (e) {
      throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const fullURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(fullURL);
    if (cached !== undefined) {
      return cached;
    }

    try {
      const resp = await fetch(fullURL, { method: "GET" });

      if (!resp.ok) {
        throw new Error(`${resp.status} ${resp.statusText}`);
      }

      const location: Location = await resp.json();
      this.cache.add(fullURL, location);
      return location;
    } catch (e) {
      throw new Error(
        `Error fetching location '${locationName}': ${(e as Error).message}`,
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const fullURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    console.log(`URL: ${fullURL}`);
    const cached = this.cache.get<Pokemon>(fullURL);
    if (cached !== undefined) {
      return cached;
    }

    try {
      const resp = await fetch(fullURL, { method: "GET" });

      if (!resp.ok) {
        throw new Error(`${resp.status} ${resp.statusText}`);
      }

      const pokemon: Pokemon = await resp.json();
      this.cache.add(fullURL, pokemon);
      return pokemon;
    } catch (e) {
      throw new Error(
        `Error fetching pokemon '${pokemonName}': ${(e as Error).message}`,
      );
    }
  }

  closeCache() {
    this.cache.stopReapLoop();
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  location: {
    name: string;
    url: string;
  };
  names: {
    name: string;
    language: {
      name: string;
      url: string;
    };
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      version: {
        name: string;
        url: string;
      };
      max_chance: number;
      encounter_details: {
        min_level: number;
        max_level: number;
        chance: number;
        method: {
          name: string;
          url: string;
        };
        condition_values: any[];
        pokemon_details: any;
      }[];
    }[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: {
    is_hidden: boolean;
    slot: number;
    ability: {
      name: string;
      url: string;
    };
  }[];
  past_abilities: {
    generation: {
      name: string;
      url: string;
    };
    abilities: {
      is_hidden: boolean;
      slot: number;
      ability: any;
    }[];
  }[];
  forms: {
    name: string;
    url: string;
  }[];
  game_indices: {
    game_index: number;
    version: {
      name: string;
      url: string;
    };
  }[];
  held_items: any[];
  location_area_encounters: string;
  moves: {
    move: {
      name: string;
      url: string;
    };
    version_group_details: {
      level_learned_at: number;
      version_group: {
        name: string;
        url: string;
      };
      move_learn_method: {
        name: string;
        url: string;
      };
      order: any;
      enhancement_level: any;
    }[];
  }[];
  species: {
    name: string;
    url: string;
  };
  sprites: {
    other: {
      home: {
        front_shiny: string;
        front_female: any;
        front_default: string;
        front_shiny_female: any;
      };
      showdown: {
        back_shiny: string;
        back_female: any;
        front_shiny: string;
        back_default: string;
        front_female: any;
        front_default: string;
        back_shiny_female: any;
        front_shiny_female: any;
      };
    };
    versions: {
      "generation-i": {
        yellow: {
          back_gbc: string;
          back_gray: string;
          front_gbc: string;
          front_gray: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_transparent_gray: string;
          front_transparent_gray: string;
        };
        "red-blue": {
          back_gray: string;
          front_gray: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_transparent_gray: string;
          front_transparent_gray: string;
        };
      };
      "generation-v": {
        icons: {
          animated: {
            front_default: string;
          };
          front_default: string;
        };
        "black-white": {
          animated: {
            back_shiny: string;
            back_female: any;
            front_shiny: string;
            back_default: string;
            front_female: any;
            front_default: string;
            back_shiny_female: any;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
    };
    back_shiny: string;
    back_female: any;
    front_shiny: string;
    back_default: string;
    front_female: any;
    front_default: string;
    back_shiny_female: any;
    front_shiny_female: any;
  };
  cries: {
    latest: string;
    legacy: string;
  };
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  past_stats: {
    generation: {
      name: string;
      url: string;
    };
    stats: {
      base_stat: number;
      effort: number;
      stat: {
        name: string;
        url: string;
      };
    }[];
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  past_types: any[];
};
