import { Link as RouterLink } from "expo-router";
import { cssInterop, useUnstableNativeVariable } from "nativewind";
import React from "react";
import {
  FlatList as RNFlatList,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  Text as RNText,
  TextInput as RNTextInput,
  TouchableHighlight as RNTouchableHighlight,
  TouchableOpacity as RNTouchableOpacity,
  View as RNView,
} from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

cssInterop(RouterLink, { className: "style" });
cssInterop(Animated.View, { className: "style" });
cssInterop(Animated.ScrollView, {
  className: "style",
  contentClassName: "contentContainerStyle",
  contentContainerClassName: "contentContainerStyle",
});
cssInterop(Animated.Text, { className: "style" });

export const Link = RouterLink as typeof RouterLink & {
  Trigger: typeof RouterLink.Trigger;
  Menu: typeof RouterLink.Menu;
  MenuAction: typeof RouterLink.MenuAction;
  Preview: typeof RouterLink.Preview;
};

export const useCSSVariable =
  process.env.EXPO_OS !== "web"
    ? useUnstableNativeVariable
    : (variable: string) => `var(${variable})`;

export type ViewProps = React.ComponentProps<typeof RNView>;

export const View = RNView;
export const Text = RNText;
export const ScrollView = RNScrollView;
export const Pressable = RNPressable;
export const TouchableOpacity = RNTouchableOpacity;
export const TextInput = RNTextInput;
export const AnimatedView = Animated.View;
export const AnimatedScrollView = Animated.ScrollView;
export const AnimatedText = Animated.Text;
export const TouchableHighlight = RNTouchableHighlight;
export const FlatList = RNFlatList;
export const SafeAreaView = RNSafeAreaView;

export { Image, ImageProps } from "./image";
