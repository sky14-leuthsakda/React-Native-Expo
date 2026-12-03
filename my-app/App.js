import React, { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Lexend_400Regular,
  Lexend_600SemiBold,
  Lexend_700Bold,
} from "@expo-google-fonts/lexend";
import {
  NotoSansLao_400Regular,
  NotoSansLao_500Medium,
  NotoSansLao_700Bold,
} from "@expo-google-fonts/noto-sans-lao";
import { GalleryScreen } from "./src/screens/GalleryScreen";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    Lexend_400Regular,
    Lexend_600SemiBold,
    Lexend_700Bold,
    NotoSansLao_400Regular,
    NotoSansLao_500Medium,
    NotoSansLao_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return <GalleryScreen />;
}
