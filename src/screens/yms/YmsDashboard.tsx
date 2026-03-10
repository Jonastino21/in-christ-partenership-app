import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, TAB_BAR_OFFSET, Radius, Shadow } from '../../constants';
import { MOCK_MODULES } from '../../mock';
import { useAuthStore } from '../../store/authStore';
import { useYmsStore  } from '../../store/ymsStore';
import type { Module, StatutModule } from '../../types';

// ── Config statuts ────────────────────────────────────────
const STATUT: Record<StatutModule, {
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string; bg: string; label: string;
}> = {
  termine:          { icon: 'check-circle', color: Colors.success,   bg: Colors.successLight, label: 'Terminé'    },
  en_cours:         { icon: 'play-circle-outline', color: Colors.primary,   bg: Colors.surfaceAlt,   label: 'En cours'   },
  verrouille:       { icon: 'lock-outline',  color: Colors.textXLight, bg: Colors.border,       label: 'Verrouillé' },
  echec_reparation: { icon: 'refresh',       color: Colors.warning,   bg: Colors.warningLight, label: 'Rattrapage' },
};

const SECTION_COLOR: Record<string, string> = {
  A: '#2A3B4C',  // primary
  B: '#3D5266',  // primaryLight
  C: '#16A34A',  // success
};

// ── Module Row style Duolingo ─────────────────────────────
const ModuleRow = ({ module, isLast, onPress }: {
  module: Module; isLast: boolean; onPress: () => void;
}) => {
  const cfg   = STATUT[module.statut];
  const actif = module.statut !== 'verrouille';
  const sColor = SECTION_COLOR[module.section] ?? Colors.primary;

  return (
    <>
      <TouchableOpacity
        style={[mr.row, !actif && mr.locked]}
        onPress={onPress}
        disabled={!actif}
        activeOpacity={0.75}
      >
        {/* Icône statut */}
        <View style={[mr.iconBox, { backgroundColor: cfg.bg }]}>
          <MaterialIcons name={cfg.icon} size={22} color={cfg.color} />
        </View>

        {/* Contenu */}
        <View style={mr.content}>
          <View style={mr.topRow}>
            <View style={[mr.sectionPill, { backgroundColor: sColor + '18' }]}>
              <Text style={[mr.sectionText, { color: sColor }]}>Section {module.section} · {module.ordre}</Text>
            </View>
            {module.note !== undefined && (
              <Text style={mr.note}>{module.note}/100</Text>
            )}
          </View>
          <Text style={[mr.titre, !actif && mr.titreGris]} numberOfLines={2}>
            {module.titre}
          </Text>
          <Text style={[mr.statut, { color: cfg.color }]}>{cfg.label}</Text>
        </View>

        {/* Chevron si actif */}
        {actif && <MaterialIcons name="chevron-right" size={20} color={Colors.textXLight} />}
      </TouchableOpacity>
      {!isLast && <View style={mr.sep} />}
    </>
  );
};

// ── Header ────────────────────────────────────────────────
const DashboardHeader = ({ termines, total }: { termines: number; total: number }) => {
  const pct = Math.round((termines / total) * 100);
  return (
    <View style={dh.card}>
      <View style={dh.top}>
        <View>
          <Text style={dh.eyebrow}>FORMATION</Text>
          <Text style={dh.titre}>YMS</Text>
          <Text style={dh.sub}>Youth Missionary School</Text>
        </View>
        <View style={dh.circleScore}>
          <Text style={dh.circleVal}>{pct}%</Text>
          <Text style={dh.circleLabel}>complété</Text>
        </View>
      </View>
      <View style={dh.track}>
        <View style={[dh.fill, { width: `${pct}%` as any }]} />
      </View>
      <View style={dh.statsRow}>
        <View style={dh.stat}>
          <Text style={dh.statVal}>{termines}</Text>
          <Text style={dh.statLabel}>Terminés</Text>
        </View>
        <View style={dh.statDiv} />
        <View style={dh.stat}>
          <Text style={dh.statVal}>{total - termines}</Text>
          <Text style={dh.statLabel}>Restants</Text>
        </View>
        <View style={dh.statDiv} />
        <View style={dh.stat}>
          <Text style={dh.statVal}>{total}</Text>
          <Text style={dh.statLabel}>Total</Text>
        </View>
      </View>
    </View>
  );
};

// ── Banner visiteur ───────────────────────────────────────
const BannerInscription = ({ onPress }: { onPress: () => void }) => (
  <View style={bi.card}>
    <MaterialIcons name="school" size={36} color={Colors.gold} />
    <Text style={bi.titre}>Formation YMS</Text>
    <Text style={bi.text}>
      18 modules répartis en 3 sections : Fondements, Croissance et Mission. Créez un compte pour commencer.
    </Text>
    <TouchableOpacity style={bi.btn} onPress={onPress} activeOpacity={0.85}>
      <Text style={bi.btnText}>S'inscrire maintenant</Text>
      <MaterialIcons name="arrow-forward" size={16} color={Colors.primaryDark} />
    </TouchableOpacity>
  </View>
);

