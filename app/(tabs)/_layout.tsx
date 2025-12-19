import TabBar from "@/components/TabBar";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import React from "react";
import { TouchableOpacity } from "react-native";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerTransparent: true,
        headerTintColor: "white",
        headerTitleAlign: "center",
        headerLeft: ()=>(
          <TouchableOpacity>
            <Ionicons name="arrow-back" size={24} color="white" style={{marginLeft: 15}} />
          </TouchableOpacity>
        ),
        headerRight: ()=>(
          <TouchableOpacity>
            <Ionicons name="save" size={24} color="white" style={{marginRight: 15}} />
          </TouchableOpacity>
        )
      }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="explore" options={{ title: "Explore" }} />
      <Tabs.Screen name="create" options={{ title: "Create" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
};

export default TabLayout;
