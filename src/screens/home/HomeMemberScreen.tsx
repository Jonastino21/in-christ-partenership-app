import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES, MOCK_MODULES, MOCK_DONS } from '../../mock';
import { NotifBell, NotifPanel } from '../../components/ui';
import { useNotifStore } from '../../store/notifStore';
import { useAuthStore } from '../../store/authStore';
import { formatMontant, formatDateCourte } from '../../utils/format';

// ── Header membre ─────────────────────────────────────────
const HeaderMembre = ({ prenom, statut }: { prenom: string; statut: string }) => {
  const isActif = statut === 'actif';
  const [showNotifs, setShowNotifs] = useState(false);
  const { nonLues } = useNotifStore();

  return (
    <View style={h.container}>
      <View style={h.circle1} /><View style={h.circle2} />
      <View style={h.topRow}>
        <View>
          <Text style={h.greeting}>Bonjour 👋</Text>
          <Text style={h.prenom}>{prenom}</Text>
        </View>
        <View style={h.topRight}>
          <NotifBell count={nonLues} onPress={() => setShowNotifs(true)} />
          <View style={[h.statutBadge, isActif ? h.statutActif : h.statutAttente]}>
            <Text style={h.statutText}>{isActif ? '✅ Actif' : '⏳ En attente'}</Text>
          </View>
        </View>
      </View>
      {!isActif && (
        <View style={h.attenteBanner}>
          <Text style={h.attenteText}>
            🕐 Votre compte est en cours de validation. Un responsable vous contactera bientôt.
          </Text>
        </View>
      )}
      <NotifPanel visible={showNotifs} onClose={() => setShowNotifs(false)} />
    </View>
  );
};

// ── Carte stat ────────────────────────────────────────────
const StatCard = ({ emoji, valeur, label, color }: {
  emoji: string; valeur: string; label: string; color: string;
}) => (
  <View style={[sc.card, { borderLeftColor: color }]}>
    <Text style={sc.emoji}>{emoji}</Text>
    <Text style={sc.valeur}>{valeur}</Text>
    <Text style={sc.label}>{label}</Text>
  </View>
);

// ── Actu card (compacte) ──────────────────────────────────
const ActuCardCompact = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <View style={[ac.card, { backgroundColor: item.color }]}>
    <Text style={ac.icon}>{item.emoji}</Text>
    <View style={ac.content}>
      <Text style={ac.titre} numberOfLines={1}>{item.titre}</Text>
      <Text style={[ac.date, { color: item.dateColor }]}>
        {formatDateCourte(item.date)}
      </Text>
    </View>
  </View>
);

// ── Don récent ────────────────────────────────────────────
const DonItem = ({ item }: { item: typeof MOCK_DONS[0] }) => {
  const colors: Record<string, { bg: string; text: string; label: string }> = {
    recu:       { bg: '#E8F8EE', text: Colors.success, label: '✅ Reçu' },
    en_attente: { bg: '#FDF3E3', text: Colors.warning, label: '⏳ En attente' },
    rejete:     { bg: '#FDEDEC', text: Colors.error,   label: '❌ Rejeté' },
  };
  const c = colors[item.statut] ?? colors.en_attente;

  return (
    <View style={di.row}>
      <View style={di.iconBox}>
        <Text style={di.icon}>💝</Text>
      </View>
      <View style={di.content}>
        <Text style={di.montant}>{formatMontant(item.montant)}</Text>
        <Text style={di.date}>{formatDateCourte(item.date)}</Text>
      </View>
      <View style={[di.badge, { backgroundColor: c.bg }]}>
        <Text style={[di.badgeText, { color: c.text }]}>{c.label}</Text>
      </View>
    </View>
  );
};

