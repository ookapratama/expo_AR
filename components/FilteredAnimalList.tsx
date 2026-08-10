import { ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "expo-router";
import { ThemedView } from "@/components/ThemedView";
import { TextInput, useTheme } from "react-native-paper";
import Card from "@/components/Card";
import { heightPercentageToDP as h } from "@/constants/Responsive";
import { AnimalImages } from "@/constants/Images";
import { useThemeColor } from "@/hooks/useThemeColor";

interface FilteredAnimalListProps {
  filterKey: "category" | "classification";
  filterValue: string;
}

const FilteredAnimalList = ({
  filterKey,
  filterValue,
}: FilteredAnimalListProps) => {
  const navigation = useNavigation();
  const colors = useTheme();
  const backgroundColor = useThemeColor({}, "background");

  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    navigation.setOptions({
      title: filterValue,
    });
  }, [filterValue]);

  const filteredAnimals = AnimalImages.filter(
    (item) =>
      item[filterKey] === filterValue &&
      item.title.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <ScrollView
      style={{
        flex: 1,
        paddingHorizontal: 14,
        paddingTop: 20,
        backgroundColor,
      }}
      contentContainerStyle={{ flexGrow: 1 }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
    >
      <TextInput
        value={searchValue}
        style={{ backgroundColor: colors.colors.onPrimary }}
        onChangeText={(text) => setSearchValue(text)}
        label={"Search"}
        mode="outlined"
        right={<TextInput.Icon icon={"magnify"} />}
      />
      <ThemedView
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginTop: h(3),
        }}
      >
        {filteredAnimals.map((item) => (
          <Card key={item.id} idx={item.id} title={item.title} url={item.url} />
        ))}
      </ThemedView>
    </ScrollView>
  );
};

export default FilteredAnimalList;
