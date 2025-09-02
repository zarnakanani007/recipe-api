import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeFavorite } from "../features/recipes/recipesSlice";

export default function Favorites() {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.recipes.favorites);

  if (favorites.length === 0) {
    return <p className="text-center mt-4">No favorites yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {favorites.map((recipe) => (
        <div
          key={recipe.id}
          className="p-4 border rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-40 object-cover rounded-md"
          />
          <h2 className="mt-2 font-bold text-lg">{recipe.name}</h2>
          <p className="text-gray-600">{recipe.cuisine}</p>

          <Link
            to={`/recipes/${recipe.id}`}
            className="text-blue-600 hover:underline text-sm pr-3"
          >
            View Details
          </Link>

          <button
            className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={() => dispatch(removeFavorite(recipe.id))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
