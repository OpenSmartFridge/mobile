import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Button, useTheme } from "react-native-paper";
import { ScrollView } from "react-native";
import { useApp } from "../context/AppContext";
import { useEffect } from "react";

const ReceiptPage = () => {
  const theme = useTheme();

  const { recipes, getRecipes } = useApp();

  useEffect(async () => {
    await getRecipes();
  }, []);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
        Rezepte
      </Text>
      <View style={styles.body}>
        <View style={styles.generatewrapper}>
          <Button mode="contained">Rezept generieren</Button>
        </View>
        <View
          style={[
            styles.verticalline,
            { backgroundColor: theme.colors.onBackground },
          ]}
        />

        <ScrollView>
          {recipes.map((r) => (
            <Recipe
              key={r.Id}
              name={r.name}
              description={r.description}
              ingredients={r.ingredients}
              steps={r.steps}
              servings={r.servings}
              isFavorite={r.IsFavorite}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default ReceiptPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  body: {
    flex: 1,
    gap: 12,
  },
  verticalline: {
    height: 1,
    width: "100%",
  },
  generatewrapper: {
    paddingBottom: 12,
  },
});
