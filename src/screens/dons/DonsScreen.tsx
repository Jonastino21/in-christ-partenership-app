import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, TAB_BAR_OFFSET, Radius, Shadow } from '../../constants';
import { MOCK_DONS } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { formatMontant, formatDate } from '../../utils/format';
import type { Don } from '../../types';

const STATUT_CFG: Record<string, {
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string; bg: string; label: string;
}> = {
  recu:       { icon: 'check-circle', color: Colors.success, bg: Colors.successLight, label: 'Reçu' },
  en_attente: { icon: 'schedule',     color: Colors.warning, bg: Colors.warningLight, label: 'En attente' },
  rejete:     { icon: 'cancel',       color: Colors.error,   bg: Colors.errorLight,   label: 'Rejeté' },
};

const MODES_PAIEMENT = [
  {
    key: 'mobile_money',
    icon: 'smartphone' as keyof typeof MaterialIcons.glyphMap,
    label: 'Mobile Money',
    comptes: [
      { reseau: 'MVola',        numero: '034 00 000 00', nom: 'Family in Christ' },
      { reseau: 'Orange Money', numero: '032 00 000 00', nom: 'Family in Christ' },
      { reseau: 'Airtel Money', numero: '033 00 000 00', nom: 'Family in Christ' },
    ],
  },
  {
    key: 'banque',
    icon: 'account-balance' as keyof typeof MaterialIcons.glyphMap,
    label: 'Virement bancaire',
    comptes: [
      { reseau: 'BOA',  numero: '00001-00000-00000000000-00', nom: 'Family in Christ Association' },
      { reseau: 'BFV',  numero: '00002-00000-00000000000-00', nom: 'Family in Christ Association' },
    ],
  },
  {
    key: 'western_union',
    icon: 'send' as keyof typeof MaterialIcons.glyphMap,
    label: 'Western Union',
    comptes: [
      { reseau: 'Bénéficiaire', numero: 'Jean RASOA',         nom: 'Antananarivo, Madagascar' },
      { reseau: 'Contact',      numero: '+261 34 00 000 00',  nom: 'Pour confirmation après envoi' },
    ],
  },
];

