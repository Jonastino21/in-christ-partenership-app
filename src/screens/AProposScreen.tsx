import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../constants';

const VERSION = '1.0.0';

const MODULES_COUNT = 18;

const InfoRow = ({ label, valeur }: { label: string; valeur: string }) => (
  <View style={s.infoRow}>
    <Text style={s.infoLabel}>{label}</Text>
    <Text style={s.infoVal}>{valeur}</Text>
  </View>
);

export const AProposScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      <View style={s.header}>
        <View style={s.circle1} /><View style={s.circle2} />
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
        <View style={s.logoBig}>
          <Text style={s.logoText}>ICP</Text>
        </View>
        <Text style={s.appName}>In Christ Partnership</Text>
        <Text style={s.tagline}>Family in Christ · Madagascar</Text>
        <Text style={s.version}>Version {VERSION}</Text>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Mission */}
        <View style={s.section}>
          <View style={s.missionCard}>
            <Text style={s.missionEmoji}>🙏</Text>
            <Text style={s.missionText}>
              Family in Christ est une communauté chrétienne basée à Madagascar,
              dédiée à la formation spirituelle, au partenariat financier et à la
              croissance dans la foi à travers Jésus-Christ.
            </Text>
          </View>
        </View>

        {/* Infos app */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📱 Informations</Text>
          <View style={s.card}>
            <InfoRow label="Version"        valeur={VERSION} />
            <View style={s.divider} />
            <InfoRow label="Modules YMS"    valeur={`${MODULES_COUNT} modules`} />
            <View style={s.divider} />
            <InfoRow label="Plateforme"     valeur="Android / iOS" />
            <View style={s.divider} />
            <InfoRow label="Développé avec" valeur="React Native + Expo" />
          </View>
        </View>

        {/* Fonctionnalités */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>✨ Fonctionnalités</Text>
          <View style={s.card}>
            {[
              { emoji: '📚', label: 'Formation YMS — 18 modules en 3 sections' },
              { emoji: '💝', label: 'Partenariat financier et suivi des dons' },
              { emoji: '💬', label: 'Communauté, forum et actualités' },
              { emoji: '📖', label: 'Bibliothèque de ressources spirituelles' },
              { emoji: '🎯', label: 'Quiz bibliques interactifs' },
              { emoji: '🔔', label: 'Notifications en temps réel (bientôt)' },
            ].map((f, i, arr) => (
              <View key={i}>
                <View style={s.featureRow}>
                  <Text style={s.featureEmoji}>{f.emoji}</Text>
                  <Text style={s.featureLabel}>{f.label}</Text>
                </View>
                {i < arr.length - 1 && <View style={s.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Contact */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📞 Contact</Text>
          <View style={s.card}>
            <TouchableOpacity style={s.contactRow} onPress={() => Linking.openURL('mailto:contact@familyinchrist.mg')}>
              <Text style={s.contactEmoji}>📧</Text>
              <Text style={s.contactLink}>contact@familyinchrist.mg</Text>
            </TouchableOpacity>
            <View style={s.divider} />
            <TouchableOpacity style={s.contactRow} onPress={() => Linking.openURL('https://familyinchrist.mg')}>
              <Text style={s.contactEmoji}>🌐</Text>
              <Text style={s.contactLink}>familyinchrist.mg</Text>
            </TouchableOpacity>
            <View style={s.divider} />
            <View style={s.contactRow}>
              <Text style={s.contactEmoji}>📍</Text>
              <Text style={s.contactText}>Antananarivo, Madagascar</Text>
            </View>
          </View>
        </View>

        <View style={s.footer}>
          <Text style={s.footerText}>© 2025 Family in Christ · Madagascar</Text>
          <Text style={s.footerSub}>Fait avec ❤️ pour la gloire de Dieu</Text>
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm, paddingBottom: Spacing.xxxl, alignItems: 'center', gap: Spacing.sm, overflow: 'hidden' },
  circle1:{ position: 'absolute', width: 260, height: 260, borderRadius: 130, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -80, right: -80 },
  circle2:{ position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -40, left: -40 },
  backBtn:{ alignSelf: 'flex-start', paddingVertical: Spacing.xs },
  backText:{ fontFamily: FontFamily.medium, fontSize: FontSize.md, color: 'rgba(255,255,255,0.75)' },
  logoBig:{ width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(212,175,55,0.18)', borderWidth: 2, borderColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  logoText:{ fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.gold },
  appName: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  tagline: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  version: { backgroundColor: Colors.gold + '22', borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md, borderWidth: 1, borderColor: Colors.gold + '44' },

  scroll:  { flex: 1 },
  section: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },

  missionCard: { backgroundColor: Colors.primary + '10', borderRadius: Radius.xl, padding: Spacing.xl, gap: Spacing.md, alignItems: 'center', borderWidth: 1, borderColor: Colors.primary + '20' },
  missionEmoji:{ fontSize: 40 },
  missionText: { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, textAlign: 'center', lineHeight: 24 },

  card:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  divider: { height: 1, backgroundColor: Colors.border },

  infoRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md },
  infoLabel:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  infoVal:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },

  featureRow:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  featureEmoji:{ fontSize: 20, width: 28, textAlign: 'center' },
  featureLabel:{ flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },

  contactRow:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  contactEmoji:{ fontSize: 20, width: 28, textAlign: 'center' },
  contactLink: { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.primary },
  contactText: { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textDark },

  footer:    { alignItems: 'center', paddingTop: Spacing.xxl, gap: Spacing.xs },
  footerText:{ fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textLight },
  footerSub: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
});