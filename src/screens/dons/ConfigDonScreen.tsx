import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { Input } from '../../components/ui/Input';
import { formatMontant } from '../../utils/format';

const MONTANTS_RAPIDES = [50000, 100000, 200000, 500000];

// Jours du mois 1→28
const JOURS = Array.from({ length: 28 }, (_, i) => i + 1);

export const ConfigDonScreen = () => {
  const navigation = useNavigation<any>();
  const [montant,  setMontant]  = useState('100000');
  const [jour,     setJour]     = useState<number>(5);
  const [loading,  setLoading]  = useState(false);
  const [saved,    setSaved]    = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn} activeOpacity={0.7}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.textDark} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Mon partenariat</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.content}>

          {/* Explication */}
          <View style={s.infoBanner}>
            <MaterialIcons name="info-outline" size={18} color={Colors.primary} />
            <Text style={s.infoText}>
              Choisissez le jour du mois et le montant de votre don mensuel.
              Nous vous enverrons un SMS de rappel la veille et une notification le jour J.
            </Text>
          </View>

          {/* Montant */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Montant mensuel</Text>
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
              label="Montant personnalisé (Ar)"
              value={montant}
              onChangeText={setMontant}
              placeholder="ex: 150000"
              keyboardType="numeric"
            />
          </View>

          {/* Jour du mois */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Jour de paiement</Text>
            <Text style={s.sectionSub}>Le {jour} de chaque mois</Text>
            <View style={s.joursGrid}>
              {JOURS.map(j => (
                <TouchableOpacity
                  key={j}
                  style={[s.jourBtn, jour === j && s.jourBtnActive]}
                  onPress={() => setJour(j)}
                  activeOpacity={0.8}
                >
                  <Text style={[s.jourBtnText, jour === j && s.jourBtnTextActive]}>
                    {j}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Rappels — info seulement */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Rappels automatiques</Text>
            <Text style={s.sectionSub}>
              Vous serez rappelé du {jour > 5 ? jour - 5 : 1} au {jour} de chaque mois.
            </Text>
            <View style={s.rappelsCard}>
              <View style={s.rappelRow}>
                <View style={s.rappelIconBox}>
                  <MaterialIcons name="sms" size={18} color={Colors.primary} />
                </View>
                <View style={s.rappelContent}>
                  <Text style={s.rappelLabel}>SMS - J-5 à J-1</Text>
                  <Text style={s.rappelDesc}>
                    Un SMS vous sera envoyé chaque jour du {jour > 5 ? jour - 5 : 1} au {jour - 1 > 0 ? jour - 1 : 'dernier du mois précédent'} pour vous préparer.
                  </Text>
                </View>
                <MaterialIcons name="check-circle" size={18} color={Colors.success} />
              </View>
              <View style={s.rappelSep} />
              <View style={s.rappelRow}>
                <View style={s.rappelIconBox}>
                  <MaterialIcons name="notifications" size={18} color={Colors.primary} />
                </View>
                <View style={s.rappelContent}>
                  <Text style={s.rappelLabel}>Notification - Jour J</Text>
                  <Text style={s.rappelDesc}>
                    Le {jour} du mois, une notification apparaîtra sur votre téléphone pour vous inviter à donner.
                  </Text>
                </View>
                <MaterialIcons name="check-circle" size={18} color={Colors.success} />
              </View>
              <View style={s.rappelSep} />
              <View style={s.rappelRow}>
                <View style={s.rappelIconBox}>
                  <MaterialIcons name="favorite-outline" size={18} color={Colors.gold} />
                </View>
                <View style={s.rappelContent}>
                  <Text style={s.rappelLabel}>Un rappel bienveillant</Text>
                  <Text style={s.rappelDesc}>
                    Tout ceci dans un esprit de grâce - pas de pression, juste un petit rappel fraternel.
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Sauvegarder */}
          {saved && (
            <View style={s.savedBanner}>
              <MaterialIcons name="check-circle" size={16} color={Colors.success} />
              <Text style={s.savedText}>Configuration sauvegardée !</Text>
            </View>
          )}
          <TouchableOpacity
            style={[s.saveBtn, loading && { opacity: 0.65 }]}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.85}
          >
            <MaterialIcons name={saved ? 'check' : 'save'} size={18} color={Colors.primaryDark} />
            <Text style={s.saveBtnText}>{loading ? 'Sauvegarde...' : 'Enregistrer mon partenariat'}</Text>
          </TouchableOpacity>

        </View>
        <View style={{ height: 98 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  backBtn:     { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  headerTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },

  content:     { padding: Spacing.lg, gap: Spacing.xl },
  section:     { gap: Spacing.md },
  sectionTitle:{ fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  sectionSub:  { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.primary, marginTop: -Spacing.xs },

  infoBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.infoLight, borderRadius: Radius.lg, padding: Spacing.md, borderLeftWidth: 3, borderLeftColor: Colors.primary },
  infoText:   { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.primary, lineHeight: 20 },

  rapidesRow:          { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  rapideBtn:           { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, backgroundColor: Colors.surface },
  rapideBtnActive:     { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  rapideBtnText:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  rapideBtnTextActive: { color: Colors.primary },

  joursGrid:          { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  jourBtn:            { width: 44, height: 44, borderRadius: Radius.md, borderWidth: 1.5, borderColor: Colors.border, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' },
  jourBtnActive:      { borderColor: Colors.primary, backgroundColor: Colors.primary },
  jourBtnText:        { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  jourBtnTextActive:  { color: Colors.white },

  rappelsCard:   { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  rappelRow:     { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  rappelIconBox: { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  rappelContent: { flex: 1 },
  rappelLabel:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  rappelDesc:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, lineHeight: 18, marginTop: 2 },
  rappelSep:     { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },

  savedBanner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.successLight, borderRadius: Radius.md, padding: Spacing.md },
  savedText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.success },

  saveBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.lg, ...Shadow.sm },
  saveBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});