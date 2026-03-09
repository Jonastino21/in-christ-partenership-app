import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_QUIZ, MOCK_QUESTIONS } from '../../mock';
import { useAuthStore } from '../../store/authStore';

type Question = { id: number; texte: string; options: string[]; correctIndex: number };

// ── Quiz Card ─────────────────────────────────────────────
const QuizCard = ({ item, onPress }: { item: typeof MOCK_QUIZ[0]; onPress: () => void }) => {
  const diff = item.difficulte;
  const diffStyle = diff === 'Débutant' ? qc.vert : diff === 'Avancé' ? qc.rouge : qc.orange;

  return (
    <TouchableOpacity style={qc.card} onPress={onPress} activeOpacity={0.82}>
      <View style={qc.numBox}><Text style={qc.num}>{item.id}</Text></View>
      <View style={qc.content}>
        <Text style={[qc.titre, !item.gratuit && qc.titreGris]} numberOfLines={2}>{item.titre}</Text>
        <View style={qc.meta}>
          <View style={[qc.diffBadge, diffStyle]}>
            <Text style={qc.diffText}>{diff}</Text>
          </View>
          <Text style={qc.questions}>📝 {item.questions} questions</Text>
        </View>
      </View>
      {item.gratuit
        ? <View style={qc.gratuitBadge}><Text style={qc.gratuitText}>Gratuit</Text></View>
        : <Text style={qc.lock}>🔒</Text>
      }
    </TouchableOpacity>
  );
};

