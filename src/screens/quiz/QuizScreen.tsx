import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_QUIZ, MOCK_QUESTIONS } from '../../mock';
import { useAuthStore } from '../../store/authStore';

type Question = { id: number; texte: string; options: string[]; correctIndex: number };

const DIFF_CFG: Record<string, { color: string; bg: string; icon: keyof typeof MaterialIcons.glyphMap }> = {
  'Débutant':    { color: Colors.success, bg: Colors.successLight, icon: 'signal-cellular-alt-1-bar' },
  'Intermédiaire':{ color: Colors.warning, bg: Colors.warningLight, icon: 'signal-cellular-alt-2-bar' },
  'Avancé':      { color: Colors.error,   bg: Colors.errorLight,   icon: 'signal-cellular-alt' },
};

// ── Quiz Card ─────────────────────────────────────────────
const QuizCard = ({ item, onPress }: { item: typeof MOCK_QUIZ[0]; onPress: () => void }) => {
  const diff = DIFF_CFG[item.difficulte] ?? DIFF_CFG['Intermédiaire'];
  return (
    <TouchableOpacity style={qc.card} onPress={onPress} activeOpacity={0.85}>
      <View style={qc.left}>
        <View style={qc.numBox}>
          <Text style={qc.num}>{String(item.id).padStart(2, '0')}</Text>
        </View>
      </View>
      <View style={qc.content}>
        <Text style={[qc.titre, !item.gratuit && { color: Colors.textLight }]} numberOfLines={2}>
          {item.titre}
        </Text>
        <View style={qc.meta}>
          <View style={[qc.diffBadge, { backgroundColor: diff.bg }]}>
            <MaterialIcons name={diff.icon} size={11} color={diff.color} />
            <Text style={[qc.diffText, { color: diff.color }]}>{item.difficulte}</Text>
          </View>
          <Text style={qc.sep}>·</Text>
          <MaterialIcons name="help-outline" size={12} color={Colors.textXLight} />
          <Text style={qc.questions}>{item.questions} questions</Text>
        </View>
      </View>
      {item.gratuit
        ? <MaterialIcons name="play-circle" size={32} color={Colors.primary} />
        : <View style={qc.lockBox}>
            <MaterialIcons name="lock" size={16} color={Colors.textLight} />
          </View>
      }
    </TouchableOpacity>
  );
};

