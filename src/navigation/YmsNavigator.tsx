import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { YmsDashboard }  from '../screens/yms/YmsDashboard';
import { CoursScreen }   from '../screens/yms/CoursScreen';
import { ExamenScreen }  from '../screens/yms/ExamenScreen';
import { ResultatScreen }from '../screens/yms/ResultatScreen';

export type YmsStackParamList = {
  YMSDashboard: undefined;
  YMSCours:     { moduleId: number };
  YMSExamen:    { moduleId: number; estRepechage?: boolean };
  YMSResultat:  { moduleId: number; note: number; estRepechage: boolean };
};

const Stack = createNativeStackNavigator<YmsStackParamList>();

export const YmsNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="YMSDashboard" component={YmsDashboard} />
    <Stack.Screen name="YMSCours"     component={CoursScreen} />
    <Stack.Screen name="YMSExamen"    component={ExamenScreen} />
    <Stack.Screen name="YMSResultat"  component={ResultatScreen} />
  </Stack.Navigator>
);