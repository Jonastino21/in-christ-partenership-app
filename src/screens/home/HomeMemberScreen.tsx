import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { MOCK_ACTUALITES, MOCK_MODULES, MOCK_DONS } from '../../mock';
import { NotifBell, NotifPanel } from '../../components/ui';
import { useNotifStore } from '../../store/notifStore';
import { useAuthStore } from '../../store/authStore';
import { formatMontant, formatDateCourte } from '../../utils/format';

// ── Actu Card horizontale ─────────────────────────────────
const ActuCard = ({ item }: { item: typeof MOCK_ACTUALITES[0] }) => (
  <TouchableOpacity style={ac.card} activeOpacity={0.88}>
    <Image source={{ uri: item.image }} style={ac.image} resizeMode="cover" />
    <View style={ac.body}>
      <Text style={ac.date}>{formatDateCourte(item.date).toUpperCase()}</Text>
      <Text style={ac.titre} numberOfLines={2}>{item.titre}</Text>
    </View>
  </TouchableOpacity>
);

// ── Don Item ──────────────────────────────────────────────
const DonItem = ({ item, last }: { item: typeof MOCK_DONS[0]; last: boolean }) => {
  const cfg: Record<string, { color: string; bg: string; label: string }> = {
    recu: { color: Colors.success, bg: Colors.successLight, label: 'Reçu' },
    en_attente: { color: Colors.warning, bg: Colors.warningLight, label: 'En attente' },
    rejete: { color: Colors.error, bg: Colors.errorLight, label: 'Rejeté' },
  };
  const c = cfg[item.statut] ?? cfg.en_attente;
  return (
    <>
      <View style={di.row}>
        <View style={di.iconBox}>
          <MaterialIcons name="volunteer-activism" size={16} color={Colors.primary} />
        </View>
        <View style={di.content}>
          <Text style={di.montant}>{formatMontant(item.montant)}</Text>
          <Text style={di.date}>{formatDateCourte(item.date)}</Text>
        </View>
        <View style={[di.badge, { backgroundColor: c.bg }]}>
          <Text style={[di.badgeText, { color: c.color }]}>{c.label}</Text>
        </View>
      </View>
      {!last && <View style={di.sep} />}
    </>
  );
};

