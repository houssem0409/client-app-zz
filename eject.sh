#!/bin/bash
rm -rf node_modules yarn.lock
rm -rf android
rm -rf ios

rm -rf /tmp/metro-*
yarn cache clean
yarn install
yes Y | npx expo prebuild --clean
# yarn android
