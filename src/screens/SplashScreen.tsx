import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Animated, Dimensions, StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, FontFamily, FontSize, Spacing } from '../constants';
import type { RootStackParamList } from '../types';
import { useAuthStore } from '../store/authStore';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const { isLogged } = useAuthStore();

  const logoFade   = useRef(new Animated.Value(0)).current;
  const logoScale  = useRef(new Animated.Value(0.75)).current;
  const textFade   = useRef(new Animated.Value(0)).current;
  const textSlide  = useRef(new Animated.Value(24)).current;
  const barWidth   = useRef(new Animated.Value(0)).current;
  const bottomFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    StatusBar.setBarStyle('light-content');

    Animated.sequence([
      // Logo apparaît avec spring
      Animated.parallel([
        Animated.timing(logoFade, {
          toValue: 1, duration: 500, useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1, friction: 5, tension: 50, useNativeDriver: true,
        }),
      ]),
      // Pause légère
      Animated.delay(150),
      // Texte glisse vers le haut
      Animated.parallel([
        Animated.timing(textFade,  { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(textSlide, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
      // Bas de page
      Animated.timing(bottomFade, { toValue: 1, duration: 300, useNativeDriver: true }),
      // Barre de progression
      Animated.timing(barWidth, {
        toValue: width * 0.55, duration: 1600, useNativeDriver: false,
      }),
    ]).start();

    // Navigue après que la barre soit finie
    const timer = setTimeout(() => {
      navigation.replace('Main');
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      {/* Cercles décoratifs */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      <View style={styles.circle3} />

      {/* Zone centrale */}
      <View style={styles.center}>

        {/* Logo rond ICP */}
        <Animated.View style={{
          opacity: logoFade,
          transform: [{ scale: logoScale }],
        }}>
          <View style={styles.logoOuter}>
            <View style={styles.logoInner}>
              <Text style={styles.logoText}>ICP</Text>
            </View>
          </View>
        </Animated.View>

        {/* Titre et sous-titres */}
        <Animated.View style={{
          opacity:   textFade,
          transform: [{ translateY: textSlide }],
          alignItems: 'center',
          marginTop:  Spacing.xxl,
          gap: Spacing.xs,
        }}>
          <Text style={styles.appName}>In Christ Partnership</Text>
          <Text style={styles.subtitle}>Family in Christ · Madagascar</Text>
          <Text style={styles.tagline}>Ensemble dans la foi</Text>
        </Animated.View>
      </View>

      {/* Bas : barre de chargement */}
      <Animated.View style={[styles.bottom, { opacity: bottomFade }]}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: barWidth }]} />
        </View>
        <Text style={styles.loadingText}>Chargement...</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
  },

  // Décorations de fond
  circle1: {
    position: 'absolute',
    width: 320, height: 320, borderRadius: 160,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.10)',
    top: -90, right: -90,
  },
  circle2: {
    position: 'absolute',
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(212,175,55,0.05)',
    bottom: 100, left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 120, height: 120, borderRadius: 60,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
    top: 200, left: -30,
  },

  // Zone centrale
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Logo
  logoOuter: {
    width: 104, height: 104, borderRadius: 52,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center', justifyContent: 'center',
    // Halo doré
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  logoInner: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.primary,
    borderWidth: 2.5, borderColor: Colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  logoText: {
    fontFamily: FontFamily.extraBold,
    fontSize:   FontSize.xxl,
    color:      Colors.gold,
    letterSpacing: 1,
  },

  // Textes
  appName: {
    fontFamily:    FontFamily.extraBold,
    fontSize:      FontSize.xxl,
    color:         Colors.white,
    textAlign:     'center',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontFamily: FontFamily.medium,
    fontSize:   FontSize.lg,
    color:      Colors.gold,
    textAlign:  'center',
  },
  tagline: {
    fontFamily: FontFamily.regular,
    fontSize:   FontSize.md,
    color:      'rgba(255,255,255,0.40)',
    fontStyle:  'italic',
    marginTop:  Spacing.xs,
  },

  // Barre de progression
  bottom: {
    paddingBottom: 52,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  progressTrack: {
    width: width * 0.55,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: 99,
  },
  loadingText: {
    fontFamily: FontFamily.regular,
    fontSize:   FontSize.sm,
    color:      'rgba(255,255,255,0.35)',
  },
});