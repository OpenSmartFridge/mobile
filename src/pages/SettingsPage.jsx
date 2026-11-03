import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "react-native-paper/src/core/theming";
import { Button, TextInput } from "react-native-paper";
import { useApp } from "../context/AppContext";

const SettingsPage = () => {
  const theme = useTheme();

  const { diet } = useApp();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
        Einstellungen
      </Text>
      <View style={styles.body}>
        <View
          style={[
            styles.dietWrapper,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <TextInput
            mode="outlined"
            label="Ernährung"
            style={styles.input}
            value={diet}
          />
          <Button mode="contained" style={styles.dietButton}>
            Speichern
          </Button>
        </View>
      </View>
    </View>
  );
};

export default SettingsPage;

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
  dietWrapper: {
    padding: 15,
    borderRadius: 15,
  },
  input: {
    alignSelf: "stretch",
  },
  dietButton: {
    marginTop: 15,
  },
});
