import { ThemedText } from "@/components/common";
import { TabBarIcon, TABS_CONFIG } from "@/components/tabs";
import { COLORS, SIZES } from "@/constants";
import { Tabs } from "expo-router";
import React from "react";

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
              <ThemedText
                variant="tabLabel"
                fontWeight={focused ? "500" : "400"}
                color={color}
              >
                {tab.title}
              </ThemedText>
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
