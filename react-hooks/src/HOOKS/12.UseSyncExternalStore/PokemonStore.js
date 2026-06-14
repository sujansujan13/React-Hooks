import axios from "axios";

let state = { pokemons: [] }; //-->Initial state
let listeners = []; //-->list of subscribers

//--> function to fetch data and update the state
export const fetchpokemons = async () => {
  const response = await axios(" https://pokeapi.co/api/v2/pokemon?limit=10");
  state = { pokemons: response.data.results };
  listeners.forEach((listener) => listener()); //--> Notify all of the subscribers
};

export const getState = () => state;

export const subscribe = (listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};
