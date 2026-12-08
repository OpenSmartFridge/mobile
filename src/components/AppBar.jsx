import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Vibration,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "react-native-paper";
import { useApp } from "../context/AppContext";
import { apiFetch } from "../lib/api";
import CookieManager from "../lib/cookies";

const AppBar = () => {
  const theme = useTheme();

  const { signedIn, setSignedIn, baseURL, getProducts, getRecipes, getUser } =
    useApp();

  const refreshData = async () => {
    await Promise.all([getProducts(), getRecipes(), getUser()]);
  };

  const logout = async () => {
    await apiFetch(baseURL, "/api/logout", {
      method: "GET",
    });

    await CookieManager.clear();
    await setSignedIn(false);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.elevation.level2 },
      ]}
    >
      <TouchableOpacity
        style={styles.headerwrapper}
        onPress={() => {
          refreshData();
          Vibration.vibrate(10);
        }}
      >
        <Text style={[styles.text, { color: theme.colors.onSurface }]}>
          SmartFridge
        </Text>
      </TouchableOpacity>

      {signedIn ? (
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => {
              logout();
              Vibration.vibrate(10);
            }}
            style={[
              styles.action,
              { backgroundColor: theme.colors.surfaceVariant },
            ]}
          >
            <Ionicons
              name="log-out-outline"
              size={24}
              color={theme.colors.onSurfaceVariant}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <></>
      )}
    </View>
  );
};

export default AppBar;

const styles = StyleSheet.create({
  container: {
    height: 92,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.5,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
  actions: {
    position: "absolute",
    right: 20,
    bottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  action: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.5,
  },
  headerwrapper: {
    flex: 1,
    position: "absolute",
    bottom: -15,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
