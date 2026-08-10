import React from "react";
import { useLocalSearchParams } from "expo-router";
import FilteredAnimalList from "@/components/FilteredAnimalList";

const ByCategory = () => {
  const { category } = useLocalSearchParams<{ category: string }>();

  return <FilteredAnimalList filterKey="category" filterValue={category} />;
};

export default ByCategory;