// ── Quiz Player ───────────────────────────────────────────
const QuizPlayer = ({ quizId, titre, onClose }: {
  quizId: number; titre: string; onClose: () => void;
}) => {
  const questions: Question[] = MOCK_QUESTIONS[quizId] ?? MOCK_QUESTIONS[1];
  const [idx,      setIdx]      = useState(0);
  const [reponses, setReponses] = useState<Record<number, number>>({});
  const [termine,  setTermine]  = useState(false);

  const question        = questions[idx];
  const reponseChoisie  = reponses[idx];
  const estDerniere     = idx === questions.length - 1;
  const progression     = (idx + 1) / questions.length;

  const handleReponse = (i: number) => setReponses(r => ({ ...r, [idx]: i }));
  const suivant = () => estDerniere ? setTermine(true) : setIdx(v => v + 1);

  const score = () => {
    let b = 0;
    questions.forEach((q, i) => { if (reponses[i] === q.correctIndex) b++; });
    return b;
  };

  // ── Résultat ──
  if (termine) {
    const bonnes = score();
    const pct    = Math.round((bonnes / questions.length) * 100);
    const succes = pct >= 60;
    return (
      <View style={qp.resultWrap}>
        <View style={[qp.resultHeader, { backgroundColor: succes ? Colors.success : Colors.warning }]}>
          <MaterialIcons name={succes ? 'emoji-events' : 'menu-book'} size={48} color={Colors.white} />
          <Text style={qp.resultPct}>{pct}%</Text>
          <Text style={qp.resultLabel}>{succes ? 'Excellent !' : 'Continuez à réviser'}</Text>
          <Text style={qp.resultSub}>{bonnes}/{questions.length} bonnes réponses</Text>
        </View>
        <ScrollView style={qp.corrScroll} showsVerticalScrollIndicator={false}>
          <View style={qp.corrContent}>
            <Text style={qp.corrTitre}>Correction</Text>
            {questions.map((q, i) => {
              const choisi = reponses[i];
              const bon    = choisi === q.correctIndex;
              return (
                <View key={i} style={[qp.corrRow, { borderLeftColor: bon ? Colors.success : Colors.error }]}>
                  <Text style={qp.corrQ}>{i + 1}. {q.texte}</Text>
                  <View style={qp.corrARow}>
                    <MaterialIcons name={bon ? 'check-circle' : 'cancel'} size={14} color={bon ? Colors.success : Colors.error} />
                    <Text style={[qp.corrA, { color: bon ? Colors.success : Colors.error }]}>
                      {q.options[q.correctIndex]}
                    </Text>
                  </View>
                  {!bon && choisi !== undefined && (
                    <Text style={qp.corrVotre}>Votre réponse : {q.options[choisi]}</Text>
                  )}
                </View>
              );
            })}
          </View>
        </ScrollView>
        <View style={qp.resultFooter}>
          <TouchableOpacity style={qp.closeBtn} onPress={onClose} activeOpacity={0.85}>
            <Text style={qp.closeBtnText}>Terminer</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Questions ──
  return (
    <View style={qp.container}>
      <View style={qp.header}>
        <TouchableOpacity onPress={onClose} style={qp.quitBtn} activeOpacity={0.7}>
          <MaterialIcons name="close" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={qp.headerTitre} numberOfLines={1}>{titre}</Text>
        <Text style={qp.counter}>{idx + 1}/{questions.length}</Text>
      </View>
      <View style={qp.progressTrack}>
        <View style={[qp.progressFill, { width: `${progression * 100}%` as any }]} />
      </View>

      <ScrollView style={qp.scroll} contentContainerStyle={qp.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={qp.questionCard}>
          <Text style={qp.questionLabel}>Question {idx + 1}</Text>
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
                activeOpacity={0.78}
              >
                <View style={[qp.optLetter, choisi && qp.optLetterChoisi]}>
                  <Text style={[qp.optLetterText, choisi && { color: Colors.white }]}>
                    {['A', 'B', 'C', 'D'][i]}
                  </Text>
                </View>
                <Text style={[qp.optText, choisi && { color: Colors.primary }]}>{opt}</Text>
                {choisi && <MaterialIcons name="check-circle" size={20} color={Colors.primary} />}
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[qp.nextBtn, reponseChoisie === undefined && qp.nextBtnDisabled]}
          onPress={suivant}
          disabled={reponseChoisie === undefined}
          activeOpacity={0.85}
        >
          <Text style={qp.nextBtnText}>{estDerniere ? 'Voir le résultat' : 'Question suivante'}</Text>
          <MaterialIcons name={estDerniere ? 'emoji-events' : 'arrow-forward'} size={18} color={reponseChoisie !== undefined ? Colors.primaryDark : Colors.textLight} />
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
    if (!quiz.gratuit && !isLogged) { navigation.navigate('Auth'); return; }
    setActiveQuiz({ id: quiz.id, titre: quiz.titre });
  };

  const gratuits = MOCK_QUIZ.filter(q => q.gratuit).length;
  const totalQ   = MOCK_QUIZ.reduce((t, q) => t + q.questions, 0);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      <View style={s.headerBar}>
        <Text style={s.headerTitle}>Quiz Bibliques</Text>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.content}>

          {/* Stats card */}
          <View style={s.statsCard}>
            <View style={s.statItem}>
              <Text style={s.statVal}>{MOCK_QUIZ.length}</Text>
              <Text style={s.statLabel}>Quiz</Text>
            </View>
            <View style={s.statDiv} />
            <View style={s.statItem}>
              <Text style={s.statVal}>{totalQ}</Text>
              <Text style={s.statLabel}>Questions</Text>
            </View>
            <View style={s.statDiv} />
            <View style={s.statItem}>
              <Text style={[s.statVal, { color: Colors.success }]}>{gratuits}</Text>
              <Text style={s.statLabel}>Gratuits</Text>
            </View>
          </View>

          {/* Banner connecté */}
          {!isLogged && (
            <View style={s.loginBanner}>
              <MaterialIcons name="lock-outline" size={18} color={Colors.primary} />
              <Text style={s.loginBannerText}>Connectez-vous pour accéder à tous les quiz</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
                <Text style={s.loginBannerLink}>Connexion</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Liste */}
          <View style={s.listCard}>
            {MOCK_QUIZ.map((quiz, i, arr) => (
              <View key={quiz.id}>
                <QuizCard item={quiz} onPress={() => handleQuizPress(quiz)} />
                {i < arr.length - 1 && <View style={s.sep} />}
              </View>
            ))}
          </View>

        </View>
        <View style={{ height: 98 }} />
      </ScrollView>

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
  card:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  left:     { flexShrink: 0 },
  numBox:   { width: 40, height: 40, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  num:      { fontFamily: FontFamily.extraBold, fontSize: FontSize.sm, color: Colors.primary },
  content:  { flex: 1, gap: 5 },
  titre:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 20 },
  meta:     { flexDirection: 'row', alignItems: 'center', gap: 4 },
  diffBadge:{ flexDirection: 'row', alignItems: 'center', gap: 3, borderRadius: Radius.round, paddingVertical: 2, paddingHorizontal: Spacing.sm },
  diffText: { fontFamily: FontFamily.semiBold, fontSize: 11 },
  sep:      { color: Colors.border, fontSize: FontSize.sm },
  questions:{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  lockBox:  { width: 32, height: 32, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
});

// ── Styles QuizPlayer ─────────────────────────────────────
const qp = StyleSheet.create({
  container:    { flex: 1 },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  quitBtn:      { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  headerTitre:  { flex: 1, fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white, textAlign: 'center', marginHorizontal: Spacing.sm },
  counter:      { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.gold },
  progressTrack:{ height: 3, backgroundColor: 'rgba(0,0,0,0.08)' },
  progressFill: { height: '100%', backgroundColor: Colors.gold },
  scroll:        { flex: 1 },
  scrollContent: { padding: Spacing.lg, gap: Spacing.lg },
  questionCard:  { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.sm, ...Shadow.md },
  questionLabel: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 1 },
  questionTexte: { fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: Colors.white, lineHeight: 28 },
  options:       { gap: Spacing.sm },
  option:        { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1.5, borderColor: Colors.border, padding: Spacing.md, ...Shadow.xs },
  optionChoisi:  { borderColor: Colors.primary, backgroundColor: Colors.primary + '08' },
  optLetter:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  optLetterChoisi:{ backgroundColor: Colors.primary },
  optLetterText: { fontFamily: FontFamily.extraBold, fontSize: FontSize.sm, color: Colors.textMedium },
  optText:       { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  nextBtn:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md },
  nextBtnDisabled:{ backgroundColor: Colors.border },
  nextBtnText:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
  // Résultat
  resultWrap:    { flex: 1 },
  resultHeader:  { alignItems: 'center', padding: Spacing.xxxl, gap: Spacing.sm },
  resultPct:     { fontFamily: FontFamily.extraBold, fontSize: 64, color: Colors.white },
  resultLabel:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  resultSub:     { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.8)' },
  corrScroll:    { flex: 1 },
  corrContent:   { padding: Spacing.lg, gap: Spacing.sm },
  corrTitre:     { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.xs },
  corrRow:       { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderLeftWidth: 3, padding: Spacing.md, gap: 4, ...Shadow.xs },
  corrQ:         { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textDark, lineHeight: 20 },
  corrARow:      { flexDirection: 'row', alignItems: 'center', gap: 4 },
  corrA:         { fontFamily: FontFamily.bold, fontSize: FontSize.sm },
  corrVotre:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  resultFooter:  { padding: Spacing.lg },
  closeBtn:      { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  closeBtnText:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.bg },
  scroll:      { flex: 1 },
  headerBar:   { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  headerTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  content:     { padding: Spacing.lg, gap: Spacing.lg },

  statsCard:  { flexDirection: 'row', backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.lg, ...Shadow.md },
  statItem:   { flex: 1, alignItems: 'center', gap: 2 },
  statVal:    { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  statLabel:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.6)' },
  statDiv:    { width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },

  loginBanner:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.infoLight, borderRadius: Radius.lg, padding: Spacing.md, borderLeftWidth: 3, borderLeftColor: Colors.primary },
  loginBannerText: { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.primary },
  loginBannerLink: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },

  listCard: { backgroundColor: Colors.surface, borderRadius: Radius.xxl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  sep:      { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});