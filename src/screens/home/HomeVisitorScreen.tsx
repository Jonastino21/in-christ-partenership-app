import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES } from '../../mock';
import { NotifBell, NotifPanel } from '../../components/ui';
import { useNotifStore } from '../../store/notifStore';
import { formatDateCourte } from '../../utils/format';
import type { RootStackParamList } from '../../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

// ── Actualité Card ────────────────────────────────────────
const ActuCard = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <TouchableOpacity style={ac.card} activeOpacity={0.9}>
    <Image source={{ uri: item.image }} style={ac.image} resizeMode="cover" />
    <View style={ac.body}>
      <Text style={ac.date}>{formatDateCourte(item.date).toUpperCase()}</Text>
      <Text style={ac.titre} numberOfLines={2}>{item.titre}</Text>
      <Text style={ac.contenu} numberOfLines={2}>{item.contenu}</Text>
      <View style={ac.footer}>
        <Text style={ac.lire}>Lire la suite</Text>
        <MaterialIcons name="arrow-forward" size={14} color={Colors.primary} />
      </View>
    </View>
  </TouchableOpacity>
);

// ── Ligne fonctionnalité ──────────────────────────────────
const FeatureRow = ({ icon, titre, desc }: {
  icon: keyof typeof MaterialIcons.glyphMap;
  titre: string;
  desc: string;
}) => (
  <View style={fr.row}>
    <View style={fr.iconBox}>
      <MaterialIcons name={icon} size={22} color={Colors.primary} />
    </View>
    <View style={fr.content}>
      <Text style={fr.titre}>{titre}</Text>
      <Text style={fr.desc}>{desc}</Text>
    </View>
  </View>
);

// ── Écran principal ───────────────────────────────────────
export const HomeVisitorScreen = () => {
  const navigation = useNavigation<NavProp>();
  const [showNotifs, setShowNotifs] = useState(false);
  const { nonLues } = useNotifStore();
  const goToAuth = () => navigation.navigate('Auth');

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={s.header}>
        <View style={s.logoRow}>
          <View style={s.logoBadge}>
            <Text style={s.logoText}>ICP</Text>
          </View>
          <View>
            <Text style={s.appName}>Family in Christ</Text>
            <Text style={s.tagline}>Madagascar</Text>
          </View>
        </View>
        <View style={s.headerRight}>
          <NotifBell count={nonLues} onPress={() => setShowNotifs(true)} light={false} />
        </View>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero avec background */}
        <View style={s.hero}>
          <Text style={s.heroEyebrow}>BIENVENUE</Text>
          <Text style={s.heroTitle}>Grandissez{'\n'}dans la foi</Text>
          <Text style={s.heroSub}>
            Formation biblique, communauté et partenariat avec Family in Christ Madagascar.
          </Text>
          <TouchableOpacity style={s.heroCta} onPress={goToAuth} activeOpacity={0.85}>
            <Text style={s.heroCtaText}>Rejoindre la communauté</Text>
            <MaterialIcons name="arrow-forward" size={18} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={s.heroCtaGhost} onPress={goToAuth} activeOpacity={0.85}>
            <Text style={s.heroCtaGhostText}>J'ai déjà un compte</Text>
          </TouchableOpacity>
        </View>

        {/* Ce que nous offrons — liste simple */}
        <View style={s.block}>
          <Text style={s.blockEyebrow}>NOS SERVICES</Text>
          <Text style={s.blockTitle}>Tout ce dont vous avez besoin</Text>
          <View style={s.featureList}>
            <FeatureRow icon="school"          titre="Formation YMS"        desc="18 modules de croissance spirituelle" />
            <View style={s.sep} />
            <FeatureRow icon="volunteer-activism" titre="Partenariat financier" desc="Soutenez la mission Family in Christ" />
            <View style={s.sep} />
            <FeatureRow icon="people"          titre="Communauté"           desc="Forum, prières et témoignages" />
            <View style={s.sep} />
            <FeatureRow icon="menu-book"       titre="Bibliothèque"         desc="Ressources et documents spirituels" />
            <View style={s.sep} />
            <FeatureRow icon="quiz"            titre="Quiz bibliques"       desc="Testez vos connaissances" />
          </View>
        </View>

        {/* Actualités */}
        <View style={s.block}>
          <Text style={s.blockEyebrow}>ACTUALITÉS</Text>
          <Text style={s.blockTitle}>Dernières nouvelles</Text>
          {MOCK_ACTUALITES.map(item => (
            <ActuCard key={item.id} item={item} />
          ))}
        </View>

        {/* CTA */}
        <View style={[s.block, { paddingBottom: Spacing.xxl }]}>
          <View style={s.ctaCard}>
            <MaterialIcons name="church" size={32} color={Colors.gold} style={{ marginBottom: Spacing.sm }} />
            <Text style={s.ctaTitle}>Prêt à nous rejoindre ?</Text>
            <Text style={s.ctaSub}>Créez votre compte et accédez à toute la formation YMS gratuitement.</Text>
            <TouchableOpacity style={s.ctaBtn} onPress={goToAuth} activeOpacity={0.85}>
              <Text style={s.ctaBtnText}>Créer un compte gratuit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 98 }} />
      </ScrollView>

      <NotifPanel visible={showNotifs} onClose={() => setShowNotifs(false)} />
    </SafeAreaView>
  );
};

