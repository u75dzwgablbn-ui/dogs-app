import { useState } from "react";
import { DogCard } from "../components/dogCard/dogCard";
import dogs from "../data/dogs.json";
import type { Dog } from "../types/dog";

const Dogs: Dog[] = dogs;

export const DogsPage = () => {
  const [search, setSearch] = useState("");
  const [size, setSize] = useState("all");

  const filteredDogs = Dogs.filter(
    (dog) =>
      dog.breed.toLowerCase().includes(search.trim().toLowerCase()) &&
      (size === "all" ||
        (size === "small" && dog.weight <= 5) ||
        (size === "avg" && dog.weight > 5 && dog.weight <= 10) ||
        (size === "big" && dog.weight > 10))
  );

  return (
    <main>
      <h1>Rasy psów</h1>

      <input
        placeholder="Szukaj rasy..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={size} onChange={(e) => setSize(e.target.value)}>
        <option value="all">Wszystkie</option>
        <option value="small">Mały (do 5 kg)</option>
        <option value="avg">Średni (5–10 kg)</option>
        <option value="big">Duży (powyżej 10 kg)</option>
      </select>

      {filteredDogs.length === 0 && <p>Nie znaleziono żadnej rasy.</p>}

      {filteredDogs.map((dog) => (
        <DogCard key={dog.breed} dog={dog} />
      ))}
    </main>
  );
};