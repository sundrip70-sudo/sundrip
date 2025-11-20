import { Tabs } from "expo-router";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              selectionColor={"#FF686B"}
              name="home-outline"
              size={size}
            />
          ),
          tabBarActiveTintColor: "#FF686B",
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              selectionColor={"#FF686B"}
              name="search-outline"
              size={size}
            />
          ),
          tabBarActiveTintColor: "#FF686B",
        }}
      />
      <Tabs.Screen
        name="message"
        options={{
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              selectionColor={"#FF686B"}
              name="chatbox-outline"
              size={size}
            />
          ),
          tabBarActiveTintColor: "#FF686B",
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              selectionColor={"#FF686B"}
              name="apps-outline"
              size={size}
            />
          ),
          tabBarActiveTintColor: "#FF686B",
        }}
      />
    </Tabs>
  );
}