const ac = StyleSheet.create({
  card:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, marginBottom: Spacing.md, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  image:   { width: '100%', height: 180, backgroundColor: Colors.surfaceAlt },
  body:    { padding: Spacing.lg, gap: Spacing.xs },
  date:    { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 0.8 },
  titre:   { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, lineHeight: 24 },
  contenu: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, lineHeight: 20 },
  footer:  { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: Spacing.xs },
  lire:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
});

const fr = StyleSheet.create({
  row:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md },
  iconBox: { width: 44, height: 44, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content: { flex: 1 },
  titre:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  desc:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, marginTop: 1 },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.bg },
  logoRow:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoBadge:   { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoText:    { fontFamily: FontFamily.extraBold, fontSize: FontSize.sm, color: Colors.gold },
  appName:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  tagline:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  loginBtn:    { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.round, paddingVertical: 6, paddingHorizontal: Spacing.md },
  loginBtnText:{ fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },

  hero: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
    borderRadius: Radius.xxl,
    backgroundColor: Colors.primary,
    padding: Spacing.xl,
    gap: Spacing.md,
    overflow: 'hidden',
    ...Shadow.md,
  },
  heroEyebrow:  { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.gold, letterSpacing: 1.5 },
  heroTitle:    { fontFamily: FontFamily.extraBold, fontSize: 32, color: Colors.white, lineHeight: 40 },
  heroSub:      { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.7)', lineHeight: 24 },
  heroCta:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md },
  heroCtaText:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
  heroCtaGhost: { alignItems: 'center', paddingVertical: Spacing.sm },
  heroCtaGhostText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: 'rgba(255,255,255,0.6)' },

  block:       { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  blockEyebrow:{ fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 1.5, marginBottom: Spacing.xs },
  blockTitle:  { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.textDark, marginBottom: Spacing.lg },
  featureList: { backgroundColor: Colors.surface, borderRadius: Radius.xl, paddingHorizontal: Spacing.lg, borderWidth: 1, borderColor: Colors.border, ...Shadow.xs },
  sep:         { height: 1, backgroundColor: Colors.border },

  ctaCard:   { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, alignItems: 'center', gap: Spacing.sm, ...Shadow.md },
  ctaTitle:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white, textAlign: 'center' },
  ctaSub:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.65)', textAlign: 'center', lineHeight: 22 },
  ctaBtn:    { backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxl, marginTop: Spacing.xs },
  ctaBtnText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});