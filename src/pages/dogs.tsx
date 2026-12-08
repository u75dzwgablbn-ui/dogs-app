import { useState } from "react";
import { useSearchParams } from "react-router";
import { DogCard } from "../components/dogCard/dogCard";
import dogs from "../data/dogs.json";
import type { Dog } from "../types/dog";

const Dogs: Dog[] = dogs;

export const DogsPage = () => {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const size = searchParams.get("size") ?? "all";
  const sort = searchParams.get("sort") ?? "default";

  const filteredDogs = Dogs.filter(
    (dog) =>
      dog.breed.toLowerCase().includes(search.trim().toLowerCase()) &&
      (size === "all" ||
        (size === "small" && dog.weight <= 5) ||
        (size === "avg" && dog.weight > 5 && dog.weight <= 10) ||
        (size === "big" && dog.weight > 10)),
  ).sort((a, b) => {
    if (sort === "name") return a.breed.localeCompare(b.breed, "pl");
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return 0;
  });

  const updateParam = (key: string, value: string, defaultValue: string) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (value === defaultValue) {
        params.delete(key);
      } else {
        params.set(key, value);
      }

      return params;
    });
  };

  return (
    <main>
      <h1>Rasy psów</h1>

      <input
        placeholder="Szukaj rasy..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={size}
        onChange={(e) => updateParam("size", e.target.value, "all")}
      >
        <option value="all">Wszystkie</option>
        <option value="small">Mały (do 5 kg)</option>
        <option value="avg">Średni (5–10 kg)</option>
        <option value="big">Duży (powyżej 10 kg)</option>
      </select>

      <select
        value={sort}
        onChange={(e) => updateParam("sort", e.target.value, "default")}
      >
        <option value="default">Domyślnie</option>
        <option value="name">Nazwa (A–Z)</option>
        <option value="priceAsc">Cena: od najniższej</option>
        <option value="priceDesc">Cena: od najwyższej</option>
      </select>

      {filteredDogs.length === 0 && <p>Nie znaleziono żadnej rasy.</p>}

      {filteredDogs.map((dog) => (
        <DogCard key={dog.breed} dog={dog} />
      ))}
    </main>
  );
};
