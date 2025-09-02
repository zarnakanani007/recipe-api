import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchRecipeById } from "../features/recipes/recipesSlice";

export default function RecipeDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected, status, error } = useSelector((state) => state.recipes);

  useEffect(() => {
    dispatch(fetchRecipeById(id));
  }, [id, dispatch]);

  if (status === "loading") return <p>Loading recipe...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!selected) return null;

  return (
    <div className="max-w-2xl mx-auto p-4 border rounded-lg shadow">
      <img
        src={selected.image}
        alt={selected.name}
        onError={(e) =>
          (e.currentTarget.src = "https://via.placeholder.com/400")
        }
        className="w-full h-64 object-cover rounded-md"
      />
      <h1 className="text-2xl font-bold mt-4">{selected.name}</h1>
      <p className="text-gray-600">{selected.cuisine}</p>

      <h2 className="mt-4 text-xl font-semibold">Ingredients:</h2>
      <ul className="list-disc pl-6">
        {selected.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h2 className="mt-4 text-xl font-semibold">Instructions:</h2>
      <p>{selected.instructions}</p>
    </div>
  );
}
