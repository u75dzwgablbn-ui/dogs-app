
import type { Dog } from "../../types/dog";
 
type DogCardProps = {
  dog: Dog;
};
 
export const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <h2>{dog.breed}</h2>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price} PLN</p>
    </article>
  );
};
 