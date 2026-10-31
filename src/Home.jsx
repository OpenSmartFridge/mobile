import AppBar from "./components/AppBar";
import NavigationBar from "./components/NavigationBar";
import { StyleSheet, View } from "react-native";
import { useApp } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";

const Home = () => {
  const { signedIn } = useApp();

  return (
    <View style={styles.container}>
      <AppBar />
      {signedIn ? <NavigationBar /> : <LoginPage />}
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
