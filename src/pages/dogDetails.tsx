import { Link, useParams } from "react-router";
import dogs from "../data/dogs.json";
import type { Dog } from "../types/dog";

const Dogs: Dog[] = dogs;

export const DogsDetails = () => {
  const { id } = useParams();
  const dog = Dogs.find((dog) => String(dog.id) === id);

  if (!dog) {
    return (
      <main>
        <h1>Nie znaleziono rasy</h1>
        <p>Rasa o identyfikatorze „{id}” nie istnieje.</p>
        <Link to="/dogs">Wróć do listy ras</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{dog.breed}</h1>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price.toLocaleString("pl-PL")} PLN</p>
      <p>{dog.description}</p>
      <Link to="/dogs">Wróć do listy ras</Link>
    </main>
  );
};
