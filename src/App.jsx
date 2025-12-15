import React, { useCallback, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import RecipeDetailView from "./Components/RecipeDetailView";
import SearchView from "./Components/SearchView";
import Cuisine from "./Components/Cuisine";
import HomeView from "./Components/HomeView";
import { API_URL } from "./Components/useFetch";

const App = () => {
  const [searchrResult, setsearchResult] = useState([]);
  const [searLoading, setsearLoading] = useState(false);
  const filterRecipe = useCallback(async (query, filterType) => {
    setsearchResult([]);
    setsearLoading(true);
    try {
      const res = await fetch(`${API_URL}filter.php?${filterType}=${query}`);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const result = await res.json();
      setsearchResult(result?.meals || []);
    } catch (error) {
      console.log(error);
    } finally {
      setsearLoading(false);
    }
  }, []);
  const filterByCategory = useCallback(
    (category) => {
      filterRecipe(category, "c");
    },
    [filterRecipe]
  );
  const filterByArea = useCallback(
    (area) => {
      filterRecipe(area, "a");
    },
    [filterRecipe]
  );

  const handleSearch = useCallback(async (query) => {
    setsearchResult([]);
    setsearLoading(true);
    try {
      const res = await fetch(`${API_URL}search.php?s=${query}`);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const result = await res.json();
      setsearchResult(result?.meals || []);
    } catch (error) {
      console.log(error);
    } finally {
      setsearLoading(false);
    }
  }, []);
  return (
    <>
      <Router>
        <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
          <Navbar handleSearch={handleSearch} />
          <Cuisine filterByArea={filterByArea} />

          <Routes>
            <Route path="/" element={<HomeView  filterByCategory={filterByCategory}/>} />
            <Route path="/recipe/:id" element={<RecipeDetailView />} />
            <Route
              path="/search/:query"
              element={
                <SearchView meals={searchrResult} loading={searLoading} />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  );
};

export default App;
