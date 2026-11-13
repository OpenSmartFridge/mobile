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

const ProductSkeleton = () => {
  const theme = useTheme();
  const skeletonColor = theme.dark ? "#3A3A3C" : "#D5D9DF";

  return (
    <View
      style={[
        styles.taskWrapper,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <View style={styles.nameWrapper}>
        <SkeletonBox width="60%" height={16} color={skeletonColor} />
        <View style={{ height: 6 }} />
        <SkeletonBox width="35%" height={14} color={skeletonColor} />
      </View>

      <View style={styles.actionsWrapper}>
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
  );
};

export default ProductSkeleton;

const styles = StyleSheet.create({
  taskWrapper: {
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    flexDirection: "row",
  },
  nameWrapper: {
    flex: 1,
  },
  actionsWrapper: {
    flexDirection: "row",
    gap: 8,
  },
});
