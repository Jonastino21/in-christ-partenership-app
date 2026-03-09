import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

import { SplashScreen }    from '../screens/SplashScreen';
import { AProposScreen }   from '../screens/AProposScreen';
import { AuthNavigator }   from './AuthNavigator';
import { MainNavigator }   from './MainNavigator';
import { useAuthStore }    from '../store/authStore';
import { Storage }         from '../utils/storage';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isLogged, login } = useAuthStore();
  const [checking, setChecking] = useState(true);

  // Restaure la session au démarrage
  useEffect(() => {
    const restore = async () => {
      try {
        const [token, user] = await Promise.all([
          Storage.getToken(),
          Storage.getUser(),
        ]);
        if (token && user) await login(user, token);
      } catch (_) {
        // Pas de session
      } finally {
        setChecking(false);
      }
    };
    restore();
  }, []);

  if (checking) return null; // Le splash natif tient pendant ce temps

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main"   component={MainNavigator} />
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="APropos"
          component={AProposScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};