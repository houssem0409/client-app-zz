#!/bin/bash

# List of unused dependencies
unused_dependencies=(
  "@types/node"
  "big-integer"
  "eslint-plugin-import"
  "expo-build-properties"
  "expo-dev-client"
  "expo-splash-screen"
  "expo-system-ui"
  "intl-pluralrules"
  "libphonenumber-js"
  "react-native-create-thumbnail"
  "react-native-logs"
  "react-native-rounded-checkbox"
  "react-native-safe-area-view"
  "react-native-view-shot"
)

# List of unused dev dependencies
unused_dev_dependencies=(
  "@testing-library/jest-dom"
  "@testing-library/jest-native"
  "@types/jest"
  "babel-core"
  "babel-jest"
  "sharp-cli"
  "ts-node"
  "typescript"
)

# Remove unused dependencies
if [ ${#unused_dependencies[@]} -gt 0 ]; then
  echo "Removing unused dependencies..."
  yarn remove "${unused_dependencies[@]}"
fi

# Remove unused dev dependencies
if [ ${#unused_dev_dependencies[@]} -gt 0 ]; then
  echo "Removing unused dev dependencies..."
  yarn remove "${unused_dev_dependencies[@]}" --dev
fi

echo "Unused libraries have been removed."
