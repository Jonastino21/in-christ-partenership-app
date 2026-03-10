import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View, TouchableOpacity, Dimensions, Platform, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing } from '../constants';
import { useAuthStore } from '../store/authStore';
import Svg, { Path } from 'react-native-svg';

import { HomeVisitorScreen }  from '../screens/home/HomeVisitorScreen';
import { HomeMemberScreen }   from '../screens/home/HomeMemberScreen';
import { YmsNavigator }       from './YmsNavigator';
import { DonsNavigator }      from './DonsNavigator';
import { CommunauteScreen }   from '../screens/communaute/CommunauteScreen';
import { ProfilScreen }       from '../screens/ProfilScreen';
import { BibliothequeScreen } from '../screens/bibliotheque/BibliothequeScreen';
import { QuizScreen }         from '../screens/quiz/QuizScreen';

const Tab = createBottomTabNavigator<any>();
const { width } = Dimensions.get('window');

type MIName = keyof typeof MaterialIcons.glyphMap;

const TAB_BAR_HEIGHT = 64;
const CIRCLE_SIZE    = 52;
const CURVE_RADIUS   = 30;

// ── Tab bar SVG avec cutout centré sur l'onglet actif ──────────────────────────
const CurvedTabBar = ({ state, descriptors, navigation }: any) => {
  const tabCount   = state.routes.length;
  const tabWidth   = width / tabCount;
  const activeIdx  = state.index;
  const cutCenterX = tabWidth * activeIdx + tabWidth / 2;

  const r  = CURVE_RADIUS;
  const cx = cutCenterX;
  const y0 = 0;

  const svgPath = [
    `M 0 ${y0}`,
    `L ${cx - r * 1.8} ${y0}`,
    `Q ${cx - r} ${y0} ${cx - r} ${y0 + r * 0.6}`,
    `A ${r} ${r} 0 0 0 ${cx + r} ${y0 + r * 0.6}`,
    `Q ${cx + r} ${y0} ${cx + r * 1.8} ${y0}`,
    `L ${width} ${y0}`,
    `L ${width} ${TAB_BAR_HEIGHT + 34}`,
    `L 0 ${TAB_BAR_HEIGHT + 34}`,
    `Z`,
  ].join(' ');

  return (
    <View style={s.container} pointerEvents="box-none">
      <Svg
        width={width}
        height={TAB_BAR_HEIGHT + 34}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        <Path d={svgPath} fill={Colors.surface} />
        <Path
          d={[
            `M 0 ${y0}`,
            `L ${cx - r * 1.8} ${y0}`,
            `Q ${cx - r} ${y0} ${cx - r} ${y0 + r * 0.6}`,
            `A ${r} ${r} 0 0 0 ${cx + r} ${y0 + r * 0.6}`,
            `Q ${cx + r} ${y0} ${cx + r * 1.8} ${y0}`,
            `L ${width} ${y0}`,
          ].join(' ')}
          fill="none"
          stroke={Colors.border}
          strokeWidth={1}
        />
      </Svg>

      <View style={s.tabsRow} pointerEvents="box-none">
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const focused     = state.index === index;
          const label       = options.tabBarLabel ?? route.name;
          // Lecture directe de l'iconName passé via makeIcon
          const iconName    = (options.tabBarIcon as { iconName: MIName }).iconName;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={s.tabItem}
              activeOpacity={0.8}
            >
              {focused ? (
                <View style={s.activeCircle}>
                  <MaterialIcons name={iconName} size={24} color={Colors.white} />
                </View>
              ) : (
                <View style={s.inactiveIcon}>
                  <MaterialIcons name={iconName} size={22} color={Colors.textLight} />
                </View>
              )}
              <Text style={[s.label, focused && s.labelActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// Passe l'iconName comme objet simple lisible par CurvedTabBar
const makeIcon = (iconName: MIName) => ({ iconName });

export const MainNavigator: React.FC = () => {
  const { isLogged } = useAuthStore();

  return (
    <Tab.Navigator
      tabBar={(props) => <CurvedTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Home"
        component={isLogged ? HomeMemberScreen : HomeVisitorScreen}
        options={{ tabBarLabel: 'Accueil', tabBarIcon: makeIcon('home') as any }}
      />
      <Tab.Screen
        name="YMS"
        component={YmsNavigator}
        options={{ tabBarLabel: 'YMS', tabBarIcon: makeIcon('school') as any }}
      />
      <Tab.Screen
        name="Dons"
        component={DonsNavigator}
        options={{ tabBarLabel: 'Dons', tabBarIcon: makeIcon('volunteer-activism') as any }}
      />
      <Tab.Screen
        name="Communaute"
        component={CommunauteScreen}
        options={{ tabBarLabel: 'Commu...', tabBarIcon: makeIcon('people') as any }}
      />
      {/* <Tab.Screen
        name="Biblio"
        component={BibliothequeScreen}
        options={{ tabBarLabel: 'Biblio', tabBarIcon: makeIcon('menu-book') as any }}
      />
      <Tab.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ tabBarLabel: 'Quiz', tabBarIcon: makeIcon('quiz') as any }}
      /> */}
      <Tab.Screen
        name="Profil"
        component={ProfilScreen}
        options={{ tabBarLabel: 'Profil', tabBarIcon: makeIcon('person') as any }}
      />
    </Tab.Navigator>
  );
};

const s = StyleSheet.create({
  container: {
    position:     'absolute',
    bottom:       0,
    left:         0,
    right:        0,
    height:       TAB_BAR_HEIGHT + 34,
    shadowColor:  '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius:  12,
    elevation:     12,
  },
  tabsRow: {
    flexDirection:  'row',
    height:         TAB_BAR_HEIGHT + 34,
    alignItems:     'flex-end',
    paddingBottom:  Platform.OS === 'ios' ? 20 : 8,
  },
  tabItem: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'flex-end',
    paddingBottom:  4,
  },
  activeCircle: {
    width:           CIRCLE_SIZE,
    height:          CIRCLE_SIZE,
    borderRadius:    CIRCLE_SIZE / 2,
    backgroundColor: Colors.primary,
    alignItems:      'center',
    justifyContent:  'center',
    marginBottom:    28,
    shadowColor:     Colors.primary,
    shadowOffset:    { width: 0, height: 4 },
    shadowOpacity:   0.4,
    shadowRadius:    8,
    elevation:       8,
  },
  inactiveIcon: {
    width:          44,
    height:         44,
    alignItems:     'center',
    justifyContent: 'center',
    marginBottom:   4,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize:   FontSize.xs,
    color:      Colors.textLight,
    marginTop:  2,
  },
  labelActive: {
    color: Colors.primary,
  },
});