// ── Joueur de quiz ────────────────────────────────────────
const QuizPlayer = ({ quizId, titre, onClose }: {
  quizId: number; titre: string; onClose: () => void;
}) => {
  const questions: Question[] = MOCK_QUESTIONS[quizId] ?? MOCK_QUESTIONS[1];
  const [idx,      setIdx]      = useState(0);
  const [reponses, setReponses] = useState<Record<number, number>>({});
  const [termine,  setTermine]  = useState(false);

  const question = questions[idx];
  const reponseChoisie = reponses[idx];
  const estDerniere    = idx === questions.length - 1;

  const handleReponse = (i: number) => {
    setReponses(r => ({ ...r, [idx]: i }));
  };

  const suivant = () => {
    if (estDerniere) setTermine(true);
    else setIdx(v => v + 1);
  };

  const score = () => {
    let b = 0;
    questions.forEach((q, i) => { if (reponses[i] === q.correctIndex) b++; });
    return b;
  };

  if (termine) {
    const bonnes = score();
    const pct = Math.round((bonnes / questions.length) * 100);
    const succes = pct >= 60;
    return (
      <View style={qp.resultContainer}>
        <Text style={qp.resultEmoji}>{succes ? '🎉' : '📖'}</Text>
        <Text style={qp.resultNote}>{pct}%</Text>
        <Text style={qp.resultLabel}>{succes ? 'Bravo !' : 'Continuez à réviser'}</Text>
        <Text style={qp.resultDetail}>{bonnes}/{questions.length} bonnes réponses</Text>
        {/* Correction */}
        <ScrollView style={qp.correctionScroll} showsVerticalScrollIndicator={false}>
          {questions.map((q, i) => {
            const choisi  = reponses[i];
            const correct = q.correctIndex;
            const bon     = choisi === correct;
            return (
              <View key={i} style={[qp.corrRow, bon ? qp.corrBon : qp.corrMauvais]}>
                <Text style={qp.corrQ} numberOfLines={2}>{i + 1}. {q.texte}</Text>
                <Text style={[qp.corrA, { color: bon ? Colors.success : Colors.error }]}>
                  {bon ? '✅' : '❌'} {q.options[correct]}
                </Text>
                {!bon && choisi !== undefined && (
                  <Text style={qp.corrVotre}>Votre réponse : {q.options[choisi]}</Text>
                )}
              </View>
            );
          })}
        </ScrollView>
        <TouchableOpacity style={qp.closeBtn} onPress={onClose}>
          <Text style={qp.closeBtnText}>Fermer</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={qp.container}>
      {/* Header */}
      <View style={qp.header}>
        <TouchableOpacity onPress={onClose}><Text style={qp.quit}>✕</Text></TouchableOpacity>
        <Text style={qp.headerTitre} numberOfLines={1}>{titre}</Text>
        <Text style={qp.counter}>{idx + 1}/{questions.length}</Text>
      </View>
      <View style={qp.progressTrack}>
        <View style={[qp.progressFill, { width: `${((idx + 1) / questions.length) * 100}%` as any }]} />
      </View>

      {/* Question */}
      <ScrollView style={qp.scroll} contentContainerStyle={qp.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={qp.questionCard}>
          <Text style={qp.questionNum}>Question {idx + 1}</Text>
          <Text style={qp.questionTexte}>{question.texte}</Text>
        </View>
        <View style={qp.options}>
          {question.options.map((opt, i) => {
            const choisi = reponseChoisie === i;
            return (
              <TouchableOpacity
                key={i}
                style={[qp.option, choisi && qp.optionChoisi]}
                onPress={() => handleReponse(i)}
                activeOpacity={0.75}
              >
                <View style={[qp.optLetter, choisi && qp.optLetterChoisi]}>
                  <Text style={[qp.optLetterText, choisi && qp.optLetterTextChoisi]}>
                    {['A', 'B', 'C', 'D'][i]}
                  </Text>
                </View>
                <Text style={[qp.optText, choisi && qp.optTextChoisi]}>{opt}</Text>
                {choisi && <Text style={qp.check}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity
          style={[qp.nextBtn, reponseChoisie === undefined && qp.nextBtnDisabled]}
          onPress={suivant}
          disabled={reponseChoisie === undefined}
        >
          <Text style={qp.nextBtnText}>{estDerniere ? '✅ Voir le résultat' : 'Question suivante →'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

// ── Écran principal ───────────────────────────────────────
export const QuizScreen = () => {
  const { isLogged } = useAuthStore();
  const navigation   = useNavigation<any>();
  const [activeQuiz, setActiveQuiz] = useState<{ id: number; titre: string } | null>(null);

  const handleQuizPress = (quiz: typeof MOCK_QUIZ[0]) => {
    if (!quiz.gratuit && !isLogged) {
      navigation.navigate('Auth');
      return;
    }
    setActiveQuiz({ id: quiz.id, titre: quiz.titre });
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.circle1} /><View style={s.circle2} />
          <Text style={s.headerTitre}>🎯 Quiz Bibliques</Text>
          <Text style={s.headerSub}>Testez vos connaissances de la Bible</Text>
          {/* Stats */}
          <View style={s.statsRow}>
            <View style={s.stat}>
              <Text style={s.statVal}>{MOCK_QUIZ.filter(q => q.gratuit).length}</Text>
              <Text style={s.statLabel}>Gratuits</Text>
            </View>
            <View style={s.statDiv} />
            <View style={s.stat}>
              <Text style={s.statVal}>{MOCK_QUIZ.length}</Text>
              <Text style={s.statLabel}>Total</Text>
            </View>
            <View style={s.statDiv} />
            <View style={s.stat}>
              <Text style={s.statVal}>{MOCK_QUIZ.reduce((t, q) => t + q.questions, 0)}</Text>
              <Text style={s.statLabel}>Questions</Text>
            </View>
          </View>
        </View>

        {!isLogged && (
          <View style={s.loginBanner}>
            <Text style={s.loginBannerText}>🔒 Connectez-vous pour accéder à tous les quiz</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
              <Text style={s.loginBannerLink}>Se connecter →</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={s.section}>
          <Text style={s.sectionTitle}>Tous les quiz</Text>
          {MOCK_QUIZ.map(quiz => (
            <QuizCard key={quiz.id} item={quiz} onPress={() => handleQuizPress(quiz)} />
          ))}
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>

      {/* Modal Quiz Player */}
      <Modal visible={!!activeQuiz} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
          {activeQuiz && (
            <QuizPlayer
              quizId={activeQuiz.id}
              titre={activeQuiz.titre}
              onClose={() => setActiveQuiz(null)}
            />
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

// ── Styles QuizCard ───────────────────────────────────────
const qc = StyleSheet.create({
  card:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.sm },
  numBox:   { width: 40, height: 40, borderRadius: Radius.sm, backgroundColor: Colors.gold + '22', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  num:      { fontFamily: FontFamily.extraBold, fontSize: FontSize.lg, color: Colors.goldDark },
  content:  { flex: 1, gap: Spacing.xxs },
  titre:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  titreGris:{ color: Colors.textLight },
  meta:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  diffBadge:{ paddingVertical: 2, paddingHorizontal: Spacing.sm, borderRadius: Radius.xs },
  vert:     { backgroundColor: '#E8F8EE' },
  orange:   { backgroundColor: '#FDF3E3' },
  rouge:    { backgroundColor: '#FDEDEC' },
  diffText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.textDark },
  questions:{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  gratuitBadge: { backgroundColor: Colors.success + '20', borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm },
  gratuitText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.success },
  lock:         { fontSize: 20 },
});

// ── Styles QuizPlayer ─────────────────────────────────────
const qp = StyleSheet.create({
  container:  { flex: 1 },
  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  quit:       { fontSize: 20, color: 'rgba(255,255,255,0.75)', padding: Spacing.xs },
  headerTitre:{ flex: 1, fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white, textAlign: 'center', marginHorizontal: Spacing.sm },
  counter:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.gold },
  progressTrack:{ height: 4, backgroundColor: 'rgba(255,255,255,0.2)', },
  progressFill: { height: '100%', backgroundColor: Colors.gold },
  scroll:        { flex: 1 },
  scrollContent: { padding: Spacing.lg, gap: Spacing.lg },
  questionCard:  { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.xl, gap: Spacing.sm, ...Shadow.md },
  questionNum:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
  questionTexte: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, lineHeight: 26 },
  options:    { gap: Spacing.sm },
  option:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.border, padding: Spacing.md, ...Shadow.sm },
  optionChoisi:  { borderColor: Colors.primary, backgroundColor: Colors.primary + '08' },
  optLetter:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  optLetterChoisi:    { backgroundColor: Colors.primary },
  optLetterText:      { fontFamily: FontFamily.extraBold, fontSize: FontSize.md, color: Colors.textMedium },
  optLetterTextChoisi:{ color: Colors.white },
  optText:      { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  optTextChoisi:{ color: Colors.primary },
  check:   { fontSize: 18, color: Colors.primary },
  nextBtn:         { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  nextBtnDisabled: { backgroundColor: Colors.border },
  nextBtnText:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  // Résultat
  resultContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl, gap: Spacing.md },
  resultEmoji:  { fontSize: 64 },
  resultNote:   { fontFamily: FontFamily.extraBold, fontSize: 72, color: Colors.primary },
  resultLabel:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  resultDetail: { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  correctionScroll: { width: '100%', maxHeight: 280 },
  corrRow:     { padding: Spacing.md, borderRadius: Radius.md, marginBottom: Spacing.sm, gap: 4 },
  corrBon:     { backgroundColor: '#E8F8EE' },
  corrMauvais: { backgroundColor: '#FDEDEC' },
  corrQ:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textDark },
  corrA:       { fontFamily: FontFamily.bold, fontSize: FontSize.sm },
  corrVotre:   { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  closeBtn:    { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxxl },
  closeBtnText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxl, overflow: 'hidden', gap: Spacing.md },
  circle1:{ position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2:{ position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  headerTitre: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  headerSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  statsRow:    { flexDirection: 'row', alignItems: 'center' },
  stat:        { flex: 1, alignItems: 'center' },
  statVal:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  statLabel:   { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.6)' },
  statDiv:     { width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.15)' },
  loginBanner: { margin: Spacing.lg, backgroundColor: Colors.primary + '10', borderRadius: Radius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: Colors.primary + '25' },
  loginBannerText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, flex: 1 },
  loginBannerLink: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },
  section:      { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },
});