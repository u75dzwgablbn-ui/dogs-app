import { DogCard } from "../components/dogCard/dogCard";
import dogs from "../data/dogs.json"
import type { Dog } from "../types/dog";
const Dogs: Dog[] = dogs;

 
export function DogsPage() {
  return (
    <main className="dogs-page">
      <h1>Rasy psów</h1>
 
      <div className="dog-list">
        {Dogs.map((dog) => (
          <DogCard key={dog.breed} dog={dog} />
        ))}
      </div>
    </main>
  );
}
 