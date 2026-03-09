import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DonsScreen }      from '../screens/dons/DonsScreen';
import { SoumissionScreen }from '../screens/dons/SoumissionScreen';
import { ConfigDonScreen } from '../screens/dons/ConfigDonScreen';

export type DonsStackParamList = {
  DonsListe:  undefined;
  Soumission: undefined;
  ConfigDon:  undefined;
};

const Stack = createNativeStackNavigator<DonsStackParamList>();

export const DonsNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="DonsListe"  component={DonsScreen} />
    <Stack.Screen name="Soumission" component={SoumissionScreen} />
    <Stack.Screen name="ConfigDon"  component={ConfigDonScreen} />
  </Stack.Navigator>
);