// ── Écran principal ───────────────────────────────────────
export const HomeMemberScreen = () => {
  const { user } = useAuthStore();
  const navigation = useNavigation<any>();

  if (!user) return null;

  const modulesTermines = MOCK_MODULES.filter(m => m.statut === 'termine').length;
  const progression     = Math.round((modulesTermines / MOCK_MODULES.length) * 100);
  const totalDons       = MOCK_DONS.filter(d => d.statut === 'recu').reduce((s, d) => s + d.montant, 0);
  const derniersDons    = MOCK_DONS.slice(0, 2);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        <HeaderMembre prenom={user.prenom} statut={user.statut} />

        {/* Stats rapides */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📊 Votre progression</Text>
          <View style={s.statsRow}>
            <StatCard emoji="📚" valeur={`${modulesTermines}/${MOCK_MODULES.length}`} label="Modules YMS" color={Colors.primary} />
            <StatCard emoji="💝" valeur={formatMontant(totalDons)} label="Dons reçus" color={Colors.gold} />
            <StatCard emoji="🎯" valeur={`${progression}%`} label="Complété" color={Colors.success} />
          </View>
        </View>

        {/* Barre de progression YMS */}
        {user.ymsInscrit && (
          <View style={s.section}>
            <View style={prog.header}>
              <Text style={s.sectionTitle}>📚 Formation YMS</Text>
              <TouchableOpacity onPress={() => navigation.navigate('YMS')}>
                <Text style={prog.voirTout}>Continuer →</Text>
              </TouchableOpacity>
            </View>
            <View style={prog.track}>
              <View style={[prog.fill, { width: `${progression}%` as any }]} />
            </View>
            <Text style={prog.label}>{modulesTermines} modules terminés sur {MOCK_MODULES.length}</Text>
          </View>
        )}

        {/* Actualités */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📰 Actualités</Text>
          {MOCK_ACTUALITES.map(item => (
            <ActuCardCompact key={item.id} item={item} />
          ))}
        </View>

        {/* Dons récents */}
        <View style={s.section}>
          <View style={prog.header}>
            <Text style={s.sectionTitle}>💝 Dons récents</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Dons')}>
              <Text style={prog.voirTout}>Voir tout →</Text>
            </TouchableOpacity>
          </View>
          <View style={di.container}>
            {derniersDons.map(item => (
              <DonItem key={item.id} item={item} />
            ))}
          </View>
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
  circle1:    { position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2:    { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  topRow:     { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  topRight:   { flexDirection: 'row', alignItems: 'center', gap: 4 },
  greeting:   { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.65)' },
  prenom:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxxl, color: Colors.white, marginTop: 2 },
  statutBadge:   { borderRadius: Radius.round, paddingVertical: Spacing.xs, paddingHorizontal: Spacing.md, marginTop: 4 },
  statutActif:   { backgroundColor: 'rgba(39,174,96,0.2)', borderWidth: 1, borderColor: 'rgba(39,174,96,0.4)' },
  statutAttente: { backgroundColor: 'rgba(243,156,18,0.2)', borderWidth: 1, borderColor: 'rgba(243,156,18,0.4)' },
  statutText:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.white },
  attenteBanner: { marginTop: Spacing.lg, backgroundColor: 'rgba(243,156,18,0.15)', borderRadius: Radius.md, borderWidth: 1, borderColor: 'rgba(243,156,18,0.3)', padding: Spacing.md },
  attenteText:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.white, lineHeight: 18 },
});

const sc = StyleSheet.create({
  card:   { flex: 1, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderLeftWidth: 4, padding: Spacing.md, gap: Spacing.xxs, ...Shadow.sm },
  emoji:  { fontSize: 22 },
  valeur: { fontFamily: FontFamily.extraBold, fontSize: FontSize.lg, color: Colors.textDark },
  label:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
});

const ac = StyleSheet.create({
  card:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  icon:    { fontSize: 22 },
  content: { flex: 1 },
  titre:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  date:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, marginTop: 2 },
});

const di = StyleSheet.create({
  container: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  row:       { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  iconBox:   { width: 40, height: 40, borderRadius: Radius.md, backgroundColor: '#FDF0F5', alignItems: 'center', justifyContent: 'center' },
  icon:      { fontSize: 20 },
  content:   { flex: 1 },
  montant:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  date:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  badge:     { borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm },
  badgeText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
});

const prog = StyleSheet.create({
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.sm },
  voirTout: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
  track:    { height: 8, backgroundColor: Colors.border, borderRadius: Radius.round, overflow: 'hidden', marginBottom: Spacing.xs },
  fill:     { height: '100%', backgroundColor: Colors.primary, borderRadius: Radius.round },
  label:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
});

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.bg },
  scroll:       { flex: 1 },
  section:      { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },
  statsRow:     { flexDirection: 'row', gap: Spacing.sm },
});