import Ionicons from "@expo/vector-icons/Ionicons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import React from "react";
import { StyleSheet, View } from "react-native";
import "../global.css";

const TabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const icons = {
    index: (focused: boolean, color: string) => (
      <Ionicons
        name={focused ? "home" : "home-outline"}
        size={26}
        color={color}
      />
    ),
    explore: (focused: boolean, color: string) => (
      <Ionicons
        name={focused ? "compass" : "compass-outline"}
        size={26}
        color={color}
      />
    ),
    create: (focused: boolean, color: string) => (
      <Ionicons
        name={focused ? "add-circle" : "add-circle-outline"}
        size={28}
        color={color}
      />
    ),
    profile: (focused: boolean, color: string) => (
      <Ionicons
        name={focused ? "person" : "person-outline"}
        size={26}
        color={color}
      />
    ),
  };

  return (
    <View className="absolute bottom-7 bg-[#0b0b0b] flex-row mx-5 py-4 px-3 rounded-full items-center justify-between shadow-lg shadow-white">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <PlatformPressable
            key={route.key}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            className="flex-1 justify-center items-center py-1"
            // style={{ flex: 1, paddingVertical: 6 }}
          >
            {icons[route.name](
              isFocused,
              isFocused ? "#FFFFFF" : "rgba(255,255,255,0.68)"
            )}
            {/* <Text
              className={`text-center mt-1 ${isFocused ? "font-bold text-[#FFFFFF]" : "font-normal text-[rgba(255,255,255,0.68)]"} text-sm`}
            >
              {label}
            </Text> */}
          </PlatformPressable>
        );
      })}
    </View>
  );
};

export default TabBar;

const styles = StyleSheet.create({});
