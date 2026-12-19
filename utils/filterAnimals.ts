export function filterAnimals<T extends { title: string; category: string; classification: string }>(animals: readonly T[], filterKey: "category" | "classification", filterValue: string, searchValue: string): T[] {
  const query = searchValue.trim().toLowerCase();
  return animals.filter(
    (item) =>
      item[filterKey] === filterValue &&
      item.title.toLowerCase().includes(query)
  );
}
