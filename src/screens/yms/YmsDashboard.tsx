import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_MODULES } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { useYmsStore }  from '../../store/ymsStore';
import type { Module, StatutModule } from '../../types';

// ── Helpers ───────────────────────────────────────────────
const STATUT_CONFIG: Record<StatutModule, { emoji: string; color: string; bg: string; label: string }> = {
  termine:           { emoji: '✅', color: Colors.success, bg: '#E8F8EE', label: 'Terminé' },
  en_cours:          { emoji: '📖', color: Colors.primary, bg: '#EBF5FB', label: 'En cours' },
  verrouille:        { emoji: '🔒', color: Colors.textLight, bg: Colors.border, label: 'Verrouillé' },
  echec_reparation:  { emoji: '⚠️', color: Colors.warning, bg: '#FDF3E3', label: 'Rattrapage' },
};

const SECTION_CONFIG = {
  A: { titre: 'Section A — Fondements',     emoji: '🌱', color: '#6C3483' },
  B: { titre: 'Section B — Croissance',     emoji: '🌿', color: '#1A8CFF' },
  C: { titre: 'Section C — Mission',        emoji: '🌳', color: '#27AE60' },
  parallele: { titre: 'Parallèle',          emoji: '⭐', color: Colors.gold },
};

// ── Statut Badge ──────────────────────────────────────────
const StatutBadge = ({ statut }: { statut: StatutModule }) => {
  const c = STATUT_CONFIG[statut];
  return (
    <View style={[sb.badge, { backgroundColor: c.bg }]}>
      <Text style={sb.emoji}>{c.emoji}</Text>
      <Text style={[sb.label, { color: c.color }]}>{c.label}</Text>
    </View>
  );
};

// ── Module Row ────────────────────────────────────────────
const ModuleRow = ({ module, onPress }: { module: Module; onPress: () => void }) => {
  const config  = STATUT_CONFIG[module.statut];
  const actif   = module.statut !== 'verrouille';

  return (
    <TouchableOpacity
      style={[mr.row, !actif && mr.locked]}
      onPress={onPress}
      disabled={!actif}
      activeOpacity={0.75}
    >
      {/* Numéro */}
      <View style={[mr.numBox, { backgroundColor: actif ? config.bg : Colors.border }]}>
        <Text style={[mr.num, { color: actif ? config.color : Colors.textLight }]}>
          {module.ordre}
        </Text>
      </View>

      {/* Contenu */}
      <View style={mr.content}>
        <Text style={[mr.titre, !actif && mr.titreGris]} numberOfLines={2}>
          {module.titre}
        </Text>
        {module.note !== undefined && (
          <Text style={mr.note}>Note : {module.note}/100</Text>
        )}
      </View>

      {/* Badge statut */}
      <StatutBadge statut={module.statut} />
    </TouchableOpacity>
  );
};

