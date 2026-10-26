import React from "react";
import { BottomNavigation, useTheme } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import ProductPage from "../pages/ProductPage";
import ReceiptPage from "../pages/ReceiptPage";
import SettingsPage from "../pages/SettingsPage";

const ProductsRoute = () => <ProductPage />;
const ReceiptsRoute = () => <ReceiptPage />;
const SettingsRoute = () => <SettingsPage />;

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
      key: "settings",
      title: "Einstellungen",
      focusedIcon: ({ color, size }) => (
        <Ionicons name="settings" size={size} color={color} />
      ),
      unfocusedIcon: ({ color, size }) => (
        <Ionicons name="settings-outline" size={size} color={color} />
      ),
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    products: ProductsRoute,
    receipts: ReceiptsRoute,
    settings: SettingsRoute,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      barStyle={{ backgroundColor: theme.colors.elevation.level2 }}
      activeColor={theme.colors.onSecondaryContainer}
      inactiveColor={theme.colors.onSurfaceVariant}
      activeIndicatorStyle={{
        backgroundColor: theme.colors.secondaryContainer,
      }}
    />
  );
};

export default NavigationBar;
