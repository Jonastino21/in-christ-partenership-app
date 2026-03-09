import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, TextInput,
  Modal, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES, MOCK_FORUM, MOCK_FAQ } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { formatDateCourte } from '../../utils/format';

type Tab = 'actualites' | 'forum' | 'faq';

const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  'Méditation': { bg: '#EBF5FB', color: '#2980B9' },
  'Prière':     { bg: '#F5EEF8', color: '#8E44AD' },
  'Témoignage': { bg: '#E8F8EE', color: Colors.success },
  'YMS':        { bg: Colors.primary + '15', color: Colors.primary },
};

// ── Onglets ───────────────────────────────────────────────
const TabBar = ({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) => {
  const tabs: { key: Tab; label: string; emoji: string }[] = [
    { key: 'actualites', label: 'Actualités', emoji: '📰' },
    { key: 'forum',      label: 'Forum',      emoji: '💬' },
    { key: 'faq',        label: 'FAQ',        emoji: '❓' },
  ];
  return (
    <View style={tb.container}>
      {tabs.map(t => (
        <TouchableOpacity
          key={t.key}
          style={[tb.tab, active === t.key && tb.tabActive]}
          onPress={() => onChange(t.key)}
          activeOpacity={0.8}
        >
          <Text style={tb.emoji}>{t.emoji}</Text>
          <Text style={[tb.label, active === t.key && tb.labelActive]}>{t.label}</Text>
          {active === t.key && <View style={tb.indicator} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ── Actualité Card ────────────────────────────────────────
const ActuCard = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <View style={[ac.card, { backgroundColor: item.color }]}>
    <View style={ac.iconBox}><Text style={ac.icon}>{item.emoji}</Text></View>
    <View style={ac.content}>
      <Text style={ac.titre} numberOfLines={2}>{item.titre}</Text>
      <Text style={ac.contenu} numberOfLines={3}>{item.contenu}</Text>
      <Text style={[ac.date, { color: item.dateColor }]}>{formatDateCourte(item.date)}</Text>
    </View>
  </View>
);

// ── Forum Post Card ───────────────────────────────────────
const ForumCard = ({ item, onPress }: { item: typeof MOCK_FORUM[0]; onPress: () => void }) => {
  const tagStyle = TAG_COLORS[item.tag] ?? { bg: Colors.border, color: Colors.textLight };
  return (
    <TouchableOpacity style={fc.card} onPress={onPress} activeOpacity={0.82}>
      <View style={fc.top}>
        <View style={fc.avatarRow}>
          <View style={fc.avatar}>
            <Text style={fc.avatarText}>{item.avatar}</Text>
          </View>
          <View style={fc.authorInfo}>
            <Text style={fc.auteur}>{item.auteur}</Text>
            <Text style={fc.date}>{formatDateCourte(item.date)}</Text>
          </View>
          <View style={[fc.tag, { backgroundColor: tagStyle.bg }]}>
            <Text style={[fc.tagText, { color: tagStyle.color }]}>{item.tag}</Text>
          </View>
        </View>
        <Text style={fc.titre} numberOfLines={2}>{item.titre}</Text>
        <Text style={fc.contenu} numberOfLines={2}>{item.contenu}</Text>
      </View>
      <View style={fc.bottom}>
        <Text style={fc.meta}>💬 {item.replies} réponses</Text>
        <Text style={fc.meta}>❤️ {item.likes} j'aime</Text>
      </View>
    </TouchableOpacity>
  );
};

// ── FAQ Item ──────────────────────────────────────────────
const FaqItem = ({ item }: { item: typeof MOCK_FAQ[0] }) => {
  const [open, setOpen] = useState(false);
  return (
    <View style={fi.container}>
      <TouchableOpacity style={fi.header} onPress={() => setOpen(v => !v)} activeOpacity={0.8}>
        <Text style={fi.question} numberOfLines={open ? undefined : 2}>{item.question}</Text>
        <Text style={fi.chevron}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {open && (
        <View style={fi.body}>
          <Text style={fi.reponse}>{item.reponse}</Text>
        </View>
      )}
    </View>
  );
};

// ── Modal nouveau post ────────────────────────────────────
const NouveauPostModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
  const [titre,   setTitre]   = useState('');
  const [contenu, setContenu] = useState('');
  const [tag,     setTag]     = useState('Méditation');
  const [loading, setLoading] = useState(false);

  const tags = Object.keys(TAG_COLORS);

  const handlePost = async () => {
    if (!titre.trim() || !contenu.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setTitre('');
    setContenu('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={np.overlay}>
          <View style={np.sheet}>
            <View style={np.handle} />
            <Text style={np.titre}>✏️ Nouveau post</Text>

            {/* Tags */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={np.tagsScroll}>
              <View style={np.tagsRow}>
                {tags.map(t => (
                  <TouchableOpacity
                    key={t}
                    style={[np.tagBtn, tag === t && { backgroundColor: TAG_COLORS[t].bg, borderColor: TAG_COLORS[t].color }]}
                    onPress={() => setTag(t)}
                  >
                    <Text style={[np.tagBtnText, tag === t && { color: TAG_COLORS[t].color }]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <TextInput
              style={np.inputTitre}
              value={titre}
              onChangeText={setTitre}
              placeholder="Titre de votre post..."
              placeholderTextColor={Colors.textLight}
              multiline={false}
            />
            <TextInput
              style={np.inputContenu}
              value={contenu}
              onChangeText={setContenu}
              placeholder="Partagez votre témoignage, demande de prière ou réflexion..."
              placeholderTextColor={Colors.textLight}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />

            <View style={np.actions}>
              <TouchableOpacity style={np.cancelBtn} onPress={onClose}>
                <Text style={np.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[np.postBtn, (!titre.trim() || !contenu.trim()) && np.postBtnDisabled]}
                onPress={handlePost}
                disabled={loading || !titre.trim() || !contenu.trim()}
              >
                <Text style={np.postBtnText}>{loading ? 'Publication...' : 'Publier'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

// ── Écran principal ───────────────────────────────────────
export const CommunauteScreen = () => {
  const { isLogged } = useAuthStore();
  const navigation   = useNavigation<any>();
  const [activeTab,    setActiveTab]    = useState<Tab>('actualites');
  const [showModal,    setShowModal]    = useState(false);
  const [selectedPost, setSelectedPost] = useState<typeof MOCK_FORUM[0] | null>(null);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      {/* Header */}
      <View style={s.header}>
        <View style={s.circle1} /><View style={s.circle2} />
        <Text style={s.headerTitre}>💬 Communauté</Text>
        <Text style={s.headerSub}>Family in Christ · Madagascar</Text>
      </View>

      {/* Onglets */}
      <TabBar active={activeTab} onChange={setActiveTab} />

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Actualités ── */}
        {activeTab === 'actualites' && (
          <View style={s.section}>
            {MOCK_ACTUALITES.map(item => <ActuCard key={item.id} item={item} />)}
          </View>
        )}

        {/* ── Forum ── */}
        {activeTab === 'forum' && (
          <View style={s.section}>
            {isLogged && (
              <TouchableOpacity style={s.newPostBtn} onPress={() => setShowModal(true)} activeOpacity={0.85}>
                <Text style={s.newPostBtnText}>✏️  Nouveau post</Text>
              </TouchableOpacity>
            )}
            {!isLogged && (
              <View style={s.loginPrompt}>
                <Text style={s.loginPromptText}>Connectez-vous pour participer au forum</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
                  <Text style={s.loginPromptLink}>Se connecter →</Text>
                </TouchableOpacity>
              </View>
            )}
            {MOCK_FORUM.map(item => (
              <ForumCard key={item.id} item={item} onPress={() => setSelectedPost(item)} />
            ))}
          </View>
        )}

        {/* ── FAQ ── */}
        {activeTab === 'faq' && (
          <View style={s.section}>
            <Text style={s.faqIntro}>
              Trouvez les réponses aux questions les plus fréquentes sur Family in Christ.
            </Text>
            {MOCK_FAQ.map(item => <FaqItem key={item.id} item={item} />)}
          </View>
        )}

        <View style={{ height: Spacing.huge }} />
      </ScrollView>

      {/* Modal nouveau post */}
      <NouveauPostModal visible={showModal} onClose={() => setShowModal(false)} />

      {/* Modal détail post */}
      <Modal visible={!!selectedPost} transparent animationType="slide">
        <View style={pd.overlay}>
          <View style={pd.sheet}>
            <View style={pd.handle} />
            {selectedPost && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={pd.header}>
                  <View style={pd.avatarRow}>
                    <View style={pd.avatar}>
                      <Text style={pd.avatarText}>{selectedPost.avatar}</Text>
                    </View>
                    <View>
                      <Text style={pd.auteur}>{selectedPost.auteur}</Text>
                      <Text style={pd.date}>{formatDateCourte(selectedPost.date)}</Text>
                    </View>
                  </View>
                  <Text style={pd.titre}>{selectedPost.titre}</Text>
                  <Text style={pd.contenu}>{selectedPost.contenu}</Text>
                  <View style={pd.statsRow}>
                    <Text style={pd.stat}>💬 {selectedPost.replies} réponses</Text>
                    <Text style={pd.stat}>❤️ {selectedPost.likes} j'aime</Text>
                  </View>
                </View>
                <View style={pd.reponseSection}>
                  <Text style={pd.reponseTitre}>Réponses</Text>
                  <View style={pd.emptyReponse}>
                    <Text style={pd.emptyText}>Les réponses seront disponibles prochainement</Text>
                  </View>
                </View>
              </ScrollView>
            )}
            <TouchableOpacity style={pd.closeBtn} onPress={() => setSelectedPost(null)}>
              <Text style={pd.closeBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const tb = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border },
  tab:       { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: Spacing.md, position: 'relative' },
  tabActive: { },
  emoji:     { fontSize: 14 },
  label:     { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.textLight },
  labelActive:{ color: Colors.primary, fontFamily: FontFamily.bold },
  indicator: { position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 2, backgroundColor: Colors.primary, borderRadius: 1 },
});

const ac = StyleSheet.create({
  card:    { flexDirection: 'row', gap: Spacing.md, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  iconBox: { width: 44, height: 44, borderRadius: Radius.md, backgroundColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  icon:    { fontSize: 22 },
  content: { flex: 1, gap: Spacing.xxs },
  titre:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  contenu: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 18 },
  date:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, marginTop: Spacing.xxs },
});

const fc = StyleSheet.create({
  card:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.sm, overflow: 'hidden', ...Shadow.sm },
  top:        { padding: Spacing.md, gap: Spacing.sm },
  avatarRow:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  avatar:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },
  authorInfo: { flex: 1 },
  auteur:     { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textDark },
  date:       { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  tag:        { borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  tagText:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  titre:      { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 22 },
  contenu:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 18 },
  bottom:     { flexDirection: 'row', gap: Spacing.lg, padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.bg },
  meta:       { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
});

const fi = StyleSheet.create({
  container: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.sm, overflow: 'hidden', ...Shadow.sm },
  header:    { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  question:  { flex: 1, fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 22 },
  chevron:   { fontSize: 12, color: Colors.textLight, marginTop: 4 },
  body:      { padding: Spacing.md, paddingTop: 0, borderTopWidth: 1, borderTopColor: Colors.border },
  reponse:   { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 22 },
});

const np = StyleSheet.create({
  overlay:     { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:       { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md, maxHeight: '85%' },
  handle:      { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: Spacing.sm },
  titre:       { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  tagsScroll:  { flexGrow: 0 },
  tagsRow:     { flexDirection: 'row', gap: Spacing.sm, paddingVertical: Spacing.xs },
  tagBtn:      { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.round, paddingVertical: 6, paddingHorizontal: Spacing.md },
  tagBtnText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  inputTitre:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, backgroundColor: Colors.bg },
  inputContenu:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textDark, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, backgroundColor: Colors.bg, minHeight: 120 },
  actions:     { flexDirection: 'row', gap: Spacing.md },
  cancelBtn:   { flex: 1, borderWidth: 2, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  cancelText:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
  postBtn:     { flex: 2, backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  postBtnDisabled: { opacity: 0.45 },
  postBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const pd = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:        { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '85%', gap: Spacing.md },
  handle:       { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  header:       { gap: Spacing.md },
  avatarRow:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar:       { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  auteur:       { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  date:         { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  titre:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark, lineHeight: 28 },
  contenu:      { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 24 },
  statsRow:     { flexDirection: 'row', gap: Spacing.lg },
  stat:         { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  reponseSection: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.lg, gap: Spacing.sm },
  reponseTitre: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  emptyReponse: { alignItems: 'center', padding: Spacing.xl },
  emptyText:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, textAlign: 'center' },
  closeBtn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.sm },
  closeBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxl, overflow: 'hidden', gap: Spacing.xs },
  circle1:{ position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2:{ position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  headerTitre: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  headerSub:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },

  section:      { padding: Spacing.lg, gap: Spacing.xs },
  newPostBtn:   { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginBottom: Spacing.md, ...Shadow.sm },
  newPostBtnText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  loginPrompt:  { backgroundColor: Colors.primary + '10', borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.primary + '25' },
  loginPromptText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium },
  loginPromptLink: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },
  faqIntro:     { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, marginBottom: Spacing.md, lineHeight: 22 },
});