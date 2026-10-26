import AppBar from "./components/AppBar";
import NavigationBar from "./components/NavigationBar";
import { StyleSheet, View } from "react-native";

const Home = () => {
  return (
    <View style={styles.container}>
      <AppBar />
      <NavigationBar />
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
