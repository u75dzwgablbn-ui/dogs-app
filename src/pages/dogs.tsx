import { useState } from "react";
import { DogCard } from "../components/dogCard/dogCard";
import dogs from "../data/dogs.json";
import type { Dog } from "../types/dog";
 
const Dogs: Dog[] = dogs;
 
export function DogsPage() {
  const [search, setSearch] = useState("");
 
  const filteredDogs = Dogs.filter((dog) =>
    dog.breed.toLowerCase().includes(search.toLowerCase())
  );
 
  return (
    <main>
      <h1>Rasy psów</h1>
 
      <input
        placeholder="Szukaj rasy..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
 
      {filteredDogs.length === 0 && <p>Nie znaleziono żadnej rasy.</p>}
 
      {filteredDogs.map((dog) => (
        <DogCard key={dog.breed} dog={dog} />
      ))}
    </main>
  );
}
 