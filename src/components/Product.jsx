import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { IconButton, useTheme } from "react-native-paper";
import { useApp } from "../context/AppContext";

const Product = (props) => {
  const theme = useTheme();

  const { baseURL, getProducts } = useApp();

  const deleteProduct = async (id) => {
    await fetch(baseURL + "/api/delete_product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    });

    await getProducts();
  };

  return (
    <View
      style={[
        styles.taskWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <Text style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
        {props.name}
      </Text>
      <IconButton
        icon="delete"
        size={20}
        style={{ margin: 0 }}
        onPress={() => deleteProduct(props.id)}
      />
    </View>
  );
};

export default Product;

const styles = StyleSheet.create({
  taskWrapper: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    flexDirection: "row",
  },
});
