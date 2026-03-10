import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { Input } from '../../components/ui/Input';
import { formatMontant } from '../../utils/format';
import type { ModePaiement } from '../../types';

const MODES: { key: ModePaiement; icon: keyof typeof MaterialIcons.glyphMap; label: string; desc: string }[] = [
  { key: 'mobile_money',  icon: 'smartphone',     label: 'Mobile Money',     desc: 'MVola, Orange Money, Airtel Money' },
  { key: 'banque',        icon: 'account-balance', label: 'Virement bancaire',desc: 'BOA, BFV, BNI, BMOI' },
  { key: 'western_union', icon: 'send',            label: 'Western Union',    desc: 'Envoi international' },
  { key: 'autre',         icon: 'payments',        label: 'Autre',            desc: 'Espèces ou autre moyen' },
];

const MONTANTS_RAPIDES = [50000, 100000, 200000, 500000];

export const SoumissionScreen = () => {
  const navigation = useNavigation<any>();
  const [montant,    setMontant]    = useState('');
  const [mode,       setMode]       = useState<ModePaiement | null>(null);
  const [reference,  setReference]  = useState('');
  const [loading,    setLoading]    = useState(false);
  const [showSucces, setShowSucces] = useState(false);
  const [errors,     setErrors]     = useState<{ montant?: string; mode?: string; reference?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!montant || isNaN(Number(montant)) || Number(montant) <= 0) e.montant = 'Montant invalide';
    if (!mode) e.mode = 'Choisissez un mode de paiement';
    if (mode !== 'autre' && !reference.trim()) e.reference = 'Référence requise';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSoumettre = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setShowSucces(true);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.textDark} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Soumettre un don</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={s.content}>

          {/* Montant */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Montant</Text>
            <View style={s.rapidesRow}>
              {MONTANTS_RAPIDES.map(m => (
                <TouchableOpacity
                  key={m}
                  style={[s.rapideBtn, montant === String(m) && s.rapideBtnActive]}
                  onPress={() => setMontant(String(m))}
                  activeOpacity={0.8}
                >
                  <Text style={[s.rapideBtnText, montant === String(m) && s.rapideBtnTextActive]}>
                    {formatMontant(m)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Input
              label="Ou saisir un montant"
              value={montant}
              onChangeText={setMontant}
              placeholder="ex: 150000"
              keyboardType="numeric"
              error={errors.montant}
            />
          </View>

          {/* Mode de paiement */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Mode de paiement</Text>
            {errors.mode && <Text style={s.errorText}>{errors.mode}</Text>}
            <View style={s.modesCard}>
              {MODES.map((m, i, arr) => (
                <View key={m.key}>
                  <TouchableOpacity
                    style={[s.modeRow, mode === m.key && s.modeRowActive]}
                    onPress={() => setMode(m.key)}
                    activeOpacity={0.8}
                  >
                    <View style={[s.modeIconBox, mode === m.key && s.modeIconBoxActive]}>
                      <MaterialIcons name={m.icon} size={20} color={mode === m.key ? Colors.white : Colors.primary} />
                    </View>
                    <View style={s.modeContent}>
                      <Text style={[s.modeLabel, mode === m.key && s.modeLabelActive]}>{m.label}</Text>
                      <Text style={s.modeDesc}>{m.desc}</Text>
                    </View>
                    {mode === m.key && <MaterialIcons name="check-circle" size={20} color={Colors.primary} />}
                  </TouchableOpacity>
                  {i < arr.length - 1 && <View style={s.modeSep} />}
                </View>
              ))}
            </View>
          </View>

          {/* Référence */}
          {mode && mode !== 'autre' && (
            <View style={s.section}>
              <Input
                label="Référence de transaction"
                value={reference}
                onChangeText={setReference}
                placeholder="ex: MVL-2025-001"
                error={errors.reference}
              />
            </View>
          )}

          {/* Bouton soumettre */}
          <TouchableOpacity
            style={[s.submitBtn, loading && s.submitBtnDisabled]}
            onPress={handleSoumettre}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <Text style={s.submitBtnText}>Envoi en cours...</Text>
              : <>
                  <MaterialIcons name="send" size={18} color={Colors.primaryDark} />
                  <Text style={s.submitBtnText}>Soumettre le don</Text>
                </>
            }
          </TouchableOpacity>
        </View>

        <View style={{ height: 98 }} />
      </ScrollView>

      {/* Modal succès */}
      <Modal visible={showSucces} transparent animationType="fade">
        <View style={m.overlay}>
          <View style={m.card}>
            <View style={m.iconWrap}>
              <MaterialIcons name="check-circle" size={48} color={Colors.success} />
            </View>
            <Text style={m.titre}>Don soumis !</Text>
            <Text style={m.sub}>
              Votre don de {formatMontant(Number(montant))} a été soumis avec succès. Un responsable le validera prochainement.
            </Text>
            <TouchableOpacity style={m.btn} onPress={() => { setShowSucces(false); navigation.goBack(); }} activeOpacity={0.85}>
              <Text style={m.btnText}>Retour à mes dons</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const m = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  card:    { backgroundColor: Colors.surface, borderRadius: Radius.xxl, padding: Spacing.xl, alignItems: 'center', gap: Spacing.md, width: '100%', ...Shadow.lg },
  iconWrap:{ width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.successLight, alignItems: 'center', justifyContent: 'center' },
  titre:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  sub:     { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, textAlign: 'center', lineHeight: 22 },
  btn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxxl, marginTop: Spacing.xs },
  btnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  backBtn:     { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  headerTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },

  content:      { padding: Spacing.lg, gap: Spacing.xl },
  section:      { gap: Spacing.md },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  errorText:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.error },

  rapidesRow:      { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  rapideBtn:       { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, backgroundColor: Colors.surface },
  rapideBtnActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '10' },
  rapideBtnText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  rapideBtnTextActive: { color: Colors.primary },

  modesCard:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  modeRow:         { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  modeRowActive:   { backgroundColor: Colors.primary + '06' },
  modeIconBox:     { width: 42, height: 42, borderRadius: Radius.lg, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  modeIconBoxActive:{ backgroundColor: Colors.primary },
  modeContent:     { flex: 1 },
  modeLabel:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  modeLabelActive: { color: Colors.primary },
  modeDesc:        { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  modeSep:         { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },

  submitBtn:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.lg, ...Shadow.sm },
  submitBtnDisabled: { opacity: 0.65 },
  submitBtnText:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});