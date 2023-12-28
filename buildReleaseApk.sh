#!/bin/bash

echo "Removing node_modules and yarn.lock ======= IN PROGRESS"
rm -rf node_modules yarn.lock
echo "Removing node_modules and yarn.lock ======= DONE"

echo "Removing android folder ======= IN PROGRESS"
rm -rf android
echo "Removing android folder ======= DONE"

echo "Cleaning metro cache ======= IN PROGRESS"
rm -rf /tmp/metro-*
echo "Cleaning metro cache ======= DONE"

echo "Cleaning yarn cache ======= IN PROGRESS"
yarn cache clean
echo "Cleaning yarn cache ======= DONE"

echo "Installing dependencies ======= IN PROGRESS"
yarn install
yarn add --dev sharp-cli
echo "Installing dependencies ======= DONE"

yarn add chalk
echo "Ejecting ======= IN PROGRESS"
yes Y | npx expo prebuild --clean
echo "Ejecting ======= DONE"

# sed -i "/android {/a\configurations {\nall*.exclude module: '\''conceal'\''\nall*.exclude module: '\''bcprov-jdk15on'\''\n}" ./android/app/build.gradle

echo "Cleaning gradle ======= IN PROGRESS"
cd android
./gradlew clean
echo "Cleaning gradle ======= DONE"

echo "Generating release APK ======= IN PROGRESS"
./gradlew assembleRelease
echo "Generating release APK ======= DONE"
