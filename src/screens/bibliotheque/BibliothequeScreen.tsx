import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, TextInput, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_BIBLIOTHEQUE } from '../../mock';
import { useAuthStore } from '../../store/authStore';

type Filtre = 'Tous' | 'Bible' | 'Livre' | 'Cours' | 'Cantiques';
const FILTRES: Filtre[] = ['Tous', 'Bible', 'Livre', 'Cours', 'Cantiques'];

const TYPE_CFG: Record<string, {
  icon: keyof typeof MaterialIcons.glyphMap; bg: string; color: string;
}> = {
  Bible:     { icon: 'menu-book',       bg: Colors.infoLight,    color: Colors.info },
  Livre:     { icon: 'auto-stories',    bg: '#F3E8FF',           color: '#7C3AED' },
  Cours:     { icon: 'school',          bg: Colors.surfaceAlt,   color: Colors.primary },
  Cantiques: { icon: 'music-note',      bg: Colors.warningLight, color: Colors.warning },
};

// ── Doc Card ──────────────────────────────────────────────
const DocCard = ({ item, onPress }: {
  item: typeof MOCK_BIBLIOTHEQUE[0]; onPress: () => void;
}) => {
  const tc = TYPE_CFG[item.type] ?? { icon: 'description', bg: Colors.surfaceAlt, color: Colors.textLight };
  return (
    <TouchableOpacity style={dc.card} onPress={onPress} activeOpacity={0.85}>
      <View style={[dc.iconBox, { backgroundColor: tc.bg }]}>
        <MaterialIcons name={tc.icon} size={26} color={tc.color} />
      </View>
      <View style={dc.content}>
        <Text style={dc.titre} numberOfLines={2}>{item.titre}</Text>
        <Text style={dc.auteur}>{item.auteur}</Text>
        <View style={dc.footer}>
          <View style={[dc.typeBadge, { backgroundColor: tc.bg }]}>
            <Text style={[dc.typeText, { color: tc.color }]}>{item.type}</Text>
          </View>
          <View style={dc.pageDot} />
          <Text style={dc.pages}>{item.pages} p.</Text>
        </View>
      </View>
      {item.gratuit
        ? <View style={dc.gratuitBadge}>
            <MaterialIcons name="lock-open" size={12} color={Colors.success} />
            <Text style={dc.gratuitText}>Gratuit</Text>
          </View>
        : <View style={dc.lockBadge}>
            <MaterialIcons name="lock" size={12} color={Colors.textLight} />
          </View>
      }
    </TouchableOpacity>
  );
};

