
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#234E70',
        },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#234E70',
        tabBarInactiveTintColor: '#888888',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarLabel: 'Accueil',
          headerTitle: 'SmartLibrary',
        }}
      />

      <Tabs.Screen
        name="gestion"
        options={{
          title: 'Gestion des livres',
          tabBarLabel: 'Gestion',
        }}
      />

      <Tabs.Screen
        name="catalogue"
        options={{
          title: 'Catalogue',
          tabBarLabel: 'Catalogue',
        }}
      />

      <Tabs.Screen
        name="emprunts"
        options={{
          title: 'Emprunts',
          tabBarLabel: 'Emprunts',
        }}
      />
    </Tabs>
  );
}
