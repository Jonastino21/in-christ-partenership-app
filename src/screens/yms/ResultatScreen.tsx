import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_MODULES } from '../../mock';
import { useYmsStore } from '../../store/ymsStore';

export const ResultatScreen = () => {
  const navigation = useNavigation<any>();
  const route      = useRoute<any>();
  const { moduleId, note, estRepechage, bonnes, total } = route.params;
  const { modules } = useYmsStore();

  const succes      = note >= 70;
  const module      = MOCK_MODULES.find(m => m.id === moduleId);
  const moduleSuivant = modules.find(m => m.id === moduleId + 1);

  // Animation du score
  const scoreAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }),
      Animated.timing(scoreAnim,  { toValue: note, duration: 1200, useNativeDriver: false }),
    ]).start();
  }, []);

  const noteColor = note >= 80 ? Colors.success : note >= 70 ? Colors.primary : Colors.error;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={succes ? Colors.primary : Colors.error} />

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Zone score */}
        <View style={[s.scoreZone, succes ? s.scoreZoneSuccess : s.scoreZoneFailure]}>
          <View style={s.circle1} /><View style={s.circle2} />
          <Text style={s.resultEmoji}>{succes ? '🎉' : '😔'}</Text>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Text style={[s.noteValue, { color: succes ? Colors.gold : 'rgba(255,255,255,0.9)' }]}>
              {note}
              <Text style={s.noteSur}>/100</Text>
            </Text>
          </Animated.View>
          <Text style={s.resultLabel}>{succes ? 'Module réussi !' : 'Module non validé'}</Text>
          <Text style={s.moduleName}>{module?.titre}</Text>
        </View>

        {/* Détail score */}
        <View style={s.section}>
          <View style={s.detailCard}>
            <View style={s.detailRow}>
              <Text style={s.detailLabel}>Bonnes réponses</Text>
              <Text style={[s.detailValue, { color: Colors.success }]}>{bonnes ?? '?'}/{total ?? 5}</Text>
            </View>
            <View style={s.divider} />
            <View style={s.detailRow}>
              <Text style={s.detailLabel}>Note obtenue</Text>
              <Text style={[s.detailValue, { color: noteColor }]}>{note}/100</Text>
            </View>
            <View style={s.divider} />
            <View style={s.detailRow}>
              <Text style={s.detailLabel}>Seuil de réussite</Text>
              <Text style={s.detailValue}>70/100</Text>
            </View>
            <View style={s.divider} />
            <View style={s.detailRow}>
              <Text style={s.detailLabel}>Type</Text>
              <Text style={s.detailValue}>{estRepechage ? 'Repêchage' : 'Examen principal'}</Text>
            </View>
          </View>
        </View>

        {/* Message selon résultat */}
        <View style={s.section}>
          <View style={[s.messageCard, succes ? s.messageSuccess : s.messageFailure]}>
            <Text style={s.messageEmoji}>{succes ? '🌟' : estRepechage ? '🙏' : '⚠️'}</Text>
            <Text style={s.messageText}>
              {succes
                ? moduleSuivant
                  ? `Félicitations ! Le module "${moduleSuivant.titre}" est maintenant débloqué.`
                  : 'Félicitations ! Vous avez terminé tous les modules disponibles !'
                : estRepechage
                  ? 'Vous avez utilisé votre repêchage. Veuillez contacter un responsable YMS pour la suite.'
                  : 'Vous pouvez passer le repêchage une seule fois. Révisez bien avant de retenter !'
              }
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={s.section}>
          {!succes && !estRepechage && (
            <TouchableOpacity
              style={s.btnRepechage}
              onPress={() => navigation.replace('YMSExamen', { moduleId, estRepechage: true })}
              activeOpacity={0.85}
            >
              <Text style={s.btnRepechageText}>⚠️ Passer le repêchage</Text>
            </TouchableOpacity>
          )}
          {succes && moduleSuivant && (
            <TouchableOpacity
              style={s.btnSuivant}
              onPress={() => navigation.replace('YMSCours', { moduleId: moduleId + 1 })}
              activeOpacity={0.85}
            >
              <Text style={s.btnSuivantText}>📖 Module suivant →</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={s.btnDashboard}
            onPress={() => navigation.navigate('YMSDashboard')}
            activeOpacity={0.85}
          >
            <Text style={s.btnDashboardText}>Retour au tableau de bord</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.bg },
  scrollContent: { flexGrow: 1 },

  scoreZone: {
    paddingTop: Spacing.xxxl, paddingBottom: Spacing.huge,
    alignItems: 'center', gap: Spacing.sm, overflow: 'hidden',
  },
  scoreZoneSuccess: { backgroundColor: Colors.primary },
  scoreZoneFailure: { backgroundColor: Colors.error },
  circle1: { position: 'absolute', width: 280, height: 280, borderRadius: 140, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', top: -80, right: -80 },
  circle2: { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.05)', bottom: -40, left: -40 },

  resultEmoji: { fontSize: 56 },
  noteValue:   { fontFamily: FontFamily.extraBold, fontSize: 80, lineHeight: 88 },
  noteSur:     { fontSize: 32, color: 'rgba(255,255,255,0.6)' },
  resultLabel: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  moduleName:  { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)', textAlign: 'center', paddingHorizontal: Spacing.xl },

  section: { padding: Spacing.lg },

  detailCard: { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  detailRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md },
  detailLabel:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  detailValue:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  divider:    { height: 1, backgroundColor: Colors.border },

  messageCard:    { borderRadius: Radius.xl, padding: Spacing.xl, flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  messageSuccess: { backgroundColor: '#E8F8EE', borderWidth: 1, borderColor: '#A9DFBF' },
  messageFailure: { backgroundColor: '#FDEDEC', borderWidth: 1, borderColor: '#F1948A' },
  messageEmoji:   { fontSize: 28 },
  messageText:    { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 22 },

  btnRepechage:     { backgroundColor: Colors.warning, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginBottom: Spacing.sm, ...Shadow.sm },
  btnRepechageText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnSuivant:       { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginBottom: Spacing.sm, ...Shadow.sm },
  btnSuivantText:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnDashboard:     { borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  btnDashboardText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },
});