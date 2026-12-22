
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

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
          headerTitle: 'SmartLibrary',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'house',
                android: 'home',
                web: 'home',
              }}
              tintColor={color}
              size={24}
            />
          ),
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
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'books.vertical',
                android: 'library_books',
                web: 'book',
              }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="emprunts"
        options={{
          title: 'Emprunts',
          tabBarLabel: 'Emprunts',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'book.closed',
                android: 'menu_book',
                web: 'book',
              }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
