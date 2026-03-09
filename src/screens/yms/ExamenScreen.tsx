import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_QUESTIONS, MOCK_MODULES } from '../../mock';
import { useYmsStore } from '../../store/ymsStore';

export const ExamenScreen = () => {
  const navigation   = useNavigation<any>();
  const route        = useRoute<any>();
  const { moduleId, estRepechage } = route.params;
  const { updateModule } = useYmsStore();

  const module    = MOCK_MODULES.find(m => m.id === moduleId);
  const questions = MOCK_QUESTIONS[moduleId] ?? MOCK_QUESTIONS[1];

  const [questionIdx,  setQuestionIdx]  = useState(0);
  const [reponses,     setReponses]     = useState<Record<number, number>>({});
  const [confirme,     setConfirme]     = useState(false);
  const [submitted,    setSubmitted]    = useState(false);

  const question   = questions[questionIdx];
  const reponseChoisie = reponses[questionIdx];
  const estDerniere    = questionIdx === questions.length - 1;
  const toutesRepondues = Object.keys(reponses).length === questions.length;

  const choisirReponse = (idx: number) => {
    if (submitted) return;
    setReponses(r => ({ ...r, [questionIdx]: idx }));
    setConfirme(false);
  };

  const confirmerEtSuivre = () => {
    if (reponseChoisie === undefined) return;
    if (estDerniere) {
      soumettre();
    } else {
      setQuestionIdx(v => v + 1);
      setConfirme(false);
    }
  };

  const soumettre = () => {
    let bonnes = 0;
    questions.forEach((q, i) => {
      if (reponses[i] === q.correctIndex) bonnes++;
    });
    const note = Math.round((bonnes / questions.length) * 100);
    const succes = note >= 70;

    // Met à jour le store
    updateModule(moduleId, {
      statut:    succes ? 'termine' : 'echec_reparation',
      note:      estRepechage ? undefined : note,
      noteRepechage: estRepechage ? note : undefined,
      tentatives: (module?.tentatives ?? 0) + 1,
    });

    // Débloque le module suivant si succès
    if (succes) {
      updateModule(moduleId + 1, { statut: 'en_cours' });
    }

    navigation.replace('YMSResultat', {
      moduleId,
      note,
      estRepechage: !!estRepechage,
      bonnes,
      total: questions.length,
    });
  };

  const handleQuitter = () => {
    Alert.alert(
      'Quitter l\'examen ?',
      'Votre progression sera perdue.',
      [
        { text: 'Continuer l\'examen', style: 'cancel' },
        { text: 'Quitter', style: 'destructive', onPress: () => navigation.goBack() },
      ]
    );
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      {/* Header */}
      <View style={[s.header, estRepechage && s.headerRepechage]}>
        <View style={s.headerRow}>
          <TouchableOpacity onPress={handleQuitter}>
            <Text style={s.quitter}>✕</Text>
          </TouchableOpacity>
          <Text style={s.headerTitre}>
            {estRepechage ? '⚠️ Repêchage' : '📝 Examen'}
          </Text>
          <Text style={s.questionCount}>{questionIdx + 1}/{questions.length}</Text>
        </View>
        <Text style={s.moduleTitre} numberOfLines={1}>{module?.titre}</Text>

        {/* Barre de progression */}
        <View style={s.progressTrack}>
          <View style={[s.progressFill, {
            width: `${((questionIdx + 1) / questions.length) * 100}%` as any
          }]} />
        </View>
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Question */}
        <View style={s.questionCard}>
          <View style={s.questionNumBadge}>
            <Text style={s.questionNumText}>Question {questionIdx + 1}</Text>
          </View>
          <Text style={s.questionTexte}>{question.texte}</Text>
        </View>

        {/* Options */}
        <View style={s.optionsContainer}>
          {question.options.map((option, i) => {
            const choisi = reponseChoisie === i;
            return (
              <TouchableOpacity
                key={i}
                style={[s.option, choisi && s.optionChoisi]}
                onPress={() => choisirReponse(i)}
                activeOpacity={0.75}
              >
                <View style={[s.optionLetter, choisi && s.optionLetterChoisi]}>
                  <Text style={[s.optionLetterText, choisi && s.optionLetterTextChoisi]}>
                    {['A', 'B', 'C', 'D'][i]}
                  </Text>
                </View>
                <Text style={[s.optionText, choisi && s.optionTextChoisi]}>{option}</Text>
                {choisi && <Text style={s.checkmark}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Navigation */}
        <View style={s.navContainer}>
          {questionIdx > 0 && (
            <TouchableOpacity
              style={s.prevBtn}
              onPress={() => { setQuestionIdx(v => v - 1); setConfirme(false); }}
            >
              <Text style={s.prevBtnText}>← Précédent</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[s.nextBtn, reponseChoisie === undefined && s.nextBtnDisabled, estDerniere && toutesRepondues && s.nextBtnSubmit]}
            onPress={confirmerEtSuivre}
            disabled={reponseChoisie === undefined}
            activeOpacity={0.85}
          >
            <Text style={s.nextBtnText}>
              {estDerniere && toutesRepondues ? '✅ Soumettre l\'examen' : 'Suivant →'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Résumé réponses */}
        <View style={s.resumeContainer}>
          {questions.map((_, i) => (
            <TouchableOpacity
              key={i}
              style={[
                s.resumeDot,
                i === questionIdx && s.resumeDotActive,
                reponses[i] !== undefined && i !== questionIdx && s.resumeDotRepondu,
              ]}
              onPress={() => setQuestionIdx(i)}
            >
              <Text style={s.resumeDotText}>{i + 1}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.xs,
  },
  headerRepechage: { backgroundColor: '#7D3C00' },
  headerRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quitter:     { fontSize: 20, color: 'rgba(255,255,255,0.75)', padding: Spacing.xs },
  headerTitre: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.white },
  questionCount:{ fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.gold },
  moduleTitre: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  progressTrack: { height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, overflow: 'hidden', marginTop: Spacing.sm },
  progressFill:  { height: '100%', backgroundColor: Colors.gold, borderRadius: 2 },

  scroll:        { flex: 1 },
  scrollContent: { padding: Spacing.lg, gap: Spacing.lg },

  questionCard: {
    backgroundColor: Colors.surface, borderRadius: Radius.xl,
    padding: Spacing.xl, gap: Spacing.md, ...Shadow.md,
  },
  questionNumBadge: {
    alignSelf: 'flex-start', backgroundColor: Colors.primary + '15',
    borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md,
  },
  questionNumText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
  questionTexte:   { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, lineHeight: 26 },

  optionsContainer: { gap: Spacing.sm },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 2, borderColor: Colors.border,
    padding: Spacing.md, ...Shadow.sm,
  },
  optionChoisi:   { borderColor: Colors.primary, backgroundColor: Colors.primary + '08' },
  optionLetter:   { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  optionLetterChoisi: { backgroundColor: Colors.primary },
  optionLetterText:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.md, color: Colors.textMedium },
  optionLetterTextChoisi: { color: Colors.white },
  optionText:     { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  optionTextChoisi: { color: Colors.primary },
  checkmark:      { fontSize: 18, color: Colors.primary },

  navContainer:    { flexDirection: 'column', gap: Spacing.sm },
  prevBtn:         { borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  prevBtnText:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },
  nextBtn:         { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  nextBtnDisabled: { backgroundColor: Colors.border },
  nextBtnSubmit:   { backgroundColor: Colors.success },
  nextBtnText:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },

  resumeContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, justifyContent: 'center' },
  resumeDot:       { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  resumeDotActive: { backgroundColor: Colors.primary },
  resumeDotRepondu:{ backgroundColor: Colors.primary + '55' },
  resumeDotText:   { fontFamily: FontFamily.bold, fontSize: FontSize.xs, color: Colors.white },
});