// ── Detail Modal ──────────────────────────────────────────
const DetailModal = ({ item, visible, onClose, isLogged, onLogin }: {
  item: typeof MOCK_BIBLIOTHEQUE[0] | null;
  visible: boolean; onClose: () => void;
  isLogged: boolean; onLogin: () => void;
}) => {
  if (!item) return null;
  const tc = TYPE_CFG[item.type] ?? { icon: 'description', bg: Colors.surfaceAlt, color: Colors.textLight };
  const peutAcceder = item.gratuit || isLogged;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={dm.overlay}>
        <View style={dm.sheet}>
          <View style={dm.handle} />

          <View style={dm.header}>
            <View style={[dm.iconBox, { backgroundColor: tc.bg }]}>
              <MaterialIcons name={tc.icon} size={32} color={tc.color} />
            </View>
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
              <Text style={[dm.metaVal, { color: item.gratuit ? Colors.success : Colors.warning }]}>
                {item.gratuit ? 'Gratuit' : 'Membre'}
              </Text>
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
              <MaterialIcons name="menu-book" size={18} color={Colors.primaryDark} />
              <Text style={dm.btnLireText}>Lire le document</Text>
            </TouchableOpacity>
          ) : (
            <View style={dm.lockBox}>
              <MaterialIcons name="lock" size={28} color={Colors.textLight} />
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

// ── Écran principal ───────────────────────────────────────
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
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={s.headerBar}>
        <Text style={s.headerTitle}>Bibliothèque</Text>
      </View>

      {/* Recherche */}
      <View style={s.searchWrap}>
        <View style={s.searchBar}>
          <MaterialIcons name="search" size={20} color={Colors.textLight} />
          <TextInput
            style={s.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Rechercher un document..."
            placeholderTextColor={Colors.textXLight}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <MaterialIcons name="close" size={18} color={Colors.textLight} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filtres */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filtresScroll} contentContainerStyle={s.filtresContent}>
        {FILTRES.map(f => (
          <TouchableOpacity
            key={f}
            style={[s.filtreBtn, filtre === f && s.filtreBtnActive]}
            onPress={() => setFiltre(f)}
            activeOpacity={0.8}
          >
            {f !== 'Tous' && (
              <MaterialIcons
                name={TYPE_CFG[f]?.icon ?? 'folder'}
                size={13}
                color={filtre === f ? Colors.primary : Colors.textLight}
              />
            )}
            <Text style={[s.filtreBtnText, filtre === f && s.filtreBtnTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.section}>
          <Text style={s.count}>{filtered.length} document{filtered.length > 1 ? 's' : ''}</Text>
          {filtered.map(item => (
            <DocCard key={item.id} item={item} onPress={() => setSelected(item)} />
          ))}
          {filtered.length === 0 && (
            <View style={s.empty}>
              <MaterialIcons name="search-off" size={44} color={Colors.border} />
              <Text style={s.emptyText}>Aucun document trouvé</Text>
            </View>
          )}
        </View>
        <View style={{ height: 98 }} />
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

// ── Styles ────────────────────────────────────────────────
const dc = StyleSheet.create({
  card:        { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.xs },
  iconBox:     { width: 54, height: 54, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:     { flex: 1, gap: 4 },
  titre:       { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 20 },
  auteur:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  footer:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  typeBadge:   { borderRadius: Radius.round, paddingVertical: 2, paddingHorizontal: Spacing.sm },
  typeText:    { fontFamily: FontFamily.semiBold, fontSize: 11 },
  pageDot:     { width: 3, height: 3, borderRadius: 2, backgroundColor: Colors.border },
  pages:       { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  gratuitBadge:{ flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: Colors.successLight, borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm },
  gratuitText: { fontFamily: FontFamily.semiBold, fontSize: 11, color: Colors.success },
  lockBadge:   { width: 30, height: 30, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
});

const dm = StyleSheet.create({
  overlay:    { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:      { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md },
  handle:     { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  header:     { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  iconBox:    { width: 60, height: 60, borderRadius: Radius.xl, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  headerInfo: { flex: 1, gap: Spacing.xs },
  typeBadge:  { alignSelf: 'flex-start', borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  typeText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  titre:      { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark, lineHeight: 26 },
  auteur:     { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  description:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 22 },
  metaRow:    { flexDirection: 'row', backgroundColor: Colors.surfaceAlt, borderRadius: Radius.lg, padding: Spacing.md },
  metaItem:   { flex: 1, alignItems: 'center', gap: 2 },
  metaVal:    { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  metaLabel:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  metaDivider:{ width: 1, backgroundColor: Colors.border },
  btnLire:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, ...Shadow.sm },
  btnLireText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
  lockBox:    { backgroundColor: Colors.surfaceAlt, borderRadius: Radius.lg, padding: Spacing.lg, alignItems: 'center', gap: Spacing.sm },
  lockText:   { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textMedium, textAlign: 'center', lineHeight: 22 },
  btnLogin:   { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.xl },
  btnLoginText:{ fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.white },
  btnClose:   { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  btnCloseText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },
  headerBar:   { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  headerTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },

  searchWrap: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.sm },
  searchBar:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  searchInput:{ flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textDark, padding: 0 },

  filtresScroll:       { flexGrow: 0 },
  filtresContent:      { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md, gap: Spacing.sm },
  filtreBtn:           { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.round, paddingVertical: Spacing.xs + 1, paddingHorizontal: Spacing.md, backgroundColor: Colors.surface },
  filtreBtnActive:     { borderColor: Colors.primary, backgroundColor: Colors.primary + '10' },
  filtreBtnText:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textMedium },
  filtreBtnTextActive: { color: Colors.primary },

  section:  { paddingHorizontal: Spacing.lg },
  count:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, marginBottom: Spacing.md },
  empty:    { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md },
  emptyText:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
});