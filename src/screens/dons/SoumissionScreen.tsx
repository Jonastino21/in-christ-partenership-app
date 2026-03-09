import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import type { ModePaiement } from '../../types';

const MODES: { key: ModePaiement; label: string; emoji: string; desc: string }[] = [
  { key: 'mobile_money',  label: 'Mobile Money',    emoji: '📱', desc: 'MVola, Orange Money, Airtel Money' },
  { key: 'banque',        label: 'Virement bancaire',emoji: '🏦', desc: 'BOA, BFV, BNI, BMOI...' },
  { key: 'western_union', label: 'Western Union',    emoji: '💸', desc: 'Envoi international' },
  { key: 'autre',         label: 'Autre',            emoji: '💰', desc: 'Espèces ou autre moyen' },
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
    if (!montant || isNaN(Number(montant)) || Number(montant) <= 0)
      e.montant = 'Montant invalide';
    if (!mode)
      e.mode = 'Choisissez un mode de paiement';
    if (mode !== 'autre' && !reference.trim())
      e.reference = 'Référence requise';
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
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={s.headerTitre}>➕ Soumettre un don</Text>
        <Text style={s.headerSub}>Renseignez les détails de votre don</Text>
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Montant */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Montant (Ariary)</Text>
          <Input
            label=""
            value={montant}
            onChangeText={setMontant}
            placeholder="Ex: 100000"
            keyboardType="numeric"
            error={errors.montant}
          />
          {/* Montants rapides */}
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

        {/* Mode de paiement */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Mode de paiement</Text>
          {!!errors.mode && <Text style={s.errorText}>{errors.mode}</Text>}
          <View style={s.modesGrid}>
            {MODES.map(m => (
              <TouchableOpacity
                key={m.key}
                style={[s.modeCard, mode === m.key && s.modeCardActive]}
                onPress={() => setMode(m.key)}
                activeOpacity={0.8}
              >
                <Text style={s.modeEmoji}>{m.emoji}</Text>
                <Text style={[s.modeLabel, mode === m.key && s.modeLabelActive]}>{m.label}</Text>
                <Text style={s.modeDesc} numberOfLines={1}>{m.desc}</Text>
                {mode === m.key && <Text style={s.modeCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Référence */}
        {mode && mode !== 'autre' && (
          <View style={s.section}>
            <Input
              label="Numéro de référence / Confirmation"
              value={reference}
              onChangeText={setReference}
              placeholder="Ex: MVL-2025-001234"
              autoCapitalize="characters"
              error={errors.reference}
            />
            <Text style={s.refHint}>
              💡 Indiquez le numéro de transaction reçu après le paiement
            </Text>
          </View>
        )}

        {/* Info vérification */}
        <View style={s.section}>
          <View style={s.infoBox}>
            <Text style={s.infoText}>
              ℹ️ Votre don sera vérifié par un responsable. Vous recevrez une notification une fois confirmé.
            </Text>
          </View>
        </View>

        <View style={s.section}>
          <Button
            label="Soumettre le don"
            onPress={handleSoumettre}
            loading={loading}
            fullWidth
            size="lg"
          />
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>

      {/* Modal succès */}
      <Modal visible={showSucces} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modalBox}>
            <Text style={s.modalEmoji}>🎉</Text>
            <Text style={s.modalTitle}>Don soumis !</Text>
            <Text style={s.modalText}>
              Votre don de {Number(montant).toLocaleString()} Ar a été enregistré.{'\n'}
              Un responsable va vérifier et confirmer votre don.
            </Text>
            <Button label="Retour à mes dons" onPress={() => {
              setShowSucces(false);
              navigation.goBack();
            }} fullWidth style={{ marginTop: Spacing.lg }} />
          </View>
        </View>
      </Modal>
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

  scroll:        { flex: 1 },
  scrollContent: { paddingBottom: Spacing.huge },
  section:       { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, gap: Spacing.sm },
  sectionTitle:  { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  errorText:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.error },

  montantsRapides: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginTop: Spacing.sm },
  montantBtn:      { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
  montantBtnActive:{ borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  montantBtnText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  montantBtnTextActive: { color: Colors.primary },

  modesGrid:     { gap: Spacing.sm },
  modeCard:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.border, padding: Spacing.md, ...Shadow.sm },
  modeCardActive:{ borderColor: Colors.primary, backgroundColor: Colors.primary + '08' },
  modeEmoji:     { fontSize: 24, width: 36, textAlign: 'center' },
  modeLabel:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark, flex: 1 },
  modeLabelActive:{ color: Colors.primary },
  modeDesc:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight, flex: 1 },
  modeCheck:     { fontSize: 18, color: Colors.primary },

  refHint:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight, fontStyle: 'italic' },

  infoBox:  { backgroundColor: Colors.primary + '10', borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.primary + '25' },
  infoText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 20 },

  modalOverlay: { flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  modalBox:     { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.xxl, alignItems: 'center', gap: Spacing.md, width: '100%' },
  modalEmoji:   { fontSize: 48 },
  modalTitle:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.primary },
  modalText:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, textAlign: 'center', lineHeight: 22 },
});