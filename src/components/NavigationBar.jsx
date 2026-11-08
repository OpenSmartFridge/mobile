import React from "react";
import { BottomNavigation, useTheme } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import ProductPage from "../pages/ProductPage";
import ReceiptPage from "../pages/ReceiptPage";
import ProfilePage from "../pages/ProfilePage";

const ProductsRoute = () => <ProductPage />;
const ReceiptsRoute = () => <ReceiptPage />;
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
      key: "receipts",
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
    receipts: ReceiptsRoute,
    profile: ProfileRoute,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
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
