import { Linking, RefreshControl, StyleSheet, Text, View } from "react-native";
import React, { useCallback, useState } from "react";
import { Button, useTheme } from "react-native-paper";
import { ScrollView } from "react-native";
import { useApp } from "../context/AppContext";
import { useEffect } from "react";
import Recipe from "../components/Recipe";

const ReceiptPage = () => {
  const theme = useTheme();

  const [refreshing, setRefreshing] = useState(false);

  const [generating, setGenerating] = useState(false);

  const { recipes, getRecipes, baseURL } = useApp();

  useEffect(() => {
    const loadRecipes = async () => {
      await getRecipes();
    };

    loadRecipes();
  }, [getRecipes]);

  useEffect(() => {
    const refreshInterval = setInterval(getRecipes, 30000);

    return () => clearInterval(refreshInterval);
  }, [getRecipes]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getRecipes();
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  const generateRecipe = async () => {
    setGenerating(true);

    await fetch(baseURL + "/api/generate_recipe", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    await getRecipes();
    setGenerating(false);
  };

  const openHelp = () => {
    Linking.openURL("https://opensmartfridge.de");
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
        Rezepte
      </Text>
      <View style={styles.body}>
        <View style={styles.generatewrapper}>
          <Button mode="contained" onPress={generateRecipe}>
            {generating ? "generieren ..." : "Rezept generieren"}
          </Button>
        </View>
        <View
          style={[
            styles.verticalline,
            { backgroundColor: theme.colors.onBackground },
          ]}
        />

        <ScrollView
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {recipes.map((r) => (
            <Recipe
              key={r.Id}
              name={r.name}
              description={r.description}
              ingredients={r.ingredients}
              steps={r.steps}
              servings={r.servings}
              isFavorite={r.IsFavorite}
              id={r.Id}
            />
          ))}
          {recipes.length === 0 && (
            <View style={styles.emptyWrapperVertical}>
              <Text
                style={[
                  styles.emptyTextVertical,
                  { color: theme.colors.onBackground },
                ]}
              >
                Bitte lasse ein Rezept generieren
              </Text>
              <Button mode="text" onPress={openHelp}>
                Hilfe
              </Button>
            </View>
          )}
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
  emptyWrapperVertical: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  emptyTextVertical: {
    textAlign: "center",
    fontSize: 16,
    opacity: 0.6,
  },
});
