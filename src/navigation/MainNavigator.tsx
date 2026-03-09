import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import { Colors, FontFamily, FontSize, Spacing } from '../constants';
import { useAuthStore } from '../store/authStore';

import { HomeVisitorScreen }  from '../screens/home/HomeVisitorScreen';
import { HomeMemberScreen }   from '../screens/home/HomeMemberScreen';
import { YmsNavigator }       from './YmsNavigator';
import { DonsNavigator }      from './DonsNavigator';
import { CommunauteScreen }   from '../screens/communaute/CommunauteScreen';
import { ProfilScreen }       from '../screens/ProfilScreen';
import { BibliothequeScreen } from '../screens/bibliotheque/BibliothequeScreen';
import { QuizScreen }         from '../screens/quiz/QuizScreen';

const Tab = createBottomTabNavigator<any>();

const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>
);

export const MainNavigator: React.FC = () => {
  const { isLogged } = useAuthStore();
  const HomeScreen = isLogged ? HomeMemberScreen : HomeVisitorScreen;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: s.tabBar,
        tabBarLabelStyle: s.tabLabel,
        tabBarActiveTintColor:   Colors.primary,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarItemStyle: s.tabItem,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Accueil', tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} /> }}
      />
      <Tab.Screen
        name="YMS"
        component={YmsNavigator}
        options={{ tabBarLabel: 'YMS', tabBarIcon: ({ focused }) => <TabIcon emoji="📚" focused={focused} /> }}
      />
      <Tab.Screen
        name="Dons"
        component={DonsNavigator}
        options={{ tabBarLabel: 'Dons', tabBarIcon: ({ focused }) => <TabIcon emoji="💝" focused={focused} /> }}
      />
      <Tab.Screen
        name="Communaute"
        component={CommunauteScreen}
        options={{ tabBarLabel: 'Communauté', tabBarIcon: ({ focused }) => <TabIcon emoji="💬" focused={focused} /> }}
      />
      <Tab.Screen
        name="Biblio"
        component={BibliothequeScreen}
        options={{ tabBarLabel: 'Biblio', tabBarIcon: ({ focused }) => <TabIcon emoji="📖" focused={focused} /> }}
      />
      <Tab.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ tabBarLabel: 'Quiz', tabBarIcon: ({ focused }) => <TabIcon emoji="🎯" focused={focused} /> }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfilScreen}
        options={{ tabBarLabel: 'Profil', tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
};

const s = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopColor:  Colors.border,
    borderTopWidth:  1,
    height:          72,
    paddingBottom:   12,
    paddingTop:      4,
    shadowColor:     '#000',
    shadowOffset:    { width: 0, height: -4 },
    shadowOpacity:   0.06,
    shadowRadius:    12,
    elevation:       12,
  },
  tabItem:  { paddingTop: Spacing.xs },
  tabLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, marginTop: 2 },
});