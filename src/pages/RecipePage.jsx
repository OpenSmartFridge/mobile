import { Linking, RefreshControl, StyleSheet, Text, View } from "react-native";
import React, { useCallback, useState } from "react";
import {
  Button,
  IconButton,
  Modal,
  Portal,
  useTheme,
} from "react-native-paper";
import { ScrollView, Vibration } from "react-native";
import { useApp } from "../context/AppContext";
import { useEffect } from "react";
import Recipe from "../components/Recipe";
import RecipeSkeleton from "../components/RecipeSkeleton";
import { apiFetch } from "../lib/api";

const RecipePage = () => {
  const theme = useTheme();

  const [refreshing, setRefreshing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [doneModalVisible, setDoneModalVisible] = useState(false);

  const { recipes, getRecipes, baseURL, loadingRecipes } = useApp();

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

    await apiFetch(baseURL, "/api/generate_recipe", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    await getRecipes();
    setGenerating(false);
    setDoneModalVisible(true);
  };

  const generateFreshRecipe = async () => {
    setGenerating(true);

    await apiFetch(baseURL, "/api/generate_fresh_recipe", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    await getRecipes();
    setGenerating(false);
    setDoneModalVisible(true);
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
          <Button
            mode="contained"
            onPress={() => {
              generateRecipe();
              Vibration.vibrate(10);
            }}
            style={styles.generateButton}
          >
            {generating ? "generieren ..." : "Rezept generieren"}
          </Button>
          <IconButton
            icon="refresh"
            mode="contained"
            onPress={() => {
              generateFreshRecipe();
              Vibration.vibrate(10);
            }}
          />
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
          {loadingRecipes && recipes.length === 0 ? (
            <>
              <RecipeSkeleton />
              <RecipeSkeleton />
            </>
          ) : (
            <>
              {recipes
                .slice()
                .sort((a, b) => new Date(a.CreatedAt) - new Date(b.CreatedAt))
                .map((r) => (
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
                  <Button
                    mode="text"
                    onPress={() => {
                      openHelp();
                      Vibration.vibrate(10);
                    }}
                  >
                    Hilfe
                  </Button>
                </View>
              )}
            </>
          )}
        </ScrollView>
      </View>

      <Portal>
        <Modal
          visible={doneModalVisible}
          onDismiss={() => setDoneModalVisible(false)}
          contentContainerStyle={[
            styles.modalContent,
            { backgroundColor: theme.colors.background },
          ]}
        >
          <Text
            style={[styles.modalTitle, { color: theme.colors.onBackground }]}
          >
            Rezept generiert!
          </Text>
          <Text
            style={[styles.modalText, { color: theme.colors.onBackground }]}
          >
            Dein neues Rezept wurde erfolgreich erstellt.
          </Text>
          <Button
            mode="contained"
            onPress={() => {
              setDoneModalVisible(false);
              Vibration.vibrate(10);
            }}
          >
            Schließen
          </Button>
        </Modal>
      </Portal>
    </View>
  );
};

export default RecipePage;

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
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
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
  modalContent: {
    margin: 20,
    padding: 20,
    borderRadius: 8,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalText: {
    fontSize: 14,
  },
  generateButton: {
    flex: 1,
  },
});
