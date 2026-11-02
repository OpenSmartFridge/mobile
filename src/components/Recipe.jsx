import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "react-native-paper";

const Recipe = (props) => {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.recipeWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <Text style={[styles.name, { color: theme.colors.onSurfaceVariant }]}>
        {props.name}
      </Text>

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
    </View>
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
});