// ── Séparateur de section ─────────────────────────────────
const SectionLabel = ({ section }: { section: string }) => {
  const color = SECTION_COLOR[section] ?? Colors.primary;
  const labels: Record<string, string> = {
    A: 'Section A — Fondements',
    B: 'Section B — Croissance',
    C: 'Section C — Mission',
  };
  return (
    <View style={[sl.row, { borderLeftColor: color }]}>
      <Text style={[sl.text, { color }]}>{labels[section]}</Text>
    </View>
  );
};

// ── Écran principal ───────────────────────────────────────
export const YmsDashboard = () => {
  const { isLogged } = useAuthStore();
  const navigation   = useNavigation<any>();
  const { modules, setModules } = useYmsStore();

  React.useEffect(() => {
    if (modules.length === 0) setModules(MOCK_MODULES);
  }, []);

  const displayModules = modules.length > 0 ? modules : MOCK_MODULES;
  const termines       = displayModules.filter(m => m.statut === 'termine').length;

  const handleModulePress = (module: Module) => {
    if (module.statut === 'en_cours' || module.statut === 'echec_reparation') {
      navigation.navigate('YMSCours', { moduleId: module.id });
    }
  };

  if (!isLogged) {
    return (
      <SafeAreaView style={s.safe}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={s.center}>
          <BannerInscription onPress={() => navigation.navigate('Auth')} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Grouper par section
  const sections = ['A', 'B', 'C'] as const;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Header blanc avec stats */}
        <View style={s.headerBar}>
          <Text style={s.headerTitle}>Formation YMS</Text>
          <MaterialIcons name="school" size={22} color={Colors.primary} />
        </View>

        <View style={s.content}>
          <DashboardHeader termines={termines} total={displayModules.length} />

          {sections.map(sec => {
            const mods = displayModules.filter(m => m.section === sec);
            return (
              <View key={sec}>
                <SectionLabel section={sec} />
                <View style={s.moduleList}>
                  {mods.map((m, i) => (
                    <ModuleRow
                      key={m.id}
                      module={m}
                      isLast={i === mods.length - 1}
                      onPress={() => handleModulePress(m)}
                    />
                  ))}
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ height: TAB_BAR_OFFSET }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const mr = StyleSheet.create({
  row:       { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  locked:    { opacity: 0.45 },
  iconBox:   { width: 44, height: 44, borderRadius: Radius.xl, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:   { flex: 1, gap: 3 },
  topRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionPill: { borderRadius: Radius.round, paddingVertical: 2, paddingHorizontal: Spacing.sm },
  sectionText: { fontFamily: FontFamily.semiBold, fontSize: 10, letterSpacing: 0.3 },
  titre:     { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark, lineHeight: 20 },
  titreGris: { color: Colors.textLight },
  statut:    { fontFamily: FontFamily.medium, fontSize: FontSize.xs },
  note:      { fontFamily: FontFamily.bold, fontSize: FontSize.xs, color: Colors.primary },
  sep:       { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});

const dh = StyleSheet.create({
  card:      { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md, ...Shadow.md },
  top:       { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  eyebrow:   { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.gold, letterSpacing: 1.5 },
  titre:     { fontFamily: FontFamily.extraBold, fontSize: 36, color: Colors.white, lineHeight: 40 },
  sub:       { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  circleScore: { alignItems: 'center', justifyContent: 'center', width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: Colors.gold },
  circleVal:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.lg, color: Colors.white },
  circleLabel: { fontFamily: FontFamily.regular, fontSize: 9, color: 'rgba(255,255,255,0.6)' },
  track:     { height: 5, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, overflow: 'hidden' },
  fill:      { height: '100%', backgroundColor: Colors.gold, borderRadius: 3 },
  statsRow:  { flexDirection: 'row', alignItems: 'center' },
  stat:      { flex: 1, alignItems: 'center' },
  statVal:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  statLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.55)' },
  statDiv:   { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.15)' },
});

const bi = StyleSheet.create({
  card:    { backgroundColor: Colors.primary, borderRadius: Radius.xxl, padding: Spacing.xl, gap: Spacing.md, alignItems: 'center', ...Shadow.md },
  titre:   { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white, textAlign: 'center' },
  text:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.7)', lineHeight: 22, textAlign: 'center' },
  btn:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, marginTop: Spacing.xs },
  btnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
});

const sl = StyleSheet.create({
  row:  { borderLeftWidth: 3, paddingLeft: Spacing.md, marginBottom: Spacing.sm, marginTop: Spacing.lg },
  text: { fontFamily: FontFamily.bold, fontSize: FontSize.md },
});

const s = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: Colors.bg },
  scroll:    { flex: 1 },
  headerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.bg },
  headerTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  content:   { padding: Spacing.lg, gap: Spacing.sm },
  moduleList:{ backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  center:    { flexGrow: 1, justifyContent: 'center', padding: Spacing.lg },
});