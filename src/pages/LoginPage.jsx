import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { TextInput, useTheme, Button } from "react-native-paper";
import { useApp } from "../context/AppContext";
import CookieManager from "../lib/cookies";
import { Vibration } from "react-native";

const LoginPage = () => {
  const theme = useTheme();

  const { baseURL, setBaseURL, setSignedIn, setRegistration } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const login = async () => {
    setError("");

    try {
      const response = await fetch(`${baseURL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data?.error || "Anmeldung fehlgeschlagen.");
        return;
      }

      if (!data?.user?.id) {
        setError("Ungültige Serverantwort.");
        return;
      }

      const setCookie = response.headers.get("set-cookie");

      if (!setCookie) {
        setError("Server hat keinen Session-Cookie zurückgegeben.");
        return;
      }

      await CookieManager.save(setCookie);

      console.log("Session-Cookie gespeichert!");

      setSignedIn(true);
    } catch (error) {
      setError("Login Fehler: Bitte überprüfe deine Login Daten");
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View style={styles.body}>
          <Text
            style={[
              styles.logintext,
              {
                color: theme.colors.onBackground,
              },
            ]}
          >
            Anmelden
          </Text>
          <View
            style={[
              styles.fieldwrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <TextInput
              mode="flat"
              style={styles.input}
              placeholder="Base-URL"
              right={<TextInput.Icon icon="web" />}
              onChangeText={(text) => setBaseURL(text)}
              value={baseURL}
              onSubmitEditing={login}
              onPress={() => Vibration.vibrate(10)}
            />
            <TextInput
              mode="flat"
              style={styles.input}
              placeholder="Benutzername"
              right={<TextInput.Icon icon="account" />}
              onChangeText={(text) => setUsername(text)}
              value={username}
              onSubmitEditing={login}
              onPress={() => Vibration.vibrate(10)}
            />
            <TextInput
              mode="flat"
              style={styles.input}
              placeholder="Passwort"
              secureTextEntry
              right={<TextInput.Icon icon="lock" />}
              onChangeText={(text) => setPassword(text)}
              value={password}
              onSubmitEditing={login}
              onPress={() => Vibration.vibrate(10)}
            />
            {error ? (
              <Text style={{ color: theme.colors.onSurface }}>{error}</Text>
            ) : (
              <></>
            )}
            <Button
              icon="login"
              mode="contained"
              onPress={() => {
                login();
                Vibration.vibrate(10);
              }}
            >
              Anmelden
            </Button>
            <Button
              onPress={() => {
                setRegistration(true);
                Vibration.vibrate(10);
              }}
            >
              Registrieren
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  logintext: {
    fontSize: 18,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
  },
  fieldwrapper: {
    width: "80%",
    padding: 15,
    borderRadius: 15,
    gap: 15,
  },
});