// ── Accordéon mode de paiement ────────────────────────────
const ModeAccordeon = ({ mode, isLast, isOpen, onToggle }: {
  mode: typeof MODES_PAIEMENT[0]; isLast: boolean;
  isOpen: boolean; onToggle: () => void;
}) => {
  return (
    <>
      <TouchableOpacity style={ma.header} onPress={onToggle} activeOpacity={0.8}>
        <View style={ma.iconBox}>
          <MaterialIcons name={mode.icon} size={18} color={Colors.primary} />
        </View>
        <Text style={ma.label}>{mode.label}</Text>
        <MaterialIcons name={isOpen ? 'expand-less' : 'expand-more'} size={22} color={Colors.textLight} />
      </TouchableOpacity>
      {isOpen && (
        <View style={ma.body}>
          {mode.comptes.map((c, i) => (
            <View key={i} style={[ma.compteRow, i < mode.comptes.length - 1 && ma.compteRowBorder]}>
              <View style={ma.compteDot} />
              <View style={ma.compteContent}>
                <Text style={ma.compteReseau}>{c.reseau}</Text>
                <Text style={ma.compteNumero} selectable>{c.numero}</Text>
                <Text style={ma.compteNom}>{c.nom}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
      {!isLast && <View style={ma.sep} />}
    </>
  );
};

// ── Don row ───────────────────────────────────────────────
const DonRow = ({ don, isLast }: { don: Don; isLast: boolean }) => {
  const cfg = STATUT_CFG[don.statut] ?? STATUT_CFG.en_attente;
  const modeLabel: Record<string, string> = {
    mobile_money: 'Mobile Money', banque: 'Banque',
    western_union: 'Western Union', autre: 'Autre',
  };
  return (
    <>
      <View style={dr.row}>
        <View style={[dr.iconBox, { backgroundColor: cfg.bg }]}>
          <MaterialIcons name={cfg.icon} size={18} color={cfg.color} />
        </View>
        <View style={dr.content}>
          <View style={dr.topRow}>
            <Text style={dr.montant}>{formatMontant(don.montant)}</Text>
            <View style={[dr.badge, { backgroundColor: cfg.bg }]}>
              <Text style={[dr.badgeText, { color: cfg.color }]}>{cfg.label}</Text>
            </View>
          </View>
          <Text style={dr.meta}>{modeLabel[don.mode] ?? don.mode} · {formatDate(don.date)}</Text>
          {don.reference && <Text style={dr.ref}>{don.reference}</Text>}
        </View>
      </View>
      {!isLast && <View style={dr.sep} />}
    </>
  );
};

// ── Écran principal ───────────────────────────────────────
export const DonsScreen = () => {
  const navigation  = useNavigation<any>();
  const { isLogged } = useAuthStore();
  const [openMode, setOpenMode] = useState<string | null>(null);

  const totalRecu = MOCK_DONS.filter(d => d.statut === 'recu').reduce((s, d) => s + d.montant, 0);
  const nbRecu    = MOCK_DONS.filter(d => d.statut === 'recu').length;
  const nbAttente = MOCK_DONS.filter(d => d.statut === 'en_attente').length;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      <View style={s.headerBar}>
        <Text style={s.headerTitle}>Dons</Text>
        {isLogged && (
          <TouchableOpacity style={s.configBtn} onPress={() => navigation.navigate('ConfigDon')} activeOpacity={0.8}>
            <MaterialIcons name="tune" size={20} color={Colors.primary} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.content}>

          {/* Bannière connecté */}
          {isLogged ? (
            <>
              <View style={s.totalCard}>
                <View>
                  <Text style={s.totalLabel}>Total reçu</Text>
                  <Text style={s.totalVal}>{formatMontant(totalRecu)}</Text>
                </View>
                <TouchableOpacity style={s.nouveauBtn} onPress={() => navigation.navigate('Soumission')} activeOpacity={0.85}>
                  <MaterialIcons name="add" size={18} color={Colors.primaryDark} />
                  <Text style={s.nouveauBtnText}>Nouveau don</Text>
                </TouchableOpacity>
              </View>

              <View style={s.statsRow}>
                <View style={s.statCard}>
                  <Text style={s.statVal}>{nbRecu}</Text>
                  <Text style={s.statLabel}>Confirmés</Text>
                </View>
                <View style={s.statCard}>
                  <Text style={[s.statVal, nbAttente > 0 && { color: Colors.warning }]}>{nbAttente}</Text>
                  <Text style={s.statLabel}>En attente</Text>
                </View>
                <View style={s.statCard}>
                  <Text style={s.statVal}>{MOCK_DONS.length}</Text>
                  <Text style={s.statLabel}>Total</Text>
                </View>
              </View>

              {/* Historique */}
              <View style={s.section}>
                <Text style={s.sectionTitle}>Historique</Text>
                <View style={s.listCard}>
                  {MOCK_DONS.map((don, i, arr) => (
                    <DonRow key={don.id} don={don} isLast={i === arr.length - 1} />
                  ))}
                </View>
              </View>
            </>
          ) : (
            /* Vue visiteur */
            <View style={s.guestCard}>
              <MaterialIcons name="volunteer-activism" size={36} color={Colors.gold} />
              <Text style={s.guestTitle}>Partenariat Financier</Text>
              <Text style={s.guestSub}>
                Connectez-vous pour soumettre un don et soutenir la mission de Family in Christ Madagascar.
              </Text>
              <TouchableOpacity style={s.guestBtn} onPress={() => navigation.navigate('Auth')} activeOpacity={0.85}>
                <Text style={s.guestBtnText}>Se connecter</Text>
                <MaterialIcons name="arrow-forward" size={16} color={Colors.primaryDark} />
              </TouchableOpacity>
            </View>
          )}

          {/* Coordonnées de paiement — accordéon — visible pour tous */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Coordonnées de paiement</Text>
            <Text style={s.sectionSub}>
              Après avoir effectué votre virement, soumettez votre don avec la référence de transaction.
            </Text>
            <View style={s.accordCard}>
              {MODES_PAIEMENT.map((mode, i, arr) => (
                <ModeAccordeon
                  key={mode.key}
                  mode={mode}
                  isLast={i === arr.length - 1}
                  isOpen={openMode === mode.key}
                  onToggle={() => setOpenMode(openMode === mode.key ? null : mode.key)}
                />
              ))}
            </View>
          </View>

        </View>
        <View style={{ height: TAB_BAR_OFFSET }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const ma = StyleSheet.create({
  header:       { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  iconBox:      { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  label:        { flex: 1, fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  body:         { backgroundColor: Colors.surfaceAlt, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, gap: Spacing.sm },
  compteRow:    { paddingVertical: Spacing.sm, flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  compteRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  compteDot:    { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.gold, marginTop: 7, flexShrink: 0 },
  compteContent:{ flex: 1 },
  compteReseau: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.textLight, textTransform: 'uppercase', letterSpacing: 0.5 },
  compteNumero: { fontFamily: FontFamily.extraBold, fontSize: FontSize.lg, color: Colors.textDark, letterSpacing: 0.5 },
  compteNom:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  sep:          { height: 1, backgroundColor: Colors.border },
});

const dr = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  iconBox:  { width: 40, height: 40, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:  { flex: 1, gap: 3 },
  topRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  montant:  { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  badge:    { borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  badgeText:{ fontFamily: FontFamily.semiBold, fontSize: 11 },
  meta:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  ref:      { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
  sep:      { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  headerBar:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  headerTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  configBtn:   { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },

  content: { padding: Spacing.lg, gap: Spacing.lg },

  totalCard:      { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', ...Shadow.md },
  totalLabel:     { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)' },
  totalVal:       { fontFamily: FontFamily.extraBold, fontSize: 28, color: Colors.white },
  nouveauBtn:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
  nouveauBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primaryDark },

  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, alignItems: 'center', gap: 3, borderWidth: 1, borderColor: Colors.border, ...Shadow.xs },
  statVal:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  statLabel:{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },

  section:     { gap: Spacing.sm },
  sectionTitle:{ fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  sectionSub:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, lineHeight: 20 },
  listCard:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  accordCard:  { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },

  guestCard:   { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md, alignItems: 'center', ...Shadow.md },
  guestTitle:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white, textAlign: 'center' },
  guestSub:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.7)', lineHeight: 22, textAlign: 'center' },
  guestBtn:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, marginTop: Spacing.xs },
  guestBtnText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});