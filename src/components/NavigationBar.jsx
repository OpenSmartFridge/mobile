import React from "react";
import { BottomNavigation, useTheme } from "react-native-paper";
import { Vibration } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProductPage from "../pages/ProductPage";
import ProfilePage from "../pages/ProfilePage";
import RecipePage from "../pages/RecipePage";

const ProductsRoute = () => <ProductPage />;
const RecipeRoute = () => <RecipePage />;
const ProfileRoute = () => <ProfilePage />;

const NavigationBar = () => {
  const theme = useTheme();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    {
      key: "products",
      title: "Produkte",
      focusedIcon: "home",
      unfocusedIcon: "home-outline",
    },
    {
      key: "recipes",
      title: "Rezepte",
      focusedIcon: "receipt",
      unfocusedIcon: "receipt-outline",
    },
    {
      key: "profile",
      title: "Profil",
      focusedIcon: "account",
      unfocusedIcon: "account-outline",
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    products: ProductsRoute,
    recipes: RecipeRoute,
    profile: ProfileRoute,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={(index) => {
        setIndex(index);
        Vibration.vibrate(10);
      }}
      renderScene={renderScene}
      barStyle={{ backgroundColor: theme.colors.surface }}
      activeColor={theme.colors.onPrimaryContainer}
      inactiveColor={theme.colors.onSurfaceVariant}
      activeIndicatorStyle={{
        backgroundColor: theme.colors.primaryContainer,
      }}
    />
  );
};

export default NavigationBar;
