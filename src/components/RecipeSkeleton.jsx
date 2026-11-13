import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

const SkeletonBox = ({ width, height, borderRadius = 4, color, style }) => {
  const opacity = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.85,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.35,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: color,
          opacity,
        },
        style,
      ]}
    />
  );
};

const RecipeSkeleton = () => {
  const theme = useTheme();
  const skeletonColor = theme.dark ? "#3A3A3C" : "#D5D9DF";

  return (
    <View
      style={[
        styles.recipeWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <SkeletonBox width="65%" height={18} color={skeletonColor} />
        </View>

        <View style={styles.actions}>
          <SkeletonBox
            width={28}
            height={28}
            borderRadius={14}
            color={skeletonColor}
          />
          <SkeletonBox
            width={28}
            height={28}
            borderRadius={14}
            color={skeletonColor}
          />
        </View>
      </View>

      <SkeletonBox width="95%" height={14} color={skeletonColor} />
      <SkeletonBox width="70%" height={14} color={skeletonColor} />

      <View style={styles.meta}>
        <SkeletonBox width={85} height={14} color={skeletonColor} />
      </View>
    </View>
  );
};

export default RecipeSkeleton;

const styles = StyleSheet.create({
  recipeWrapper: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    gap: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 36, // Entspricht der Höhe der IconButtons im eingeklappten Zustand
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    paddingRight: 4,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 4,
  },
});
