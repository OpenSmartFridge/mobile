import { ScrollView, StyleSheet, View, RefreshControl } from "react-native";
import React, { useState, useEffect, useCallback, version } from "react";
import { useTheme } from "react-native-paper/src/core/theming";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { useApp } from "../context/AppContext";
import * as Clipboard from "expo-clipboard";
import { Dropdown } from "react-native-paper-dropdown";
import { Vibration } from "react-native";
import * as Application from "expo-application";
import * as Updates from "expo-updates";
import { apiFetch } from "../lib/api";

const ProfilePage = () => {
  const theme = useTheme();

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const [refreshing, setRefreshing] = useState(false);

  const { user, baseURL, getUser, setSignedIn } = useApp();

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [diet, setDiet] = useState("");

  const [apiKey, setApiKey] = useState("");

  const [dropdownSelected, setDropdownSelected] = useState("");
  const [notificationBaseURL, setNotificationBaseURL] = useState("");
  const [gotifyToken, setGotifyToken] = useState("");
  const [ntfyTopic, setNtfyTopic] = useState("");
  const [notificationSaved, setNotificationSaved] = useState(false);
  const [sendedTestNotification, setSendedTestNotification] = useState(false);

  const [deletePressed, setDeletePressed] = useState(false);
  const [checkingUpdates, setCheckingUpdates] = useState(false);
  const [updateStatus, setUpdateStatus] = useState("");
  const [updateError, setUpdateError] = useState("");

  const notifyOptions = [
    { label: "Gotify", value: "1" },
    { label: "ntfy", value: "2" },
  ];

  const appVersion = Application.nativeApplicationVersion;
  const buildNumber = Application.nativeBuildVersion;

  const checkForUpdates = async () => {
    setCheckingUpdates(true);
    setUpdateStatus("");
    setUpdateError("");

    try {
      if (!Updates.isEnabled) {
        setUpdateError(
          "OTA-Updates sind für diese Installation nicht aktiviert.",
        );
        return;
      }

      const update = await Updates.checkForUpdateAsync();
      if (!update.isAvailable) {
        setUpdateStatus("Die App ist auf dem neuesten Stand.");
        return;
      }

      const result = await Updates.fetchUpdateAsync();
      if (!result.isNew) {
        setUpdateStatus("Es wurde kein neues Update geladen.");
        return;
      }

      setUpdateStatus("Update geladen. Die App wird neu gestartet.");
      await Updates.reloadAsync();
    } catch (error) {
      setUpdateError(
        error instanceof Error ? error.message : "Unbekannter Update-Fehler.",
      );
    } finally {
      setCheckingUpdates(false);
    }
  };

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
    await apiFetch(baseURL, "/api/update_diet", {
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
      const response = await apiFetch(baseURL, "/api/update_password", {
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
    const response = await apiFetch(baseURL, "/api/create_key", {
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

  const insertNotificationProvider = async () => {
    if (dropdownSelected === "1") {
      apiFetch(baseURL, "/api/insert_notification_provider", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          provider: "gotify",
          base_url: notificationBaseURL,
          key: gotifyToken,
          topic: "",
        }),
      });
    } else if (dropdownSelected === "2") {
      apiFetch(baseURL, "/api/insert_notification_provider", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          provider: "ntfy",
          base_url: notificationBaseURL,
          key: "",
          topic: ntfyTopic,
        }),
      });
    }

    setNotificationSaved(true);
    await sleep(2000);
    setNotificationSaved(false);
  };

  const sendTestNotification = async () => {
    apiFetch(baseURL, "/api/send_test_notification", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "SmartFridge",
        message: "Es klappt!",
        priority: 8,
      }),
    });

    setSendedTestNotification(true);
    await sleep(2000);
    setSendedTestNotification(false);
  };

  const getProfile = async () => {
    await getUser();
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getProfile;
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  const handleDelete = async () => {
    if (!deletePressed) {
      setDeletePressed(true);
    } else if (deletePressed) {
      setDeletePressed(false);

      try {
        const response = await apiFetch(baseURL, "/api/delete_own_user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        console.log(data);

        if (data.message) {
          await setSignedIn(false);
          console.log("test");
        }
      } catch {}
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
            Profil
          </Text>
          <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
            {user.username}
          </Text>
        </View>
        <View style={styles.body}>
          <View
            style={[
              styles.dietWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <Text mode="headlineLarge" style={styles.settingsTitle}>
              Ernährungs-Einstellungen
            </Text>
            <TextInput
              mode="outlined"
              label="Ernährung"
              style={styles.input}
              value={diet}
              onChangeText={setDiet}
              onSubmitEditing={updateDiet}
            />
            <Button
              mode="contained"
              style={styles.dietButton}
              onPress={() => {
                updateDiet();
                Vibration.vibrate(10);
              }}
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
            <Text mode="headlineLarge" style={styles.settingsTitle}>
              Passwort-Einstellungen
            </Text>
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
              onSubmitEditing={updatePassword}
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
              onPress={() => {
                updatePassword();
                Vibration.vibrate(10);
              }}
            >
              Ändern
            </Button>
          </View>
          <View
            style={[
              styles.notifyWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <Text mode="headlineLarge" style={styles.settingsTitle}>
              Benachrichtigungs-Einstellungen
            </Text>
            <Dropdown
              label="Benachrichtiguns Provider"
              placeholder="Auswählen"
              mode="outlined"
              options={notifyOptions}
              onSelect={setDropdownSelected}
              value={dropdownSelected}
            />
            {dropdownSelected === "1" ? (
              <>
                <TextInput
                  mode="outlined"
                  label="Base-URL"
                  style={[styles.input, styles.secondInput]}
                  value={notificationBaseURL}
                  onChangeText={setNotificationBaseURL}
                />
                <TextInput
                  mode="outlined"
                  label="Gotify Token"
                  style={[styles.input, styles.secondInput]}
                  value={gotifyToken}
                  onChangeText={setGotifyToken}
                  secureTextEntry
                  onSubmitEditing={insertNotificationProvider}
                />
              </>
            ) : dropdownSelected === "2" ? (
              <>
                <TextInput
                  mode="outlined"
                  label="Base-URL"
                  style={[styles.input, styles.secondInput]}
                  value={notificationBaseURL}
                  onChangeText={setNotificationBaseURL}
                />
                <TextInput
                  mode="outlined"
                  label="ntfy Topic"
                  style={[styles.input, styles.secondInput]}
                  value={ntfyTopic}
                  onChangeText={setNtfyTopic}
                  onSubmitEditing={insertNotificationProvider}
                />
              </>
            ) : (
              <></>
            )}
            <Button
              mode="contained"
              style={styles.notificationButton}
              onPress={() => {
                insertNotificationProvider();
                Vibration.vibrate(10);
              }}
            >
              {notificationSaved ? "Gespeichert" : "Speichern"}
            </Button>
            <Button
              mode="contained"
              style={styles.notificationButton}
              onPress={() => {
                sendTestNotification();
                Vibration.vibrate(10);
              }}
            >
              {sendedTestNotification ? "Gesendet" : "Test-Benachrichtigung"}
            </Button>
          </View>
          <View
            style={[
              styles.apiWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <Text mode="headlineLarge" style={styles.settingsTitle}>
              API-Einstellungen
            </Text>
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
                      onPress={() => {
                        copyKeyToClipboard();
                        Vibration.vibrate(10);
                      }}
                    />
                  }
                />
              </View>
            ) : (
              <></>
            )}
            <Button
              mode="contained"
              onPress={() => {
                getApiKey();
                Vibration.vibrate(10);
              }}
            >
              API Key erstellen und alten löschen
            </Button>
          </View>

          <View
            style={[
              styles.deleteWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <Button
              mode="contained"
              onPress={() => {
                handleDelete();
                Vibration.vibrate(10);
              }}
              style={{
                backgroundColor: theme.colors.error,
              }}
            >
              <Text style={{ color: theme.colors.onError, fontWeight: 700 }}>
                {deletePressed ? "bist du dir sicher?" : "Account löschen"}
              </Text>
            </Button>
          </View>
          <View
            style={[
              styles.updateWrapper,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <Text mode="headlineLarge" style={styles.settingsTitle}>
              Over-The-Air-Updates
            </Text>
            <Text>Channel: {Updates.channel ?? "nicht verfügbar"}</Text>
            <Text>
              Runtime-Version: {Updates.runtimeVersion ?? "nicht verfügbar"}
            </Text>
            <Text>
              Update-ID:{" "}
              {Updates.updateId ??
                (Updates.isEmbeddedLaunch
                  ? "eingebettetes Update"
                  : "nicht verfügbar")}
            </Text>
            {updateStatus ? <Text>{updateStatus}</Text> : null}
            {updateError ? (
              <Text style={{ color: theme.colors.error }}>
                Update-Fehler: {updateError}
              </Text>
            ) : null}
            <Button
              mode="contained"
              onPress={checkForUpdates}
              loading={checkingUpdates}
              disabled={checkingUpdates}
            >
              Nach Updates suchen
            </Button>
          </View>
          <View style={styles.version}>
            <HelperText>
              Version {appVersion} ({buildNumber})
            </HelperText>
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
  settingsTitle: {
    marginBottom: 8,
  },
  notifyWrapper: {
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
  },
  notificationButton: {
    marginTop: 15,
  },
  deleteWrapper: {
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
  },
  updateWrapper: {
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  version: {
    justifyContent: "center",
    alignItems: "center",
  },
});
