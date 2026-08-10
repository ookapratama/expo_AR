import React from "react";
import { useLocalSearchParams } from "expo-router";
import FilteredAnimalList from "@/components/FilteredAnimalList";

const ByClassification = () => {
  const { classification } = useLocalSearchParams<{ classification: string }>();

  return (
    <FilteredAnimalList filterKey="classification" filterValue={classification} />
  );
};

export default ByClassification;
