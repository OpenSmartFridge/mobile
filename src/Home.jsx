import AppBar from "./components/AppBar";
import NavigationBar from "./components/NavigationBar";
import { StyleSheet, View } from "react-native";
import { useApp } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";

const Home = () => {
  const { signedIn, registration } = useApp();

  return (
    <View style={styles.container}>
      <AppBar />
      {signedIn ? (
        <NavigationBar />
      ) : registration ? (
        <RegistrationPage />
      ) : (
        <LoginPage />
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
  },
});
