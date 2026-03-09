import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, TextInput, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_BIBLIOTHEQUE } from '../../mock';
import { useAuthStore } from '../../store/authStore';

type Filtre = 'Tous' | 'Bible' | 'Livre' | 'Cours' | 'Cantiques';

const FILTRES: Filtre[] = ['Tous', 'Bible', 'Livre', 'Cours', 'Cantiques'];

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  'Bible':     { bg: '#EBF5FB', color: '#2980B9' },
  'Livre':     { bg: '#F5EEF8', color: '#8E44AD' },
  'Cours':     { bg: Colors.primary + '15', color: Colors.primary },
  'Cantiques': { bg: '#FDF3E3', color: Colors.warning },
};

const DocCard = ({ item, onPress }: {
  item: typeof MOCK_BIBLIOTHEQUE[0];
  onPress: () => void;
}) => {
  const tc = TYPE_COLORS[item.type] ?? { bg: Colors.border, color: Colors.textLight };
  return (
    <TouchableOpacity style={dc.card} onPress={onPress} activeOpacity={0.82}>
      <View style={dc.emojiBox}>
        <Text style={dc.emoji}>{item.emoji}</Text>
      </View>
      <View style={dc.content}>
        <View style={dc.topRow}>
          <View style={[dc.typeBadge, { backgroundColor: tc.bg }]}>
            <Text style={[dc.typeText, { color: tc.color }]}>{item.type}</Text>
          </View>
          {item.gratuit
            ? <Text style={dc.gratuit}>✅ Gratuit</Text>
            : <Text style={dc.locked}>🔒 Membre</Text>
          }
        </View>
        <Text style={dc.titre} numberOfLines={2}>{item.titre}</Text>
        <Text style={dc.auteur}>{item.auteur}</Text>
        <Text style={dc.pages}>{item.pages} pages</Text>
      </View>
    </TouchableOpacity>
  );
};

