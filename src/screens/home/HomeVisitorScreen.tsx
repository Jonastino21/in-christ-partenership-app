import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES } from '../../mock';
import { NotifBell, NotifPanel } from '../../components/ui';
import { useNotifStore } from '../../store/notifStore';
import type { RootStackParamList } from '../../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

// ── Header ────────────────────────────────────────────────
const Header = ({ onLoginPress, onRegisterPress }: {
  onLoginPress: () => void;
  onRegisterPress: () => void;
}) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const { nonLues } = useNotifStore();
  return (
  <View style={h.container}>
    <View style={h.circle1} />
    <View style={h.circle2} />
    <View style={h.topRow}>
      <View style={h.logoRow}>
        <View style={h.logoBadge}>
          <Text style={h.logoText}>ICP</Text>
        </View>
        <View>
          <Text style={h.appName}>In Christ Partnership</Text>
          <Text style={h.tagline}>Family in Christ · Madagascar</Text>
        </View>
      </View>
      <View style={h.actions}>
        <NotifBell count={nonLues} onPress={() => setShowNotifs(true)} />
      </View>
    </View>
    <View style={h.hero}>
      <Text style={h.heroTitle}>Bienvenue dans{'\n'}notre communauté 🙏</Text>
      <Text style={h.heroSub}>
        Rejoignez la famille Family in Christ — formation biblique,
        partenariat et communauté de foi.
      </Text>
    </View>

  <NotifPanel visible={showNotifs} onClose={() => setShowNotifs(false)} />
  </View>
  );
};

// ── ActuCard ──────────────────────────────────────────────
const ActuCard = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <View style={[ac.card, { backgroundColor: item.color }]}>
    <View style={ac.iconBox}>
      <Text style={ac.icon}>{item.emoji}</Text>
    </View>
    <View style={ac.content}>
      <Text style={ac.titre} numberOfLines={2}>{item.titre}</Text>
      <Text style={ac.contenu} numberOfLines={2}>{item.contenu}</Text>
      <Text style={[ac.date, { color: item.dateColor }]}>
        {new Date(item.date).toLocaleDateString('fr-FR', {
          day: 'numeric', month: 'long', year: 'numeric',
        })}
      </Text>
    </View>
  </View>
);

// ── Bannière inscription ──────────────────────────────────
const BannerInscription = ({ onPress }: { onPress: () => void }) => (
  <View style={bi.container}>
    <View style={bi.circle1} />
    <View style={bi.circle2} />
    <Text style={bi.emoji}>🎯</Text>
    <Text style={bi.title}>Rejoignez la famille !</Text>
    <Text style={bi.text}>
      Créez un compte pour accéder à la formation YMS, au partenariat
      financier et à la communauté Family in Christ.
    </Text>
    <TouchableOpacity style={bi.btn} onPress={onPress} activeOpacity={0.85}>
      <Text style={bi.btnText}>Créer mon compte gratuitement  →</Text>
    </TouchableOpacity>
  </View>
);

// ── Écran principal ───────────────────────────────────────
export const HomeVisitorScreen = () => {
  const navigation = useNavigation<NavProp>();
  const goToAuth = () => navigation.navigate('Auth');

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        <Header onLoginPress={goToAuth} onRegisterPress={goToAuth} />

        {/* Actualités */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📰 Actualités récentes</Text>
          {MOCK_ACTUALITES.map(item => (
            <ActuCard key={item.id} item={item} />
          ))}
        </View>

        {/* Bannière */}
        <View style={s.section}>
          <BannerInscription onPress={goToAuth} />
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const h = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    overflow: 'hidden',
  },
  circle1: { position: 'absolute', width: 260, height: 260, borderRadius: 130, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -80, right: -80 },
  circle2: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -40, left: -30 },
  topRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.xl },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoBadge: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(212,175,55,0.18)', borderWidth: 2, borderColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  logoText:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.sm, color: Colors.gold },
  appName:      { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  tagline:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.55)' },
  actions:   { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  loginBtn:     { backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', borderRadius: Radius.round, paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md },
  loginBtnText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.white },
  hero:      { marginBottom: Spacing.xl, gap: Spacing.sm },
  heroTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white, lineHeight: 32 },
  heroSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)', lineHeight: 20 },
  ctaRow:    { flexDirection: 'row', gap: Spacing.md },
  ctaPrimary: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)', borderRadius: Radius.md, paddingVertical: Spacing.sm + 2, alignItems: 'center' },
  ctaPrimaryText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },
  ctaGold:    { flex: 1, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.sm + 2, alignItems: 'center', shadowColor: Colors.gold, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4 },
  ctaGoldText:{ fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primaryDark },
});

const ac = StyleSheet.create({
  card:    { flexDirection: 'row', gap: Spacing.md, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  iconBox: { width: 44, height: 44, borderRadius: Radius.md, backgroundColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  icon:    { fontSize: 22 },
  content: { flex: 1, gap: Spacing.xxs },
  titre:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  contenu: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 18 },
  date:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, marginTop: Spacing.xxs },
});

const bi = StyleSheet.create({
  container: { backgroundColor: Colors.gold, borderRadius: Radius.xl, padding: Spacing.xl, overflow: 'hidden', gap: Spacing.sm, shadowColor: Colors.gold, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
  circle1: { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.12)', top: -60, right: -40 },
  circle2: { position: 'absolute', width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.08)', bottom: -20, left: 20 },
  emoji: { fontSize: 32 },
  title: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.primaryDark },
  text:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(26,37,51,0.75)', lineHeight: 20 },
  btn:   { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xs, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  btnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.bg },
  scroll:       { flex: 1 },
  content:      { backgroundColor: Colors.bg },
  section:      { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },
});