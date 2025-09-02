import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';


//async thunk to fetch recipes
export const fetchRecipes=createAsyncThunk(
    "recipes/fetchRecipes",
    async()=>{
    const res = await fetch("https://dummyjson.com/recipes"); // adjust API URL
    const data = await res.json();
    return data.recipes;
    }
)

//Load favorites from localstorage if available
const loadFavorites=()=>{
  const stored=localStorage.getItem("favorites");
  return stored ? JSON.parse(stored) :[];
}

//fetch recipe by ID
export const fetchRecipeById=createAsyncThunk(
  "recipes/fetchRecipeById",
  async(id)=>{
    const res=await fetch(`https://dummyjson.com/recipes/${id}`)
    const data=await res.json();
    return data;
  }
)

const initialState={
    items:[],
    selected:null,  //for single recipe
    favorites:loadFavorites(), //Load from LocalStroge
    status:"idle",
    error:null,
    search:"",
    cuisine:'All',

}
const recipesSlice=createSlice({
  name:'recipes',
  initialState,
  reducers:{
    addFavorite:(state,action)=>{
      const recipe=action.payload;
      const exists=state.favorites.find((r)=>r.id===recipe.id);
      if(!exists){
        state.favorites.push(recipe);
        localStorage.setItem("favorites",JSON.stringify(state.favorites));
      }
    },
    removeFavorite:(state,action)=>{
      state.favorites=state.favorites.filter(
        (r)=>r.id !== action.payload
      );
      localStorage.setItem("favorites",JSON.stringify(state.favorites))
    }
    ,
    clearFavorites:(state)=>{
      state.favorites=[];
    }
  },
  extraReducers:(builder)=>{
    builder
        .addCase(fetchRecipes.pending,(state)=>{
            state.status="loading";
            
        })
        .addCase(fetchRecipes.fulfilled,(state,action)=>{
            state.status="succeeded";
            state.items=action.payload;
        })
        .addCase(fetchRecipes.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.error.message;
        })


        //fetch single recipe by id
        .addCase(fetchRecipeById.pending,(state)=>{
          state.status="loading";
          state.selected=null;
        })

        .addCase(fetchRecipeById.fulfilled,(state,action)=>{
          state.status="succeeded";
          state.selected=action.payload;
        })

        .addCase(fetchRecipeById.rejected,(state,action)=>{
          state.status="failed";
          state.error=action.error.message;
        })
  }
});

export const {addFavorite,removeFavorite}=recipesSlice.actions;
export default recipesSlice.reducer;
