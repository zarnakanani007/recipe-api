import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchRecipes ,addFavorite } from "../features/recipes/recipesSlice";
import { toast } from "react-toastify";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error } = useSelector((state) => state.recipes);

  const [search,setSearch]=useState("");
  const [cuisine,setCuisine]=useState("All")

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  

  const handledAddFavorite=(recipe)=>{
    dispatch(addFavorite(recipe));
    toast.success(`${recipe.name} added to favorites!✅`)
    setTimeout(()=>navigate("/favorites"),2000);
  }

  //Filtering Logic
  const filteredRecipes=items.filter((recipe)=>{
    return(
      recipe.name.toLowerCase().includes(search.toLowerCase()) && 
      (cuisine==="All" || recipe.cuisine===cuisine)
    )
  })

  


  if (status === "loading") return <p>Loading recipes...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  // show error if API fails 
  if(status==="failed"){
    return <p className="text-red-500 font-semibold">Error:{error}</p>
  }
  return (
       <>
        {/* Search & Filter UI */}
        <div className="flex gap-4 mb-4">
          <input
            type="text" 
            placeholder="Search recipes..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="border p-2 rounded w-1/2"
            />
          <select 
              value={cuisine}
              onChange={(e)=>setCuisine(e.target.value)}
              className="border p-2 rounded"
          >
            <option value="All">All Cuisines</option>
            <option value="Indian">Indian</option>
            <option value="Asian">Asian</option>
            <option value="Italian">Italian</option>
            <option value="American">American</option>
            <option value="Mexican">Mexican</option>
            <option value="Pakistani">Pakistani</option>
            <option value="Japanese">Japanese</option>
            <option value="Moroccan">Moroccan</option>
            <option value="Korean">Korean</option>
            <option value="Greek">Greek</option>
            <option value="Thai">Thai</option>
            <option value="Indian">Indian</option>
            <option value="Turkish">Turkish</option>
            <option value="Smoothie">Smoothie</option>
            <option value="Lebanese">Lebanese</option>


          </select>

        </div>
         
         {/* Show message if no recipes found */}

         {filteredRecipes.length===0 ? (
          <div className="flex-flex-col items-center justify-center mt-10">
           <p className="text-center text-gray-500 text-lg font-medium ">
             No recipes found, try a different search or cuisine.
           </p>
           <button
              onClick={()=>{
                setSearch("");
                setCuisine("All");
              }}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
           >
                 Reset Filters
           </button>
          </div>
       
         ):(
         
       
       
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {filteredRecipes.map((recipe) => (
        <div
          key={recipe.id}
          className="p-4 border rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={recipe.image}
            alt={recipe.name}
            onError={(e) =>
              (e.currentTarget.src = "https://via.placeholder.com/400")
            }
            className="w-full h-40 object-cover rounded-md"
          />
          <h2 className="mt-2 font-bold text-lg">{recipe.name}</h2>
          <p className="text-gray-600">{recipe.cuisine}</p>

          <button
            className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 "
            onClick={()=>handledAddFavorite(recipe)}
          >
            Add to Favorites!
          </button>
          <Link
            to={`/recipes/${recipe.id}`}
            className="text-blue-600 hover:underline text-sm pl-3"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
      )}
    </>
  );
}
