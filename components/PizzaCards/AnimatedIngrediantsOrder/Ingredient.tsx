import React, { memo, useEffect, useState } from "react";
import { Image } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { mix, polar2Canvas } from "react-native-redash";
import {
  INGREDIENT_SCALE,
  MIN_RADIUS,
  MAX_RADIUS,
  PIZZA_SIZE,
  PIZZA_SIZE_HEIGHT,
} from "../../../config/animation";

interface IngredientProps {
  asset: ReturnType<typeof require>;
  progress: Animated.SharedValue<number>;
  index: number;
  total: number;
  zIndex: number;
}

const Ingredient = ({
  asset,
  progress,
  index,
  total,
  zIndex,
}: IngredientProps) => {

  const [imgDimension, setImgDimension] = useState<any>({
    width: 160,
    height: 150,
  });

  const width = imgDimension.width * INGREDIENT_SCALE;
  const height = imgDimension.height * INGREDIENT_SCALE;

  const radius = mix(Math.round(Math.random()), MIN_RADIUS, MAX_RADIUS);

  const theta = (index * 2 * Math.PI) / total;
  const { x, y } = polar2Canvas(
    { radius, theta },
    { x: PIZZA_SIZE / 1.6, y: PIZZA_SIZE_HEIGHT / 6.25 }
  );

  const getDimensiony = () =>
    Image.getSize(
      asset,
      (width, height) => {
        setImgDimension({ width: width, height: height });
        return width;
      },
      (error) => {
        console.error("Error getting image dimensions:", error);
      }
    );

  const side1 = Math.round(Math.random()) === 0 ? -1.5 : 1.5;
  const side2 = Math.round(Math.random()) === 0 ? -1.5 : 1.5;
  const style = useAnimatedStyle(() => ({
    opacity: mix(progress.value * 2, 0, 1),
    transform: [
      { translateX: x },
      { translateY: y },
      { translateX: mix(progress.value, (side1 * PIZZA_SIZE) / 2, 0) },
      { translateY: mix(progress.value, (side2 * PIZZA_SIZE) / 2, 0) },
      { scale: mix(progress.value, 12, 1.4) },
    ],
  }));

  useEffect(() => {
    getDimensiony();
  }, []);
  return (
    <Animated.Image
      source={{ uri: asset }}
      style={[
        {
          zIndex,
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
        },
        style,
      ]}
    />
  );
};

export default memo(Ingredient);
