import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { UserProvider } from "./src/context/UserContext";
import { detectEmotionAndInit } from "./src/services/emotionService";
import { LogBox } from "react-native";

LogBox.ignoreLogs(["Setting a timer"]);

export default function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      await detectEmotionAndInit();
      setAppReady(true);
    };
    init();
  }, []);

  if (!appReady) return null;

  return (
    <UserProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </UserProvider>
  );
}
