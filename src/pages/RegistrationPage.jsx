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

const RegistrationPage = () => {
  const theme = useTheme();

  const { baseURL, setBaseURL, setRegistration } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const registrate = async () => {
    try {
      fetch(`${baseURL}/api/create_user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });
    } catch {
    } finally {
      setRegistration(false);
      setPassword("");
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
            Registrieren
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
              onSubmitEditing={registrate}
              onPress={() => Vibration.vibrate(10)}
            />
            <TextInput
              mode="flat"
              style={styles.input}
              placeholder="Benutzername"
              right={<TextInput.Icon icon="account" />}
              onChangeText={(text) => setUsername(text)}
              value={username}
              onSubmitEditing={registrate}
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
              onSubmitEditing={registrate}
              onPress={() => Vibration.vibrate(10)}
            />

            <Button
              icon="account-plus"
              mode="contained"
              onPress={() => {
                registrate();
                Vibration.vibrate(10);
              }}
            >
              Registrieren
            </Button>
            <Button
              onPress={() => {
                setRegistration(false);
                Vibration.vibrate(10);
              }}
            >
              Anmelden
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default RegistrationPage;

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