// ── Section Accordéon ─────────────────────────────────────
const SectionAccordeon = ({
  sectionKey, modules, defaultOpen,
}: {
  sectionKey: keyof typeof SECTION_CONFIG;
  modules: Module[];
  defaultOpen: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const navigation = useNavigation<any>();
  const config     = SECTION_CONFIG[sectionKey];

  const termines = modules.filter(m => m.statut === 'termine').length;
  const progression = modules.length > 0 ? Math.round((termines / modules.length) * 100) : 0;

  const handleModulePress = (module: Module) => {
    if (module.statut === 'en_cours' || module.statut === 'echec_reparation') {
      navigation.navigate('YMSCours', { moduleId: module.id });
    }
  };

  return (
    <View style={sa.container}>
      {/* Header section */}
      <TouchableOpacity style={sa.header} onPress={() => setOpen(v => !v)} activeOpacity={0.8}>
        <View style={[sa.dot, { backgroundColor: config.color }]} />
        <View style={sa.headerContent}>
          <Text style={sa.emoji}>{config.emoji}</Text>
          <View style={sa.headerText}>
            <Text style={sa.titre}>{config.titre}</Text>
            <Text style={sa.meta}>{termines}/{modules.length} terminés</Text>
          </View>
        </View>
        <View style={sa.progressMini}>
          <View style={sa.progressTrack}>
            <View style={[sa.progressFill, { width: `${progression}%` as any, backgroundColor: config.color }]} />
          </View>
          <Text style={[sa.progressPct, { color: config.color }]}>{progression}%</Text>
        </View>
        <Text style={sa.chevron}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {/* Modules */}
      {open && (
        <View style={sa.body}>
          {modules.map((m, i) => (
            <View key={m.id}>
              <ModuleRow module={m} onPress={() => handleModulePress(m)} />
              {i < modules.length - 1 && <View style={sa.divider} />}
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

// ── Header dashboard ──────────────────────────────────────
const DashboardHeader = ({ termines, total }: { termines: number; total: number }) => {
  const pct = Math.round((termines / total) * 100);
  return (
    <View style={dh.container}>
      <View style={dh.circle1} /><View style={dh.circle2} />
      <Text style={dh.titre}>📚 Formation YMS</Text>
      <Text style={dh.sub}>Youth Missionary School</Text>
      <View style={dh.statsRow}>
        <View style={dh.stat}>
          <Text style={dh.statVal}>{termines}</Text>
          <Text style={dh.statLabel}>Terminés</Text>
        </View>
        <View style={dh.statDivider} />
        <View style={dh.stat}>
          <Text style={dh.statVal}>{total - termines}</Text>
          <Text style={dh.statLabel}>Restants</Text>
        </View>
        <View style={dh.statDivider} />
        <View style={dh.stat}>
          <Text style={dh.statVal}>{pct}%</Text>
          <Text style={dh.statLabel}>Progression</Text>
        </View>
      </View>
      <View style={dh.track}>
        <View style={[dh.fill, { width: `${pct}%` as any }]} />
      </View>
    </View>
  );
};

// ── Banner inscription YMS ────────────────────────────────
const BannerInscription = ({ onPress }: { onPress: () => void }) => (
  <View style={bi.container}>
    <View style={bi.circle} />
    <Text style={bi.emoji}>🎓</Text>
    <Text style={bi.titre}>Rejoindre la formation YMS</Text>
    <Text style={bi.text}>
      La Youth Missionary School vous forme en 18 modules répartis
      en 3 niveaux : Fondements, Croissance et Mission.
    </Text>
    <TouchableOpacity style={bi.btn} onPress={onPress} activeOpacity={0.85}>
      <Text style={bi.btnText}>S'inscrire à la formation →</Text>
    </TouchableOpacity>
  </View>
);

// ── Écran principal ───────────────────────────────────────
export const YmsDashboard = () => {
  const { isLogged } = useAuthStore();
  const navigation = useNavigation<any>();

  // Initialise le store avec les mock data
  const { modules, setModules, isInscrit } = useYmsStore();
  React.useEffect(() => {
    if (modules.length === 0) setModules(MOCK_MODULES);
  }, []);

  const displayModules = modules.length > 0 ? modules : MOCK_MODULES;

  const sections = (['A', 'B', 'C'] as const).map(key => ({
    key,
    modules: displayModules.filter(m => m.section === key),
  }));

  const termines = displayModules.filter(m => m.statut === 'termine').length;

  // Visiteur ou membre non inscrit
  if (!isLogged) {
    return (
      <SafeAreaView style={s.safe}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={s.centeredContent}>
          <BannerInscription onPress={() => navigation.navigate('Auth')} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        <DashboardHeader termines={termines} total={displayModules.length} />

        <View style={s.sections}>
          {sections.map((sec, i) => (
            <SectionAccordeon
              key={sec.key}
              sectionKey={sec.key}
              modules={sec.modules}
              defaultOpen={i === 0}
            />
          ))}
        </View>

        <View style={{ height: Spacing.huge }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const sb = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.sm },
  emoji: { fontSize: 12 },
  label: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
});

const mr = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  locked:   { opacity: 0.5 },
  numBox:   { width: 36, height: 36, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  num:      { fontFamily: FontFamily.extraBold, fontSize: FontSize.md },
  content:  { flex: 1, gap: 2 },
  titre:    { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 20 },
  titreGris:{ color: Colors.textLight },
  note:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.primary },
});

const sa = StyleSheet.create({
  container: { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  header:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, padding: Spacing.md },
  dot:       { width: 4, height: 40, borderRadius: 2, flexShrink: 0 },
  headerContent: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  emoji:     { fontSize: 20 },
  headerText:{ flex: 1 },
  titre:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  meta:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  progressMini: { alignItems: 'flex-end', gap: 3 },
  progressTrack:{ width: 48, height: 4, backgroundColor: Colors.border, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  progressPct:  { fontFamily: FontFamily.bold, fontSize: FontSize.xs },
  chevron:   { fontSize: 12, color: Colors.textLight, marginLeft: 4 },
  body:      { borderTopWidth: 1, borderTopColor: Colors.border },
  divider:   { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});

const dh = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    overflow: 'hidden', gap: Spacing.sm,
  },
  circle1: { position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -70, right: -70 },
  circle2: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -30, left: -20 },
  titre:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  sub:     { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  statsRow:{ flexDirection: 'row', alignItems: 'center', marginTop: Spacing.md },
  stat:    { flex: 1, alignItems: 'center' },
  statVal: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  statLabel:{ fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.6)' },
  statDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.15)' },
  track:   { height: 6, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, overflow: 'hidden', marginTop: Spacing.md },
  fill:    { height: '100%', backgroundColor: Colors.gold, borderRadius: 3 },
});

const bi = StyleSheet.create({
  container: { backgroundColor: Colors.primary, borderRadius: Radius.xl, padding: Spacing.xl, overflow: 'hidden', gap: Spacing.sm, margin: Spacing.lg, ...Shadow.md },
  circle:  { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.05)', top: -60, right: -40 },
  emoji:   { fontSize: 40 },
  titre:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  text:    { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.7)', lineHeight: 20 },
  btn:     { backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xs },
  btnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});

const s = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: Colors.bg },
  scroll:         { flex: 1 },
  sections:       { padding: Spacing.lg, gap: Spacing.md },
  centeredContent:{ flexGrow: 1, justifyContent: 'center', padding: Spacing.lg },
});