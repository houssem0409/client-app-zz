import { useEffect, useState } from "react";
import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const PIZZA_SIZE = width / 2;
export const PIZZA_SIZE_HEIGHT = height;

export const BREAD_PADDING = PIZZA_SIZE * 0.03;
export const INGREDIENT_SCALE = getRandomNumber(0.16, 0.18);

export const MIN_RADIUS = (PIZZA_SIZE / 2) * 0.3;
export const MAX_RADIUS = (PIZZA_SIZE / 2) * 0.6;
function getRandomNumber(min, max) {
  // Generate a random number between 0 and 1
  const random = Math.random();

  // Scale the random number to the desired interval
  const scaled = random * (max - min + 1);

  // Shift the scaled number to the desired starting point
  const result = Math.floor(scaled) + min;

  return result;
}


