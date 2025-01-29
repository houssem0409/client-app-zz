import React, { useEffect, useRef } from "react";
import { ScrollView } from "react-native";
import { View, StyleSheet, Animated } from "react-native";

const PizzaSkeletonLoader = () => {
  const shimmerAnimation = useRef(new Animated.Value(0)).current;

  const shimmerTranslateX = shimmerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200], // Controls the shimmer movement
  });

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerAnimation, {
        toValue: 1,
        duration: 1500, // Adjust speed of the shimmer
        useNativeDriver: true,
      })
    ).start();
  }, [shimmerAnimation]);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Render six loading boxes */}
      {Array.from({ length: 8 }).map((_, index) => (
        <View key={index} style={styles.skeletonBox}>
          <Animated.View
            style={[
              styles.shimmer,
              {
                transform: [{ translateX: shimmerTranslateX }],
              },
            ]}
          />
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 16,
    height: "100%",
    width: "100%",
  },
  skeletonBox: {
    width: "45%", // Adjust for responsive design
    aspectRatio: 1, // Makes the box a square
    backgroundColor: "#e0e0e0", // Placeholder color
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden", // Ensures shimmer stays within the box
  },
  shimmer: {
    width: "100%",
    height: "100%",
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.3)", // Shimmer light color
    opacity: 0.7,
  },
});

export default PizzaSkeletonLoader;
