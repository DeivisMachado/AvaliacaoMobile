import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';
import Colors from '../constants/Colors';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false, 
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Gerenciamento',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="albums-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="empresa"
        options={{
          title: 'Empresa',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="business-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}