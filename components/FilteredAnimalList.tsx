import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, useWindowDimensions } from "react-native";
import { useNavigation } from "expo-router";
import { Button, TextInput } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Card from "@/components/Card";
import { ThemedText } from "@/components/ThemedText";
import { useColors } from "@/components/useColors";
import { AnimalImages } from "@/constants/Images";
import { filterAnimals } from "@/utils/filterAnimals";

const SPACING = 16;
const MIN_CARD_WIDTH = 220;

interface FilteredAnimalListProps {
  filterKey: "category" | "classification";
  filterValue: string;
}

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchField = ({ value, onChange }: SearchFieldProps) => (
  <TextInput
    mode="outlined"
    label="Cari hewan"
    accessibilityLabel="Cari hewan"
    value={value}
    onChangeText={onChange}
    left={<TextInput.Icon icon="magnify" accessible={false} />}
    right={
      value ? (
        <TextInput.Icon
          icon="close"
          accessibilityLabel="Hapus pencarian"
          onPress={() => onChange("")}
        />
      ) : null
    }
  />
);

const EmptyState = ({ query, onClear }: { query: string; onClear: () => void }) => (
  <View style={styles.empty}>
    <ThemedText type="subtitle" style={styles.centered}>
      Hewan tidak ditemukan
    </ThemedText>
    {query !== "" && (
      <>
        <ThemedText style={styles.centered}>
          Tidak ada hewan bernama “{query}” di sini.
        </ThemedText>
        <Button
          mode="contained"
          onPress={onClear}
          contentStyle={styles.buttonContent}
        >
          Hapus pencarian
        </Button>
      </>
    )}
  </View>
);

const FilteredAnimalList = ({
  filterKey,
  filterValue,
}: FilteredAnimalListProps) => {
  const navigation = useNavigation();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    navigation.setOptions({ title: filterValue });
  }, [filterValue, navigation]);

  const columns = Math.max(2, Math.floor(width / MIN_CARD_WIDTH));
  const cardWidth = (width - SPACING * (columns + 1)) / columns;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.search}>
        <SearchField value={searchValue} onChange={setSearchValue} />
      </View>
      <FlatList
        key={columns}
        data={filterAnimals(AnimalImages, filterKey, filterValue, searchValue)}
        numColumns={columns}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Card animal={item} width={cardWidth} />}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + SPACING },
        ]}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <EmptyState
            query={searchValue.trim()}
            onClear={() => setSearchValue("")}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  search: {
    paddingHorizontal: SPACING,
    paddingVertical: 12,
  },
  content: {
    padding: SPACING,
    paddingTop: 4,
    gap: SPACING,
  },
  row: {
    gap: SPACING,
  },
  empty: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 48,
  },
  centered: {
    textAlign: "center",
  },
  buttonContent: {
    minHeight: 48,
  },
});

export default FilteredAnimalList;
