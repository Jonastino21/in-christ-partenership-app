import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_DONS } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { formatMontant, formatDate } from '../../utils/format';
import type { Don } from '../../types';

const STATUT_CONFIG = {
  recu:       { emoji: '✅', color: Colors.success, bg: '#E8F8EE', label: 'Reçu' },
  en_attente: { emoji: '⏳', color: Colors.warning, bg: '#FDF3E3', label: 'En attente' },
  rejete:     { emoji: '❌', color: Colors.error,   bg: '#FDEDEC', label: 'Rejeté' },
};

const MODE_LABELS: Record<string, string> = {
  mobile_money:  '📱 Mobile Money',
  banque:        '🏦 Virement bancaire',
  western_union: '💸 Western Union',
  autre:         '💰 Autre',
};

// ── Don Card ──────────────────────────────────────────────
const DonCard = ({ don }: { don: Don }) => {
  const cfg = STATUT_CONFIG[don.statut];
  return (
    <View style={dc.card}>
      <View style={dc.top}>
        <View style={dc.montantRow}>
          <Text style={dc.montant}>{formatMontant(don.montant)}</Text>
          <View style={[dc.badge, { backgroundColor: cfg.bg }]}>
            <Text style={dc.badgeEmoji}>{cfg.emoji}</Text>
            <Text style={[dc.badgeText, { color: cfg.color }]}>{cfg.label}</Text>
          </View>
        </View>
        <Text style={dc.mode}>{MODE_LABELS[don.mode] ?? don.mode}</Text>
      </View>
      <View style={dc.divider} />
      <View style={dc.bottom}>
        <Text style={dc.date}>{formatDate(don.date)}</Text>
        {don.reference && (
          <Text style={dc.ref}>Réf : {don.reference}</Text>
        )}
      </View>
    </View>
  );
};

// ── Résumé stats ──────────────────────────────────────────
const StatsRow = ({ dons }: { dons: Don[] }) => {
  const totalRecu     = dons.filter(d => d.statut === 'recu').reduce((s, d) => s + d.montant, 0);
  const nbRecu        = dons.filter(d => d.statut === 'recu').length;
  const nbEnAttente   = dons.filter(d => d.statut === 'en_attente').length;

  return (
    <View style={sr.row}>
      <View style={[sr.card, { borderLeftColor: Colors.success }]}>
        <Text style={sr.val}>{formatMontant(totalRecu)}</Text>
        <Text style={sr.label}>Total reçu</Text>
      </View>
      <View style={[sr.card, { borderLeftColor: Colors.primary }]}>
        <Text style={sr.val}>{nbRecu}</Text>
        <Text style={sr.label}>Confirmés</Text>
      </View>
      <View style={[sr.card, { borderLeftColor: Colors.warning }]}>
        <Text style={sr.val}>{nbEnAttente}</Text>
        <Text style={sr.label}>En attente</Text>
      </View>
    </View>
  );
};

// ── Écran principal ───────────────────────────────────────
export const DonsScreen = () => {
  const navigation = useNavigation<any>();
  const { isLogged } = useAuthStore();

  if (!isLogged) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.notLoggedContainer}>
          <Text style={s.notLoggedEmoji}>💝</Text>
          <Text style={s.notLoggedTitle}>Partenariat Financier</Text>
          <Text style={s.notLoggedSub}>
            Connectez-vous pour accéder à vos dons et soutenir la mission de Family in Christ.
          </Text>
          <TouchableOpacity style={s.loginBtn} onPress={() => navigation.navigate('Auth')} activeOpacity={0.85}>
            <Text style={s.loginBtnText}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.circle1} /><View style={s.circle2} />
          <Text style={s.headerTitre}>💝 Mes Dons</Text>
          <Text style={s.headerSub}>Partenariat financier Family in Christ</Text>
        </View>

        {/* Stats */}
        <View style={s.section}>
          <StatsRow dons={MOCK_DONS} />
        </View>

        {/* Boutons actions */}
        <View style={s.actionsRow}>
          <TouchableOpacity
            style={s.btnPrimary}
            onPress={() => navigation.navigate('Soumission')}
            activeOpacity={0.85}
          >
            <Text style={s.btnPrimaryText}>➕  Soumettre un don</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={s.btnOutline}
            onPress={() => navigation.navigate('ConfigDon')}
            activeOpacity={0.85}
          >
            <Text style={s.btnOutlineText}>⚙️  Configurer</Text>
          </TouchableOpacity>
        </View>

        {/* Historique */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📋 Historique</Text>
          {MOCK_DONS.length === 0 ? (
            <View style={s.emptyState}>
              <Text style={s.emptyEmoji}>📭</Text>
              <Text style={s.emptyText}>Aucun don enregistré</Text>
            </View>
          ) : (
            MOCK_DONS.map(don => <DonCard key={don.id} don={don} />)
          )}
        </View>

        {/* Info mode paiement */}
        <View style={s.section}>
          <View style={s.infoCard}>
            <Text style={s.infoTitle}>💡 Modes de paiement acceptés</Text>
            {Object.entries(MODE_LABELS).map(([key, label]) => (
              <Text key={key} style={s.infoItem}>{label}</Text>
            ))}
          </View>
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const dc = StyleSheet.create({
  card:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.sm, overflow: 'hidden', ...Shadow.sm },
  top:        { padding: Spacing.md, gap: Spacing.xs },
  montantRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  montant:    { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  badge:      { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm },
  badgeEmoji: { fontSize: 12 },
  badgeText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  mode:       { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  divider:    { height: 1, backgroundColor: Colors.border },
  bottom:     { flexDirection: 'row', justifyContent: 'space-between', padding: Spacing.md },
  date:       { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  ref:        { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
});

const sr = StyleSheet.create({
  row:   { flexDirection: 'row', gap: Spacing.sm },
  card:  { flex: 1, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderLeftWidth: 4, padding: Spacing.md, gap: 2, ...Shadow.sm },
  val:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.md, color: Colors.textDark },
  label: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  notLoggedContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl, gap: Spacing.md },
  notLoggedEmoji:  { fontSize: 64 },
  notLoggedTitle:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  notLoggedSub:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, textAlign: 'center', lineHeight: 22 },
  loginBtn:        { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxxl, marginTop: Spacing.lg },
  loginBtnText:    { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },

  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxxl, overflow: 'hidden', gap: Spacing.xs },
  circle1:{ position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2:{ position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  headerTitre: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  headerSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },

  section:      { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },

  actionsRow:    { flexDirection: 'row', gap: Spacing.md, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  btnPrimary:    { flex: 2, backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  btnPrimaryText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnOutline:    { flex: 1, borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  btnOutlineText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },

  emptyState: { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md },
  emptyEmoji: { fontSize: 48 },
  emptyText:  { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },

  infoCard:  { backgroundColor: Colors.primary + '10', borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.primary + '25', padding: Spacing.md, gap: Spacing.xs },
  infoTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.primary, marginBottom: Spacing.xs },
  infoItem:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium },
});