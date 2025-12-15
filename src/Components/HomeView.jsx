import React from "react";
import RecipeSilder from "./RecipeSilder";
import TrandingRecipe from "./TrandingRecipe";
import CategorySelecton from "./CategorySelecton";
import { API_URL } from "./useFetch";
const HomeView = ({filterByCategory}) => {
  return (
    <>
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <RecipeSilder title="Staff Curated Picks" fetchurl={`${API_URL}search.php?f=c`} />
        <TrandingRecipe  title="Quick & Easy Meals" fetchurl={`${API_URL}filter.php?a=Canadian`}/>
        <CategorySelecton filterByCategory={filterByCategory} />
      </main>
    </>
  );
};

export default HomeView;
