import { filterAnimals } from "./filterAnimals";

const animals = [
  { title: "Sumatran Tiger", category: "mammal", classification: "carnivore" },
  { title: "Komodo Dragon", category: "reptile", classification: "carnivore" },
  { title: "Asian Elephant", category: "mammal", classification: "herbivore" },
  { title: "Tiger Shark", category: "fish", classification: "carnivore" },
  { title: "Tiger", category: "mammal", classification: "carnivore" },
];

const titles = (items: readonly { title: string }[]) => items.map((item) => item.title);

const mammals = ["Sumatran Tiger", "Asian Elephant", "Tiger"];

describe("filterAnimals", () => {
  it("should return every item of the category when the query is empty", () => {
    expect(titles(filterAnimals(animals, "category", "mammal", ""))).toEqual(mammals);
  });

  it("should return every item of the category when the query is only whitespace", () => {
    expect(titles(filterAnimals(animals, "category", "mammal", "  \t\n "))).toEqual(mammals);
  });

  it("should ignore leading and trailing spaces when the query is padded", () => {
    expect(titles(filterAnimals(animals, "category", "mammal", "  tiger  "))).toEqual([
      "Sumatran Tiger",
      "Tiger",
    ]);
  });

  it("should match regardless of case when the query is mixed case", () => {
    expect(titles(filterAnimals(animals, "category", "mammal", "sUmAtRaN"))).toEqual([
      "Sumatran Tiger",
    ]);
  });

  it("should keep inner spaces when the query has several words", () => {
    expect(titles(filterAnimals(animals, "category", "mammal", "n tig"))).toEqual([
      "Sumatran Tiger",
    ]);
    expect(filterAnimals(animals, "category", "mammal", "sumatran  tiger")).toEqual([]);
    expect(filterAnimals(animals, "category", "mammal", "sumatrantiger")).toEqual([]);
  });

  it("should return an empty list when no title matches", () => {
    expect(filterAnimals(animals, "category", "mammal", "penguin")).toEqual([]);
  });

  it("should return an empty list when the input list is empty", () => {
    expect(filterAnimals([], "category", "mammal", "tiger")).toEqual([]);
  });

  it("should filter by classification when filterKey is classification", () => {
    expect(titles(filterAnimals(animals, "classification", "carnivore", "tiger"))).toEqual([
      "Sumatran Tiger",
      "Tiger Shark",
      "Tiger",
    ]);
  });

  it("should return an empty list when filterValue differs only in case", () => {
    expect(filterAnimals(animals, "category", "Mammal", "")).toEqual([]);
  });

  it("should keep the order and leave the input unchanged when filtering", () => {
    const input = animals.map((animal) => ({ ...animal }));
    const snapshot = animals.map((animal) => ({ ...animal }));

    const result = filterAnimals(input, "classification", "carnivore", "");

    expect(titles(result)).toEqual(["Sumatran Tiger", "Komodo Dragon", "Tiger Shark", "Tiger"]);
    expect(input).toEqual(snapshot);
    expect(result).not.toBe(input);
  });
});