const DetailModal = ({ item, visible, onClose, isLogged, onLogin }: {
  item: typeof MOCK_BIBLIOTHEQUE[0] | null;
  visible: boolean;
  onClose: () => void;
  isLogged: boolean;
  onLogin: () => void;
}) => {
  if (!item) return null;
  const tc = TYPE_COLORS[item.type] ?? { bg: Colors.border, color: Colors.textLight };
  const peutAcceder = item.gratuit || isLogged;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={dm.overlay}>
        <View style={dm.sheet}>
          <View style={dm.handle} />
          <View style={dm.header}>
            <Text style={dm.emoji}>{item.emoji}</Text>
            <View style={dm.headerInfo}>
              <View style={[dm.typeBadge, { backgroundColor: tc.bg }]}>
                <Text style={[dm.typeText, { color: tc.color }]}>{item.type}</Text>
              </View>
              <Text style={dm.titre}>{item.titre}</Text>
              <Text style={dm.auteur}>Par {item.auteur}</Text>
            </View>
          </View>

          <Text style={dm.description}>{item.description}</Text>

          <View style={dm.metaRow}>
            <View style={dm.metaItem}>
              <Text style={dm.metaVal}>{item.pages}</Text>
              <Text style={dm.metaLabel}>Pages</Text>
            </View>
            <View style={dm.metaDivider} />
            <View style={dm.metaItem}>
              <Text style={dm.metaVal}>{item.gratuit ? 'Gratuit' : 'Membre'}</Text>
              <Text style={dm.metaLabel}>Accès</Text>
            </View>
            <View style={dm.metaDivider} />
            <View style={dm.metaItem}>
              <Text style={dm.metaVal}>{item.type}</Text>
              <Text style={dm.metaLabel}>Type</Text>
            </View>
          </View>

          {peutAcceder ? (
            <TouchableOpacity style={dm.btnLire} onPress={onClose} activeOpacity={0.85}>
              <Text style={dm.btnLireText}>📖  Lire le document</Text>
            </TouchableOpacity>
          ) : (
            <View style={dm.lockBox}>
              <Text style={dm.lockEmoji}>🔒</Text>
              <Text style={dm.lockText}>Ce document est réservé aux membres actifs</Text>
              <TouchableOpacity style={dm.btnLogin} onPress={onLogin} activeOpacity={0.85}>
                <Text style={dm.btnLoginText}>Se connecter pour accéder</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={dm.btnClose} onPress={onClose}>
            <Text style={dm.btnCloseText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export const BibliothequeScreen = () => {
  const navigation = useNavigation<any>();
  const { isLogged } = useAuthStore();
  const [filtre,   setFiltre]   = useState<Filtre>('Tous');
  const [search,   setSearch]   = useState('');
  const [selected, setSelected] = useState<typeof MOCK_BIBLIOTHEQUE[0] | null>(null);

  const filtered = MOCK_BIBLIOTHEQUE.filter(item => {
    const matchFiltre = filtre === 'Tous' || item.type === filtre;
    const matchSearch = !search || item.titre.toLowerCase().includes(search.toLowerCase());
    return matchFiltre && matchSearch;
  });

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.circle1} /><View style={s.circle2} />
          <Text style={s.headerTitre}>📚 Bibliothèque</Text>
          <Text style={s.headerSub}>Documents, livres et ressources spirituelles</Text>
          {/* Barre de recherche */}
          <View style={s.searchBar}>
            <Text style={s.searchIcon}>🔍</Text>
            <TextInput
              style={s.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Rechercher un document..."
              placeholderTextColor={Colors.textLight}
            />
          </View>
        </View>

        {/* Filtres */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filtresScroll} contentContainerStyle={s.filtresContent}>
          {FILTRES.map(f => (
            <TouchableOpacity
              key={f}
              style={[s.filtreBtn, filtre === f && s.filtreBtnActive]}
              onPress={() => setFiltre(f)}
            >
              <Text style={[s.filtreBtnText, filtre === f && s.filtreBtnTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Résultats */}
        <View style={s.section}>
          <Text style={s.count}>{filtered.length} document{filtered.length > 1 ? 's' : ''}</Text>
          {filtered.map(item => (
            <DocCard key={item.id} item={item} onPress={() => setSelected(item)} />
          ))}
          {filtered.length === 0 && (
            <View style={s.empty}>
              <Text style={s.emptyEmoji}>📭</Text>
              <Text style={s.emptyText}>Aucun document trouvé</Text>
            </View>
          )}
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>

      <DetailModal
        item={selected}
        visible={!!selected}
        onClose={() => setSelected(null)}
        isLogged={isLogged}
        onLogin={() => { setSelected(null); navigation.navigate('Auth'); }}
      />
    </SafeAreaView>
  );
};

const dc = StyleSheet.create({
  card:     { flexDirection: 'row', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.sm },
  emojiBox: { width: 56, height: 56, borderRadius: Radius.md, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  emoji:    { fontSize: 28 },
  content:  { flex: 1, gap: Spacing.xxs },
  topRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  typeBadge:{ borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  typeText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  gratuit:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.success },
  locked:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.textLight },
  titre:    { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  auteur:   { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMedium },
  pages:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
});

const dm = StyleSheet.create({
  overlay:   { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:     { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md },
  handle:    { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  header:    { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  emoji:     { fontSize: 40, width: 56, textAlign: 'center' },
  headerInfo:{ flex: 1, gap: Spacing.xs },
  typeBadge: { alignSelf: 'flex-start', borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  typeText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  titre:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  auteur:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  description:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 22 },
  metaRow:   { flexDirection: 'row', backgroundColor: Colors.bg, borderRadius: Radius.lg, padding: Spacing.md },
  metaItem:  { flex: 1, alignItems: 'center', gap: 2 },
  metaVal:   { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  metaLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  metaDivider:{ width: 1, backgroundColor: Colors.border },
  btnLire:   { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  btnLireText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  lockBox:   { backgroundColor: '#FDEDEC', borderRadius: Radius.lg, padding: Spacing.lg, alignItems: 'center', gap: Spacing.sm, borderWidth: 1, borderColor: Colors.error + '33' },
  lockEmoji: { fontSize: 32 },
  lockText:  { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textMedium, textAlign: 'center' },
  btnLogin:  { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.xl },
  btnLoginText:{ fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },
  btnClose:  { borderWidth: 2, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  btnCloseText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  header: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxl, overflow: 'hidden', gap: Spacing.md },
  circle1:{ position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2:{ position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  headerTitre:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  headerSub:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  searchBar:    { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: Radius.md, paddingHorizontal: Spacing.md, gap: Spacing.sm },
  searchIcon:   { fontSize: 16 },
  searchInput:  { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.white, paddingVertical: Spacing.sm },
  filtresScroll:   { flexGrow: 0 },
  filtresContent:  { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, gap: Spacing.sm },
  filtreBtn:       { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.round, paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md, backgroundColor: Colors.surface },
  filtreBtnActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  filtreBtnText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  filtreBtnTextActive: { color: Colors.primary },
  section:  { paddingHorizontal: Spacing.lg },
  count:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, marginBottom: Spacing.md },
  empty:    { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md },
  emptyEmoji: { fontSize: 48 },
  emptyText:  { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
});