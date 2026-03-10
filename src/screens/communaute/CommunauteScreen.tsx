import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, StatusBar, TextInput,
  Modal, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES, MOCK_FORUM, MOCK_FAQ } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { formatDateCourte } from '../../utils/format';

type Tab = 'actualites' | 'forum' | 'faq';

const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  'Méditation': { bg: Colors.infoLight,    color: Colors.info },
  'Prière':     { bg: '#F3E8FF',           color: '#7C3AED' },
  'Témoignage': { bg: Colors.successLight, color: Colors.success },
  'YMS':        { bg: Colors.surfaceAlt,   color: Colors.primary },
};

// ── Tab Bar ───────────────────────────────────────────────
const TabBar = ({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) => {
  const tabs: { key: Tab; icon: keyof typeof MaterialIcons.glyphMap; label: string }[] = [
    { key: 'actualites', icon: 'campaign',   label: 'Actualités' },
    { key: 'forum',      icon: 'forum',      label: 'Forum' },
    { key: 'faq',        icon: 'help-outline',label: 'FAQ' },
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
          <MaterialIcons name={t.icon} size={18} color={active === t.key ? Colors.primary : Colors.textLight} />
          <Text style={[tb.label, active === t.key && tb.labelActive]}>{t.label}</Text>
          {active === t.key && <View style={tb.indicator} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ── Actualité Card avec image ─────────────────────────────
const ActuCard = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <TouchableOpacity style={ac.card} activeOpacity={0.88}>
    <Image source={{ uri: item.image }} style={ac.image} resizeMode="cover" />
    <View style={ac.body}>
      <Text style={ac.date}>{formatDateCourte(item.date).toUpperCase()}</Text>
      <Text style={ac.titre} numberOfLines={2}>{item.titre}</Text>
      <Text style={ac.contenu} numberOfLines={2}>{item.contenu}</Text>
      <View style={ac.footer}>
        <Text style={ac.lire}>Lire la suite</Text>
        <MaterialIcons name="arrow-forward" size={13} color={Colors.primary} />
      </View>
    </View>
  </TouchableOpacity>
);

// ── Forum Card ────────────────────────────────────────────
const ForumCard = ({ item, onPress }: { item: typeof MOCK_FORUM[0]; onPress: () => void }) => {
  const tag = TAG_COLORS[item.tag] ?? { bg: Colors.border, color: Colors.textLight };
  return (
    <TouchableOpacity style={fc.card} onPress={onPress} activeOpacity={0.85}>
      <View style={fc.top}>
        <View style={fc.authorRow}>
          <View style={fc.avatar}>
            <Text style={fc.avatarText}>{item.avatar}</Text>
          </View>
          <View style={fc.authorInfo}>
            <Text style={fc.auteur}>{item.auteur}</Text>
            <Text style={fc.date}>{formatDateCourte(item.date)}</Text>
          </View>
          <View style={[fc.tag, { backgroundColor: tag.bg }]}>
            <Text style={[fc.tagText, { color: tag.color }]}>{item.tag}</Text>
          </View>
        </View>
        <Text style={fc.titre} numberOfLines={2}>{item.titre}</Text>
        <Text style={fc.contenu} numberOfLines={2}>{item.contenu}</Text>
      </View>
      <View style={fc.footer}>
        <View style={fc.stat}>
          <MaterialIcons name="chat-bubble-outline" size={14} color={Colors.textLight} />
          <Text style={fc.statText}>{item.replies} réponses</Text>
        </View>
        <View style={fc.stat}>
          <MaterialIcons name="favorite-border" size={14} color={Colors.textLight} />
          <Text style={fc.statText}>{item.likes}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ── FAQ Item accordéon ────────────────────────────────────
const FaqItem = ({ item, isOpen, onToggle, isLast }: {
  item: typeof MOCK_FAQ[0];
  isOpen: boolean; onToggle: () => void; isLast: boolean;
}) => (
  <>
    <TouchableOpacity style={fi.header} onPress={onToggle} activeOpacity={0.8}>
      <Text style={fi.question} numberOfLines={isOpen ? undefined : 2}>{item.question}</Text>
      <MaterialIcons name={isOpen ? 'expand-less' : 'expand-more'} size={22} color={Colors.textLight} />
    </TouchableOpacity>
    {isOpen && (
      <View style={fi.body}>
        <Text style={fi.reponse}>{item.reponse}</Text>
      </View>
    )}
    {!isLast && <View style={fi.sep} />}
  </>
);

// ── Modal nouveau post ────────────────────────────────────
const NouveauPostModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
  const [titre,   setTitre]   = useState('');
  const [contenu, setContenu] = useState('');
  const [tag,     setTag]     = useState('Méditation');
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    if (!titre.trim() || !contenu.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setTitre(''); setContenu('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={np.overlay}>
          <View style={np.sheet}>
            <View style={np.handle} />
            <Text style={np.titre}>Nouveau post</Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
              <View style={{ flexDirection: 'row', gap: Spacing.sm, paddingVertical: Spacing.xs }}>
                {Object.keys(TAG_COLORS).map(t => (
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
              placeholder="Titre..."
              placeholderTextColor={Colors.textXLight}
            />
            <TextInput
              style={np.inputContenu}
              value={contenu}
              onChangeText={setContenu}
              placeholder="Partagez votre témoignage, demande de prière ou réflexion..."
              placeholderTextColor={Colors.textXLight}
              multiline
              textAlignVertical="top"
            />
            <View style={np.actions}>
              <TouchableOpacity style={np.cancelBtn} onPress={onClose}>
                <Text style={np.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[np.postBtn, (!titre.trim() || !contenu.trim()) && { opacity: 0.45 }]}
                onPress={handlePost}
                disabled={loading || !titre.trim() || !contenu.trim()}
              >
                <MaterialIcons name="send" size={16} color={Colors.white} />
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
  const [openFaq,      setOpenFaq]      = useState<string | null>(null);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={s.headerBar}>
        <Text style={s.headerTitle}>Communauté</Text>
        {isLogged && activeTab === 'forum' && (
          <TouchableOpacity style={s.newBtn} onPress={() => setShowModal(true)} activeOpacity={0.85}>
            <MaterialIcons name="add" size={18} color={Colors.white} />
            <Text style={s.newBtnText}>Post</Text>
          </TouchableOpacity>
        )}
      </View>

      <TabBar active={activeTab} onChange={setActiveTab} />

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Actualités */}
        {activeTab === 'actualites' && (
          <View style={s.section}>
            {MOCK_ACTUALITES.map(item => <ActuCard key={item.id} item={item} />)}
          </View>
        )}

        {/* Forum */}
        {activeTab === 'forum' && (
          <View style={s.section}>
            {!isLogged && (
              <View style={s.loginPrompt}>
                <MaterialIcons name="lock-outline" size={20} color={Colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={s.loginPromptText}>Connectez-vous pour participer au forum</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
                  <Text style={s.loginPromptLink}>Connexion</Text>
                </TouchableOpacity>
              </View>
            )}
            {MOCK_FORUM.map(item => (
              <ForumCard key={item.id} item={item} onPress={() => setSelectedPost(item)} />
            ))}
          </View>
        )}

        {/* FAQ accordéon exclusif */}
        {activeTab === 'faq' && (
          <View style={s.section}>
            <Text style={s.faqIntro}>Questions fréquentes sur Family in Christ Madagascar.</Text>
            <View style={s.faqCard}>
              {MOCK_FAQ.map((item, i, arr) => (
                <FaqItem
                  key={item.id}
                  item={item}
                  isOpen={openFaq === item.id}
                  onToggle={() => setOpenFaq(openFaq === item.id ? null : item.id)}
                  isLast={i === arr.length - 1}
                />
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 98 }} />
      </ScrollView>

      <NouveauPostModal visible={showModal} onClose={() => setShowModal(false)} />

      {/* Modal détail post */}
      <Modal visible={!!selectedPost} transparent animationType="slide">
        <View style={pd.overlay}>
          <View style={pd.sheet}>
            <View style={pd.handle} />
            {selectedPost && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={pd.authorRow}>
                  <View style={pd.avatar}>
                    <Text style={pd.avatarText}>{selectedPost.avatar}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={pd.auteur}>{selectedPost.auteur}</Text>
                    <Text style={pd.date}>{formatDateCourte(selectedPost.date)}</Text>
                  </View>
                  <View style={[pd.tag, { backgroundColor: TAG_COLORS[selectedPost.tag]?.bg ?? Colors.border }]}>
                    <Text style={[pd.tagText, { color: TAG_COLORS[selectedPost.tag]?.color ?? Colors.textLight }]}>
                      {selectedPost.tag}
                    </Text>
                  </View>
                </View>
                <Text style={pd.titre}>{selectedPost.titre}</Text>
                <Text style={pd.contenu}>{selectedPost.contenu}</Text>
                <View style={pd.statsRow}>
                  <View style={pd.stat}>
                    <MaterialIcons name="chat-bubble-outline" size={14} color={Colors.textLight} />
                    <Text style={pd.statText}>{selectedPost.replies} réponses</Text>
                  </View>
                  <View style={pd.stat}>
                    <MaterialIcons name="favorite-border" size={14} color={Colors.textLight} />
                    <Text style={pd.statText}>{selectedPost.likes}</Text>
                  </View>
                </View>
                <View style={pd.repliesSection}>
                  <Text style={pd.repliesTitle}>Réponses</Text>
                  <View style={pd.emptyBox}>
                    <MaterialIcons name="chat-bubble-outline" size={32} color={Colors.border} />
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
  container:  { flexDirection: 'row', backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border },
  tab:        { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: Spacing.md, position: 'relative' },
  tabActive:  {},
  label:      { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.textLight },
  labelActive:{ fontFamily: FontFamily.bold, color: Colors.primary },
  indicator:  { position: 'absolute', bottom: 0, left: '15%', right: '15%', height: 2, backgroundColor: Colors.primary, borderRadius: 1 },
});

const ac = StyleSheet.create({
  card:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, marginBottom: Spacing.md, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  image:   { width: '100%', height: 170, backgroundColor: Colors.surfaceAlt },
  body:    { padding: Spacing.md, gap: Spacing.xs },
  date:    { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 0.8 },
  titre:   { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, lineHeight: 24 },
  contenu: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, lineHeight: 20 },
  footer:  { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: Spacing.xs },
  lire:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
});

const fc = StyleSheet.create({
  card:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.md, overflow: 'hidden', ...Shadow.sm },
  top:        { padding: Spacing.md, gap: Spacing.sm },
  authorRow:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  avatar:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },
  authorInfo: { flex: 1 },
  auteur:     { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textDark },
  date:       { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  tag:        { borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  tagText:    { fontFamily: FontFamily.semiBold, fontSize: 11 },
  titre:      { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 22 },
  contenu:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 18 },
  footer:     { flexDirection: 'row', gap: Spacing.lg, padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.bg },
  stat:       { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText:   { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
});

const fi = StyleSheet.create({
  header:   { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  question: { flex: 1, fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 22 },
  body:     { paddingHorizontal: Spacing.md, paddingBottom: Spacing.md },
  reponse:  { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 22 },
  sep:      { height: 1, backgroundColor: Colors.border },
});

const np = StyleSheet.create({
  overlay:     { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:       { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md, maxHeight: '85%' },
  handle:      { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: Spacing.xs },
  titre:       { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  tagBtn:      { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.round, paddingVertical: 6, paddingHorizontal: Spacing.md },
  tagBtnText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  inputTitre:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, backgroundColor: Colors.bg },
  inputContenu:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textDark, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md, backgroundColor: Colors.bg, minHeight: 120 },
  actions:     { flexDirection: 'row', gap: Spacing.md },
  cancelBtn:   { flex: 1, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  cancelText:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
  postBtn:     { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md },
  postBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const pd = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:        { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '85%', gap: Spacing.md },
  handle:       { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  authorRow:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  auteur:       { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  date:         { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  tag:          { borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  tagText:      { fontFamily: FontFamily.semiBold, fontSize: 11 },
  titre:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark, lineHeight: 28 },
  contenu:      { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 24 },
  statsRow:     { flexDirection: 'row', gap: Spacing.lg },
  stat:         { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText:     { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  repliesSection:{ borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.lg, gap: Spacing.sm },
  repliesTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  emptyBox:     { alignItems: 'center', padding: Spacing.xl, gap: Spacing.sm },
  emptyText:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, textAlign: 'center' },
  closeBtn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.sm },
  closeBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.bg },
  scroll:      { flex: 1 },
  headerBar:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  headerTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  newBtn:      { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
  newBtnText:  { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },

  section:      { padding: Spacing.lg, gap: Spacing.xs },
  loginPrompt:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.infoLight, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.md, borderLeftWidth: 3, borderLeftColor: Colors.primary },
  loginPromptText: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.primary },
  loginPromptLink: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },
  faqIntro:     { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, marginBottom: Spacing.md, lineHeight: 22 },
  faqCard:      { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
});