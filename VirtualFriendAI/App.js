import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { UserProvider } from "./src/context/UserContext";
import { LogBox } from "react-native";
import { useEffect, useContext } from "react";
import { UserContext, UserProvider } from "./src/context/UserContext";
import { detectEmotionAndInit } from "./src/services/emotionService";

LogBox.ignoreLogs(["Setting a timer"]);

function AppRoot() {
  const { user } = useContext(UserContext);
  useEffect(() => {
    if (user) {
      detectEmotionAndInit(user.uid);
    }
  }, [user]);
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppRoot />
    </UserProvider>
  );
}
