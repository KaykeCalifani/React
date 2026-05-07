import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          height: 64,
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#000000',
        tabBarActiveBackgroundColor: '#000000',
        tabBarInactiveBackgroundColor: '#FFFFFF',
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="primeiro"
        options={{
          title: 'Primeiro Ano',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20, fontWeight: 'bold' }}>1</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="segundo"
        options={{
          title: 'Segundo Ano',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20, fontWeight: 'bold' }}>2</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="terceiro"
        options={{
          title: 'Terceiro Ano',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20, fontWeight: 'bold' }}>3</Text>
          ),
        }}
      />
    </Tabs>
  );
}