// ── Raccourci rapide ──────────────────────────────────────
const QuickLink = ({ icon, label, onPress }: {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={ql.btn} onPress={onPress} activeOpacity={0.8}>
    <View style={ql.iconBox}>
      <MaterialIcons name={icon} size={22} color={Colors.primary} />
    </View>
    <Text style={ql.label}>{label}</Text>
  </TouchableOpacity>
);

// ── Écran principal ───────────────────────────────────────
export const HomeMemberScreen = () => {
  const { user } = useAuthStore();
  const navigation = useNavigation<any>();
  const [showNotifs, setShowNotifs] = useState(false);
  const { nonLues } = useNotifStore();

  if (!user) return null;

  const modulesTermines = MOCK_MODULES.filter(m => m.statut === 'termine').length;
  const moduleEnCours = MOCK_MODULES.find(m => m.statut === 'en_cours');
  const progression = Math.round((modulesTermines / MOCK_MODULES.length) * 100);
  const totalDons = MOCK_DONS.filter(d => d.statut === 'recu').reduce((s, d) => s + d.montant, 0);
  const isActif = user.statut === 'actif';

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.greeting}>Bonjour,</Text>
          <Text style={s.prenom}>{user.prenom} {user.nom}</Text>
        </View>
        <View style={s.headerRight}>
          <NotifBell count={nonLues} onPress={() => setShowNotifs(true)} light={false} />
          <View style={[s.statutPill, { backgroundColor: isActif ? Colors.successLight : Colors.warningLight }]}>
            <View style={[s.statutDot, { backgroundColor: isActif ? Colors.success : Colors.warning }]} />
            <Text style={[s.statutText, { color: isActif ? Colors.success : Colors.warning }]}>
              {isActif ? 'Actif' : 'En attente'}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Bannière compte en attente */}
        {!isActif && (
          <View style={s.attenteBanner}>
            <MaterialIcons name="info-outline" size={16} color={Colors.warning} />
            <Text style={s.attenteText}>Compte en cours de validation par un responsable</Text>
          </View>
        )}
        {/* YMS Progress */}
        {user.ymsInscrit && (
          <View style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitle}>Formation YMS</Text>
              <TouchableOpacity onPress={() => navigation.navigate('YMS')}>
                <Text style={s.voirTout}>Voir tout</Text>
              </TouchableOpacity>
            </View>

            <View style={s.ymsCard}>
              {/* Stats en ligne */}
              <View style={s.ymsStats}>
                <View style={s.ymsStat}>
                  <Text style={s.ymsStatVal}>{modulesTermines}</Text>
                  <Text style={s.ymsStatLabel}>Terminés</Text>
                </View>
                <View style={s.ymsStatDiv} />
                <View style={s.ymsStat}>
                  <Text style={s.ymsStatVal}>{MOCK_MODULES.length - modulesTermines}</Text>
                  <Text style={s.ymsStatLabel}>Restants</Text>
                </View>
                <View style={s.ymsStatDiv} />
                <View style={s.ymsStat}>
                  <Text style={[s.ymsStatVal, { color: Colors.gold }]}>{progression}%</Text>
                  <Text style={s.ymsStatLabel}>Complété</Text>
                </View>
              </View>

              {/* Barre de progression */}
              <View style={s.progressTrack}>
                <View style={[s.progressFill, { width: `${progression}%` as any }]} />
              </View>

              {/* Module en cours */}
              {moduleEnCours && (
                <TouchableOpacity
                  style={s.moduleEnCours}
                  onPress={() => navigation.navigate('YMS')}
                  activeOpacity={0.85}
                >
                  <View style={s.moduleEnCoursLeft}>
                    <MaterialIcons name="play-circle-outline" size={20} color={Colors.primary} />
                    <View style={{ flex: 1 }}>
                      <Text style={s.moduleEnCoursLabel}>EN COURS</Text>
                      <Text style={s.moduleEnCoursTitre} numberOfLines={1}>{moduleEnCours.titre}</Text>
                    </View>
                  </View>
                  <MaterialIcons name="chevron-right" size={20} color={Colors.textXLight} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* Actualités horizontales */}
        <View style={[s.section, { paddingHorizontal: 0 }]}>
          <View style={[s.sectionHeader, { paddingHorizontal: Spacing.lg }]}>
            <Text style={s.sectionTitle}>Actualités</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.actuScroll}
          >
            {MOCK_ACTUALITES.map(item => (
              <ActuCard key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>


        {/* Résumé dons */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Mes dons</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Dons')}>
              <Text style={s.voirTout}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          {/* Total en bannière */}
          <View style={s.donsTotalCard}>
            <View>
              <Text style={s.donsTotalLabel}>Total reçu</Text>
              <Text style={s.donsTotalVal}>{formatMontant(totalDons)}</Text>
            </View>
            <TouchableOpacity
              style={s.nouveauDonBtn}
              onPress={() => navigation.navigate('Dons')}
              activeOpacity={0.85}
            >
              <MaterialIcons name="add" size={16} color={Colors.primaryDark} />
              <Text style={s.nouveauDonText}>Nouveau don</Text>
            </TouchableOpacity>
          </View>

          {/* Liste dons */}
          <View style={s.donsCard}>
            {MOCK_DONS.slice(0, 3).map((item, i, arr) => (
              <DonItem key={item.id} item={item} last={i === arr.length - 1} />
            ))}
          </View>
        </View>


        <View style={{ height: 98 }} />
      </ScrollView>

      <NotifPanel visible={showNotifs} onClose={() => setShowNotifs(false)} />
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const ac = StyleSheet.create({
  card: { width: 210, backgroundColor: Colors.surface, borderRadius: Radius.xl, overflow: 'hidden', marginRight: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  image: { width: '100%', height: 110, backgroundColor: Colors.surfaceAlt },
  body: { padding: Spacing.md, gap: Spacing.xs },
  date: { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 0.8 },
  titre: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.textDark, lineHeight: 20 },
});

const di = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md },
  iconBox: { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1 },
  montant: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  date: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight, marginTop: 1 },
  badge: { borderRadius: Radius.round, paddingVertical: 3, paddingHorizontal: Spacing.sm },
  badgeText: { fontFamily: FontFamily.semiBold, fontSize: 11 },
  sep: { height: 1, backgroundColor: Colors.border },
});

const ql = StyleSheet.create({
  btn: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  iconBox: { width: 52, height: 52, borderRadius: Radius.xl, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border, ...Shadow.xs },
  label: { fontFamily: FontFamily.medium, fontSize: 11, color: Colors.textMedium },
});

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.bg },
  greeting: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  prenom: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.textDark },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  statutPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 4, paddingHorizontal: Spacing.sm, borderRadius: Radius.round },
  statutDot: { width: 7, height: 7, borderRadius: 4 },
  statutText: { fontFamily: FontFamily.semiBold, fontSize: 11 },

  attenteBanner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginHorizontal: Spacing.lg, marginBottom: Spacing.md, backgroundColor: Colors.warningLight, borderRadius: Radius.md, padding: Spacing.md, borderLeftWidth: 3, borderLeftColor: Colors.warning },
  attenteText: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.warning, flex: 1 },

  quickRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, gap: Spacing.sm },

  section: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.md },
  sectionTitle: { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  voirTout: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },

  ymsCard: { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.lg, gap: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  ymsStats: { flexDirection: 'row', alignItems: 'center' },
  ymsStat: { flex: 1, alignItems: 'center', gap: 2 },
  ymsStatVal: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  ymsStatLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  ymsStatDiv: { width: 1, height: 32, backgroundColor: Colors.border },
  progressTrack: { height: 6, backgroundColor: Colors.border, borderRadius: Radius.round, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Colors.gold, borderRadius: Radius.round },
  moduleEnCours: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.surfaceAlt, borderRadius: Radius.md, padding: Spacing.md },
  moduleEnCoursLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  moduleEnCoursLabel: { fontFamily: FontFamily.semiBold, fontSize: 10, color: Colors.primary, letterSpacing: 0.5 },
  moduleEnCoursTitre: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.textDark },

  donsTotalCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.primary, borderRadius: Radius.xl, padding: Spacing.lg, marginBottom: Spacing.sm, ...Shadow.sm },
  donsTotalLabel: { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)' },
  donsTotalVal: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  nouveauDonBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md },
  nouveauDonText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primaryDark },

  donsCard: { backgroundColor: Colors.surface, borderRadius: Radius.xl, paddingHorizontal: Spacing.lg, borderWidth: 1, borderColor: Colors.border, ...Shadow.xs },
  actuScroll: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xs },
});