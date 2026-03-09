import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { Button } from '../../components/ui/Button';
import { Input }  from '../../components/ui/Input';
import type { Periodicite, CanalNotification } from '../../types';

const PERIODICITES: { key: Periodicite; label: string }[] = [
  { key: 'semaine_1', label: '1ère semaine' },
  { key: 'semaine_2', label: '2ème semaine' },
  { key: 'semaine_3', label: '3ème semaine' },
  { key: 'semaine_4', label: '4ème semaine' },
];

const CANAUX: { key: CanalNotification; label: string; emoji: string }[] = [
  { key: 'push',      label: 'Notification push', emoji: '🔔' },
  { key: 'email',     label: 'Email',              emoji: '📧' },
  { key: 'whatsapp',  label: 'WhatsApp',           emoji: '💬' },
];

const MONTANTS_RAPIDES = [50000, 100000, 200000, 500000];

export const ConfigDonScreen = () => {
  const navigation = useNavigation<any>();

  const [montant,     setMontant]     = useState('100000');
  const [periodicite, setPeriodicite] = useState<Periodicite>('semaine_1');
  const [canal,       setCanal]       = useState<CanalNotification>('push');
  const [saved,       setSaved]       = useState(false);
  const [loading,     setLoading]     = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={s.headerTitre}>⚙️ Configurer mes dons</Text>
        <Text style={s.headerSub}>Rappels automatiques de partenariat</Text>
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        {/* Montant cible */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Montant mensuel cible</Text>
          <Input
            label=""
            value={montant}
            onChangeText={setMontant}
            placeholder="100000"
            keyboardType="numeric"
          />
          <View style={s.montantsRapides}>
            {MONTANTS_RAPIDES.map(m => (
              <TouchableOpacity
                key={m}
                style={[s.montantBtn, montant === String(m) && s.montantBtnActive]}
                onPress={() => setMontant(String(m))}
              >
                <Text style={[s.montantBtnText, montant === String(m) && s.montantBtnTextActive]}>
                  {m.toLocaleString()} Ar
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Semaine de rappel */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Semaine de rappel</Text>
          <Text style={s.sectionSub}>Quand souhaitez-vous être rappelé chaque mois ?</Text>
          <View style={s.perioGrid}>
            {PERIODICITES.map(p => (
              <TouchableOpacity
                key={p.key}
                style={[s.perioBtn, periodicite === p.key && s.perioBtnActive]}
                onPress={() => setPeriodicite(p.key)}
              >
                <Text style={[s.perioBtnText, periodicite === p.key && s.perioBtnTextActive]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Canal de notification */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Canal de rappel</Text>
          <View style={s.canauxList}>
            {CANAUX.map(c => (
              <TouchableOpacity
                key={c.key}
                style={[s.canalRow, canal === c.key && s.canalRowActive]}
                onPress={() => setCanal(c.key)}
                activeOpacity={0.8}
              >
                <Text style={s.canalEmoji}>{c.emoji}</Text>
                <Text style={[s.canalLabel, canal === c.key && s.canalLabelActive]}>{c.label}</Text>
                <View style={[s.radio, canal === c.key && s.radioActive]}>
                  {canal === c.key && <View style={s.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Résumé */}
        <View style={s.section}>
          <View style={s.resumeCard}>
            <Text style={s.resumeTitle}>📋 Résumé de la configuration</Text>
            <Text style={s.resumeItem}>💰 Montant cible : {Number(montant).toLocaleString()} Ar / mois</Text>
            <Text style={s.resumeItem}>📅 Rappel : {PERIODICITES.find(p => p.key === periodicite)?.label} du mois</Text>
            <Text style={s.resumeItem}>🔔 Canal : {CANAUX.find(c => c.key === canal)?.label}</Text>
          </View>
        </View>

        {saved && (
          <View style={s.savedBanner}>
            <Text style={s.savedText}>✅ Configuration sauvegardée !</Text>
          </View>
        )}

        <View style={s.section}>
          <Button label="Sauvegarder la configuration" onPress={handleSave} loading={loading} fullWidth size="lg" />
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm, paddingBottom: Spacing.xl, gap: Spacing.xxs },
  backBtn:    { paddingVertical: Spacing.xs },
  backText:   { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: 'rgba(255,255,255,0.75)' },
  headerTitre:{ fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  headerSub:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },

  scroll:   { flex: 1 },
  content:  { paddingBottom: Spacing.huge },
  section:  { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, gap: Spacing.sm },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  sectionSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },

  montantsRapides:      { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  montantBtn:           { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
  montantBtnActive:     { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  montantBtnText:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  montantBtnTextActive: { color: Colors.primary },

  perioGrid:         { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  perioBtn:          { flex: 1, minWidth: '45%', borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.sm, alignItems: 'center' },
  perioBtnActive:    { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  perioBtnText:      { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  perioBtnTextActive:{ color: Colors.primary },

  canauxList:     { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  canalRow:       { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  canalRowActive: { backgroundColor: Colors.primary + '08' },
  canalEmoji:     { fontSize: 22, width: 32, textAlign: 'center' },
  canalLabel:     { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  canalLabelActive: { color: Colors.primary },
  radio:          { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioActive:    { borderColor: Colors.primary },
  radioDot:       { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },

  resumeCard:  { backgroundColor: Colors.primary + '10', borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.primary + '25', padding: Spacing.md, gap: Spacing.sm },
  resumeTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },
  resumeItem:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium },

  savedBanner: { marginHorizontal: Spacing.lg, backgroundColor: '#E8F8EE', borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: '#A9DFBF', alignItems: 'center' },
  savedText:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.success },
});