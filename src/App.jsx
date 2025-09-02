import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./pages/RecipeDetails";
import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css"; // don’t forget CSS

export default function App() {
  return (
    <>
      {/* Toast container should be outside Routes */}
      <ToastContainer position="top-center" autoClose={2000} />

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="recipes/:id" element={<RecipeDetails />} />

          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
