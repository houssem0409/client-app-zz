Documentation for Starting the app Client:

1/ SETUP 

****************************************************************

![maxapps Image](https://www.maxapps-maximo.com/maxapps-logo.svg)

# <mark><u>Steps To Eject ©™</u></mark>

## Download MarkText Or use stackEdit

[Mark Text Download](https://github.com/marktext/marktext#download-and-installation)

[Stack Edit Link Online](https://stackedit.io/)

<mark><u>Open this file using MarkText !</u></mark>

## Environment setup

### Versions Verification

Dev tools versions (by the time of writing this document Sep. 22 2022)

| Node |expo-cli |npm|yarn|

|`node -v` |`expo --version` |`npm -v`|`yarn -v`

| v16.16.0 |6.0.8 |8.3.0|1.22.11

### Expo installation

Official installation docs for installing expo CLI could be found [here](https://docs.expo.dev/get-started/installation).

```bash
npm i -g expo-cli@latest



npx expo whoami



npx expo login
```

### JAVA JDK

Install JDK 17 [here](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)

1- Search for the java path in C:/Program Files/Java/jkd-17....

2 - Copy the exact path of Java JDK "C:/Program Files/Java/jkd-17...."

3 - Search for Edit the system environnment in windows

4 - Open Environnment Variables

5 - Add new variable in system variables with "variable name": JAVA_HOME

6 - Paste the java jdk path in "variable value" field

### ANDROID SDK

1- Search for the android sdk path in C:\Users\name\AppData\Local\Android\Sdk

2 - Copy the exact path of android sdk "C:\Users\name\AppData\Local\Android\Sdk"

3 - Search for Edit the system environnment in windows

4 - Open Environnment Variables

5 - Add new variable in system variables with "variable name": ANDROID_HOME

6 - Paste the java jdk path in "variable value" field

## <u>Flipper Debugging</u>

Just downlaod latest version flipper [here](https://fbflipper.com/) , and finish the steps .

### Watchman

Download watchman [here](https://github.com/facebook/watchman/releases/tag/v2022.09.12.00)

Extract the downloaded ZIP

Move the extracted "wtachman" folder to home directory "C:

Add the wtachman path to System Envirronnment path :

1- Search for the wtachman\* \*path in C:

2 - Copy the exact path of watchman/bin

3 - Search for Edit the system environnment in windows

4 - Open Environnment Variables

5 - Selected Path

6 - Click on "edit"

7 - Add new

8- Paste the watchman path (C:\watchman\bin)

### OpenSSL

Download openSSL latest version [here](https://slproweb.com/products/Win32OpenSSL.html)

Add the opennSSL path to System Envirronnment path

1- Search for the openSSL path in C:/ProgramFiles

2 - Copy the exact path of C:/ProgramFiles/openSSL/bin

3 - Search for Edit the system environnment in windows

4 - Open Environnment Variables

5 - Selected Path

6 - Click on "edit"

7 - Add new

8- Paste the openSSL path (C:\Program Files\OpenSSL-Win64\bin)

<mark>IMPORTANT ! </mark>

You need to restart your pc after installation !

********************************************************************************************

2/ RUN

*******************************************************************************************

### Run android

```bash
1- yarn
2- npx expo run:android
```

### Build APK

```bash
cd android && ./gradlew app:assembleRelease
```

### find APK

android/app/build/outputs/apk/release

## ✐ Good Job 💯🧑‍💻

## Remarque : check if the google map key exist in android/app/src/main/AndroidManifest.xml ! if not exist add this code

 <meta-data
           android:name="com.google.android.geo.API_KEY"
           android:value="AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4"/>