import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Vibration,
} from "react-native";
import React, { useState } from "react";
import { useTheme, IconButton } from "react-native-paper";
import { useApp } from "../context/AppContext";
import { apiFetch } from "../lib/api";

const Recipe = (props) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);

  const { getRecipes, baseURL } = useApp();

  const toggleFavorite = async () => {
    await apiFetch(baseURL, "/api/toggle_favorite", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: props.id,
      }),
    });

    await getRecipes();
  };

  const deleteRecipe = async () => {
    await apiFetch(baseURL, "/api/delete_recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: props.id,
      }),
    });

    await getRecipes();
  };

  return (
    <TouchableOpacity
      onPress={() => {
        setExpanded((prev) => !prev);
        Vibration.vibrate(10);
      }}
      style={[
        styles.recipeWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.name,
            { color: theme.colors.onSurfaceVariant, flex: 1 },
          ]}
        >
          {props.name}
        </Text>

        <View style={styles.actions}>
          <IconButton
            icon={props.isFavorite ? "star" : "star-outline"}
            iconColor={theme.colors.onSurfaceVariant}
            size={24}
            onPress={() => {
              toggleFavorite();
              Vibration.vibrate(10);
            }}
          />
          <IconButton
            icon="delete-outline"
            iconColor={theme.colors.onSurfaceVariant}
            size={24}
            onPress={() => {
              deleteRecipe();
              Vibration.vibrate(10);
            }}
          />
        </View>
      </View>

      <Text
        style={[styles.description, { color: theme.colors.onSurfaceVariant }]}
      >
        {props.description}
      </Text>

      <View style={styles.meta}>
        <Text style={{ color: theme.colors.onSurfaceVariant }}>
          {props.servings} Portionen
        </Text>
      </View>

      {expanded && (
        <View style={styles.details}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.colors.onSurfaceVariant },
            ]}
          >
            Zutaten
          </Text>
          {props.ingredients?.map((ingredient, index) => (
            <Text
              key={index}
              style={[
                styles.detailText,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              • {ingredient.amount} {ingredient.unit} {ingredient.name}
            </Text>
          ))}

          <Text
            style={[
              styles.sectionTitle,
              { color: theme.colors.onSurfaceVariant, marginTop: 10 },
            ]}
          >
            Zubereitung
          </Text>
          {props.steps?.map((step, index) => (
            <Text
              key={index}
              style={[
                styles.detailText,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              {index + 1}. {step}
            </Text>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Recipe;

const styles = StyleSheet.create({
  recipeWrapper: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    gap: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  actions: {
    flexDirection: "row",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  details: {
    marginTop: 10,
    gap: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
  },
  detailText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
