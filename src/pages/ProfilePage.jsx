import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { useTheme } from "react-native-paper/src/core/theming";
import { Button, TextInput } from "react-native-paper";
import { useApp } from "../context/AppContext";
import * as Clipboard from "expo-clipboard";

const ProfilePage = () => {
  const theme = useTheme();

  const { user, baseURL, getUser } = useApp();

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [diet, setDiet] = useState("");

  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    if (user?.diet?.String) {
      setDiet(user.diet.String);
    } else if (typeof user?.diet === "string") {
      setDiet(user.diet);
    } else {
      setDiet("");
    }
  }, [user]);

  const updateDiet = async () => {
    await fetch(baseURL + "/api/update_diet", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ diet: diet }),
    });
    await getUser();
  };

  const updatePassword = async () => {
    try {
      const response = await fetch(baseURL + "/api/update_password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password: password,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (data && data.message !== null && data.message !== undefined) {
        setPasswordError("Erfolg");
      }
    } catch (error) {
      setPasswordError("Falsches Passwort");
    }
  };

  const getApiKey = async () => {
    const response = await fetch(baseURL + "/api/create_key", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    setApiKey(data.key);
  };

  const copyKeyToClipboard = async () => {
    await Clipboard.setStringAsync(apiKey);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView>
        <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
          Profil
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
              onChangeText={setDiet}
            />
            <Button
              mode="contained"
              style={styles.dietButton}
              onPress={updateDiet}
            >
              Speichern
            </Button>
          </View>
          <View
            style={[
              styles.passwordWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <TextInput
              mode="outlined"
              label="altes Passwort"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TextInput
              mode="outlined"
              label="neues Passwort"
              style={[styles.input, styles.secondInput]}
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
            />

            {passwordError ? (
              <View style={styles.passwordErrorWrapper}>
                <Text
                  style={[
                    styles.passwordError,
                    { color: theme.colors.onSurface },
                  ]}
                >
                  {passwordError}
                </Text>
              </View>
            ) : (
              <></>
            )}

            <Button
              mode="contained"
              style={styles.passwordButton}
              onPress={updatePassword}
            >
              Ändern
            </Button>
          </View>
          <View
            style={[
              styles.apiWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            {apiKey ? (
              <View style={styles.apiKeyWrapper}>
                <Text style={{ color: theme.colors.onSurface }}>
                  Wird nur einmal angezeigt
                </Text>
                <TextInput
                  style={styles.input}
                  editable={false}
                  multiline={true}
                  selectTextOnFocus={true}
                  mode="outlined"
                  label="Key"
                  value={apiKey}
                  right={
                    <TextInput.Icon
                      icon="content-copy"
                      onPress={copyKeyToClipboard}
                    />
                  }
                />
              </View>
            ) : (
              <></>
            )}
            <Button mode="contained" onPress={getApiKey}>
              API Key erstellen und alten löschen
            </Button>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfilePage;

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
  passwordWrapper: {
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
  },
  passwordButton: {
    marginTop: 15,
  },
  passwordError: {
    marginTop: 15,
  },
  passwordErrorWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  secondInput: {
    marginTop: 8,
  },
  apiWrapper: {
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
  },
  apiKeyWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
});
