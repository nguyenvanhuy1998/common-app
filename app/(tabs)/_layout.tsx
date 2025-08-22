import { TabBarIcon, TABS_CONFIG } from "@/components/tabs";
import { COLORS, SIZES } from "@/constants";
import { Tabs } from "expo-router";
import React from "react";
import { Text } from "react-native";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray300,
        headerShown: false,
        tabBarStyle: {
          height: SIZES.tabBarHeight,
        },
      }}
    >
      {TABS_CONFIG.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => (
              <TabBarIcon SvgComponent={tab.Icon} color={color} />
            ),
            tabBarLabel: ({ color, focused }) => (
              <Text
                style={{
                  color: color,
                  fontWeight: focused ? "500" : "400",
                  fontSize: SIZES.font_small,
                  marginTop: SIZES.spacing_sm,
                }}
              >
                {tab.title}
              </Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
