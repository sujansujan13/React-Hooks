import React, { useEffect, useState, useSyncExternalStore } from "react";
import axios from "axios";
import { getState, subscribe, fetchpokemons } from "./PokemonStore";

const UseSyncExternalStore = () => {
  const { pokemons } = useSyncExternalStore(subscribe, getState);

  useEffect(() => {
    fetchpokemons();
  }, []);

  return (
    <div className="p-10 bg-zinc-400 flex flex-col items-center justify-center space-y-2">
      <h1 className="text-white text-3xl font-serif font-semibold tracking-wide">
        UseSyncExternalStorage
      </h1>
      <h1 className="text-white text-2xl font-serif font-semibold tracking-wide">
        Pokemon List
      </h1>
      <ul>
        {pokemons.map((pokemon, index) => (
          <li key={index} className="text-lg text-white font-mono">
            {pokemon.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UseSyncExternalStore;
