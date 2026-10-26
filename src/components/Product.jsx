import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "react-native-paper";

const Product = (props) => {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.taskWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <Text style={{ color: theme.colors.onSurfaceVariant }}>{props.name}</Text>
    </View>
  );
};

export default Product;

const styles = StyleSheet.create({
  taskWrapper: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    justifyContent: "center",
    marginTop: 15,
  },
});
