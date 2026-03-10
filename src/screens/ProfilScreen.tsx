import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../constants';
import { useAuthStore } from '../store/authStore';
import { useYmsStore }  from '../store/ymsStore';
import { MOCK_PARTENAIRES } from '../mock';

// ── Partenaire Card ───────────────────────────────────────
const TYPE_PARTENAIRE_CFG: Record<string, {
  icon: keyof typeof MaterialIcons.glyphMap; bg: string; color: string;
}> = {
  'Église': { icon: 'church',      bg: Colors.infoLight,    color: Colors.info },
  'ONG':    { icon: 'favorite',    bg: Colors.successLight, color: Colors.success },
  'École':  { icon: 'school',      bg: Colors.surfaceAlt,   color: Colors.primary },
  'Média':  { icon: 'campaign',    bg: Colors.warningLight, color: Colors.warning },
};

const PartenaireCard = ({ item, isLast }: {
  item: typeof MOCK_PARTENAIRES[0]; isLast: boolean;
}) => {
  const tc = TYPE_PARTENAIRE_CFG[item.type] ?? { icon: 'business', bg: Colors.surfaceAlt, color: Colors.textLight };
  return (
    <>
      <View style={pc.row}>
        <View style={[pc.iconBox, { backgroundColor: tc.bg }]}>
          <MaterialIcons name={tc.icon as keyof typeof MaterialIcons.glyphMap} size={20} color={tc.color} />
        </View>
        <View style={pc.content}>
          <View style={pc.topRow}>
            <Text style={pc.nom} numberOfLines={1}>{item.nom}</Text>
            <View style={[pc.badge, { backgroundColor: tc.bg }]}>
              <Text style={[pc.badgeText, { color: tc.color }]}>{item.type}</Text>
            </View>
          </View>
          <Text style={pc.desc} numberOfLines={2}>{item.description}</Text>
          <View style={pc.bottomRow}>
            <MaterialIcons name="location-on" size={12} color={Colors.textXLight} />
            <Text style={pc.ville}>{item.ville}</Text>
            <Text style={pc.dot}>·</Text>
            <MaterialIcons name="phone" size={12} color={Colors.textXLight} />
            <Text style={pc.contact}>{item.contact}</Text>
          </View>
        </View>
      </View>
      {!isLast && <View style={pc.sep} />}
    </>
  );
};

// ── Menu Item ─────────────────────────────────────────────
const MenuItem = ({ icon, label, onPress, danger, value }: {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string; onPress: () => void;
  danger?: boolean; value?: string;
}) => (
  <TouchableOpacity style={mi.row} onPress={onPress} activeOpacity={0.75}>
    <View style={[mi.iconBox, danger && mi.iconBoxDanger]}>
      <MaterialIcons name={icon} size={18} color={danger ? Colors.error : Colors.primary} />
    </View>
    <Text style={[mi.label, danger && mi.labelDanger]}>{label}</Text>
    {value
      ? <Text style={mi.value}>{value}</Text>
      : <MaterialIcons name="chevron-right" size={20} color={Colors.textXLight} />
    }
  </TouchableOpacity>
);

// ── Vue Visiteur ──────────────────────────────────────────
const VisiteurView = () => {
  const navigation = useNavigation<any>();
  const features = [
    { icon: 'school'             as keyof typeof MaterialIcons.glyphMap, text: 'Formation YMS complète - 18 modules' },
    { icon: 'volunteer-activism' as keyof typeof MaterialIcons.glyphMap, text: 'Suivi de vos dons et partenariat' },
    { icon: 'forum'              as keyof typeof MaterialIcons.glyphMap, text: 'Forum et vie communautaire' },
    { icon: 'menu-book'          as keyof typeof MaterialIcons.glyphMap, text: 'Bibliothèque et quiz illimités' },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={vv.hero}>
        <View style={vv.avatarCircle}>
          <MaterialIcons name="person" size={52} color="rgba(255,255,255,0.5)" />
        </View>
        <Text style={vv.heroTitre}>Bienvenue !</Text>
        <Text style={vv.heroSub}>
          Rejoignez Family in Christ pour accéder à toutes les fonctionnalités.
        </Text>
        <View style={vv.heroBtns}>
          <TouchableOpacity style={vv.btnLogin} onPress={() => navigation.navigate('Auth')} activeOpacity={0.85}>
            <MaterialIcons name="login" size={18} color={Colors.primaryDark} />
            <Text style={vv.btnLoginText}>Se connecter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={vv.btnRegister} onPress={() => navigation.navigate('Auth', { screen: 'Register' })} activeOpacity={0.85}>
            <Text style={vv.btnRegisterText}>Créer un compte</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={vv.content}>
        {/* Features */}
        <View style={vv.section}>
          <Text style={vv.sectionTitle}>Avec un compte membre</Text>
          <View style={vv.featuresCard}>
            {features.map((f, i, arr) => (
              <View key={i}>
                <View style={vv.featureRow}>
                  <View style={vv.featureIconBox}>
                    <MaterialIcons name={f.icon} size={18} color={Colors.primary} />
                  </View>
                  <Text style={vv.featureText}>{f.text}</Text>
                </View>
                {i < arr.length - 1 && <View style={vv.featureSep} />}
              </View>
            ))}
          </View>
        </View>

        {/* À propos */}
        <TouchableOpacity style={vv.aproposBtn} onPress={() => navigation.navigate('APropos')} activeOpacity={0.8}>
          <MaterialIcons name="info-outline" size={18} color={Colors.textMedium} />
          <Text style={vv.aproposBtnText}>À propos de l'application</Text>
          <MaterialIcons name="chevron-right" size={18} color={Colors.textXLight} />
        </TouchableOpacity>

        {/* Partenaires */}
        <View style={vv.section}>
          <Text style={vv.sectionTitle}>Nos Partenaires</Text>
          <View style={vv.partenairesCard}>
            {MOCK_PARTENAIRES.map((p, i, arr) => (
              <PartenaireCard key={p.id} item={p} isLast={i === arr.length - 1} />
            ))}
          </View>
        </View>
      </View>

      <View style={{ height: 98 }} />
    </ScrollView>
  );
};

// ── Vue Membre ────────────────────────────────────────────
const MembreView = () => {
  const { user, logout }  = useAuthStore();
  const { modules }       = useYmsStore();
  const navigation        = useNavigation<any>();
  const [showPartenaires, setShowPartenaires] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const termines       = modules.filter(m => m.statut === 'termine').length;
  const enCours        = modules.filter(m => m.statut === 'en_cours').length;
  const progressionPct = Math.round((termines / modules.length) * 100);

  const STATUT_CFG: Record<string, { icon: keyof typeof MaterialIcons.glyphMap; color: string; bg: string; label: string }> = {
    actif:      { icon: 'check-circle', color: Colors.success, bg: Colors.successLight, label: 'Actif' },
    en_attente: { icon: 'schedule',     color: Colors.warning, bg: Colors.warningLight, label: 'En attente' },
    suspendu:   { icon: 'block',        color: Colors.error,   bg: Colors.errorLight,   label: 'Suspendu' },
    bloque:     { icon: 'lock',         color: Colors.error,   bg: Colors.errorLight,   label: 'Bloqué' },
  };
  const sc = STATUT_CFG[user?.statut ?? 'en_attente'];

  const initiales = `${user?.prenom?.charAt(0) ?? ''}${user?.nom?.charAt(0) ?? ''}`;

  return (
    <ScrollView style={mv.scroll} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={mv.header}>
        <View style={mv.avatarRing}>
          <View style={mv.avatar}>
            <Text style={mv.avatarText}>{initiales}</Text>
          </View>
        </View>
        <Text style={mv.nom}>{user?.prenom} {user?.nom}</Text>
        <Text style={mv.email}>{user?.email}</Text>
        <View style={mv.badges}>
          <View style={[mv.statutBadge, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
            <MaterialIcons name={sc.icon} size={13} color={Colors.white} />
            <Text style={mv.statutText}>{sc.label}</Text>
          </View>
          <View style={mv.roleBadge}>
            <Text style={mv.roleText}>{user?.role === 'admin' ? 'Admin' : 'Membre'}</Text>
          </View>
        </View>
      </View>

      <View style={mv.content}>

        {/* Stats YMS */}
        <View style={mv.section}>
          <Text style={mv.sectionTitle}>Ma progression YMS</Text>
          <View style={mv.ymsCard}>
            <View style={mv.statsRow}>
              <View style={mv.statItem}>
                <Text style={mv.statVal}>{termines}</Text>
                <Text style={mv.statLabel}>Terminés</Text>
              </View>
              <View style={mv.statDiv} />
              <View style={mv.statItem}>
                <Text style={mv.statVal}>{enCours}</Text>
                <Text style={mv.statLabel}>En cours</Text>
              </View>
              <View style={mv.statDiv} />
              <View style={mv.statItem}>
                <Text style={[mv.statVal, { color: Colors.gold }]}>{progressionPct}%</Text>
                <Text style={mv.statLabel}>Progression</Text>
              </View>
            </View>
            <View style={mv.progressWrap}>
              <View style={mv.progressTrack}>
                <View style={[mv.progressFill, { width: `${progressionPct}%` as any }]} />
              </View>
            </View>
            <TouchableOpacity style={mv.ymsLink} onPress={() => navigation.navigate('YMS')} activeOpacity={0.8}>
              <Text style={mv.ymsLinkText}>Continuer la formation</Text>
              <MaterialIcons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Infos personnelles */}
        <View style={mv.section}>
          <Text style={mv.sectionTitle}>Informations</Text>
          <View style={mv.infoCard}>
            {[
              { icon: 'badge'      as keyof typeof MaterialIcons.glyphMap, label: 'Prénom', val: user?.prenom },
              { icon: 'person'     as keyof typeof MaterialIcons.glyphMap, label: 'Nom',    val: user?.nom },
              { icon: 'email'      as keyof typeof MaterialIcons.glyphMap, label: 'Email',  val: user?.email },
              { icon: 'star'       as keyof typeof MaterialIcons.glyphMap, label: 'Rôle',   val: user?.role === 'admin' ? 'Administrateur' : 'Membre' },
            ].map((item, i, arr) => (
              <View key={item.label}>
                <View style={mv.infoRow}>
                  <View style={mv.infoIconBox}>
                    <MaterialIcons name={item.icon} size={16} color={Colors.textLight} />
                  </View>
                  <Text style={mv.infoLabel}>{item.label}</Text>
                  <Text style={mv.infoVal}>{item.val ?? '—'}</Text>
                </View>
                {i < arr.length - 1 && <View style={mv.infoDivider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Accès rapide */}
        <View style={mv.section}>
          <Text style={mv.sectionTitle}>Accès rapide</Text>
          <View style={mv.menuCard}>
            <MenuItem icon="menu-book"         label="Bibliothèque"   onPress={() => navigation.navigate('Biblio')} />
            <View style={mv.menuSep} />
            <MenuItem icon="help"              label="Quiz bibliques" onPress={() => navigation.navigate('Quiz')} />
            <View style={mv.menuSep} />
            <MenuItem icon="volunteer-activism"label="Mes dons"       onPress={() => navigation.navigate('Dons')} />
            <View style={mv.menuSep} />
            <MenuItem icon="handshake"         label="Nos partenaires" onPress={() => setShowPartenaires(true)} />
            <View style={mv.menuSep} />
            <MenuItem icon="info-outline"      label="À propos"       onPress={() => navigation.navigate('APropos')} />
          </View>
        </View>

        {/* Déconnexion */}
        <View style={[mv.section, { paddingBottom: Spacing.lg }]}>
          <View style={mv.menuCard}>
            <MenuItem icon="logout" label="Se déconnecter" onPress={() => setShowLogoutModal(true)} danger />
          </View>
        </View>

      </View>

      <View style={{ height: 98 }} />

      {/* Modal partenaires */}
      <Modal visible={showPartenaires} transparent animationType="slide">
        <View style={pm.overlay}>
          <View style={pm.sheet}>
            <View style={pm.handle} />
            <Text style={pm.titre}>Nos Partenaires</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={pm.listCard}>
                {MOCK_PARTENAIRES.map((p, i, arr) => (
                  <PartenaireCard key={p.id} item={p} isLast={i === arr.length - 1} />
                ))}
              </View>
              <View style={{ height: Spacing.xl }} />
            </ScrollView>
            <TouchableOpacity style={pm.closeBtn} onPress={() => setShowPartenaires(false)}>
              <Text style={pm.closeBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal déconnexion */}
      <Modal visible={showLogoutModal} transparent animationType="fade">
        <View style={lm.overlay}>
          <View style={lm.box}>
            <View style={lm.iconWrap}>
              <MaterialIcons name="logout" size={32} color={Colors.error} />
            </View>
            <Text style={lm.titre}>Se déconnecter ?</Text>
            <Text style={lm.sub}>Vous devrez vous reconnecter pour accéder à votre compte.</Text>
            <TouchableOpacity style={lm.btnConfirm} onPress={() => { setShowLogoutModal(false); logout(); }} activeOpacity={0.85}>
              <Text style={lm.btnConfirmText}>Oui, se déconnecter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={lm.btnCancel} onPress={() => setShowLogoutModal(false)}>
              <Text style={lm.btnCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

// ── Écran principal ───────────────────────────────────────
export const ProfilScreen = () => {
  const { isLogged } = useAuthStore();
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />
      {isLogged ? <MembreView /> : <VisiteurView />}
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const pc = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  iconBox:  { width: 40, height: 40, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:  { flex: 1, gap: 3 },
  topRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nom:      { flex: 1, fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  badge:    { borderRadius: Radius.round, paddingVertical: 2, paddingHorizontal: Spacing.sm },
  badgeText:{ fontFamily: FontFamily.semiBold, fontSize: 11 },
  desc:     { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight, lineHeight: 16 },
  bottomRow:{ flexDirection: 'row', alignItems: 'center', gap: 3 },
  ville:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  dot:      { color: Colors.border, fontSize: FontSize.xs },
  contact:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  sep:      { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});

const mi = StyleSheet.create({
  row:          { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.md },
  iconBox:      { width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  iconBoxDanger:{ backgroundColor: Colors.errorLight },
  label:        { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  labelDanger:  { color: Colors.error },
  value:        { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
});

const vv = StyleSheet.create({
  hero:          { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl, paddingBottom: Spacing.xxxl, alignItems: 'center', gap: Spacing.md },
  avatarCircle:  { width: 90, height: 90, borderRadius: 45, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)' },
  heroTitre:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxxl, color: Colors.white },
  heroSub:       { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 22, maxWidth: 280 },
  heroBtns:      { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.xs },
  btnLogin:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg },
  btnLoginText:  { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primaryDark },
  btnRegister:   { borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.4)', borderRadius: Radius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, alignItems: 'center', justifyContent: 'center' },
  btnRegisterText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },

  content:       { padding: Spacing.lg, gap: Spacing.xl },
  section:       { gap: Spacing.md },
  sectionTitle:  { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },

  featuresCard:  { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  featureRow:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  featureIconBox:{ width: 36, height: 36, borderRadius: Radius.md, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  featureText:   { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 20 },
  featureSep:    { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },

  aproposBtn:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, ...Shadow.xs },
  aproposBtnText:{ flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textMedium },

  partenairesCard:{ backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
});

const mv = StyleSheet.create({
  scroll:  { flex: 1 },
  header:  { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxxl, alignItems: 'center', gap: Spacing.sm },
  avatarRing: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  avatar:     { width: 76, height: 76, borderRadius: 38, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  nom:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  email:      { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.6)' },
  badges:     { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.xs },
  statutBadge:{ flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md },
  statutText: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.white },
  roleBadge:  { borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md, backgroundColor: Colors.gold + '30', borderWidth: 1, borderColor: Colors.gold + '55' },
  roleText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.gold },

  content:     { padding: Spacing.lg, gap: Spacing.xl },
  section:     { gap: Spacing.md },
  sectionTitle:{ fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },

  ymsCard:     { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  statsRow:    { flexDirection: 'row', padding: Spacing.lg },
  statItem:    { flex: 1, alignItems: 'center', gap: 2 },
  statVal:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  statLabel:   { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  statDiv:     { width: 1, backgroundColor: Colors.border },
  progressWrap:{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md },
  progressTrack:{ height: 6, backgroundColor: Colors.border, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Colors.gold, borderRadius: 3 },
  ymsLink:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.xs, padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border },
  ymsLinkText: { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },

  infoCard:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  infoRow:     { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  infoIconBox: { width: 32, height: 32, borderRadius: Radius.sm, backgroundColor: Colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  infoLabel:   { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  infoVal:     { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  infoDivider: { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },

  menuCard:    { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  menuSep:     { height: 1, backgroundColor: Colors.border, marginLeft: 56 + Spacing.md * 2 },
});

const pm = StyleSheet.create({
  overlay:  { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:    { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '85%', gap: Spacing.md },
  handle:   { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  titre:    { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  listCard: { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden' },
  closeBtn: { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  closeBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const lm = StyleSheet.create({
  overlay:   { flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  box:       { backgroundColor: Colors.surface, borderRadius: Radius.xxl, padding: Spacing.xl, alignItems: 'center', gap: Spacing.md, width: '100%', ...Shadow.lg },
  iconWrap:  { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.errorLight, alignItems: 'center', justifyContent: 'center' },
  titre:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  sub:       { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, textAlign: 'center', lineHeight: 22 },
  btnConfirm:    { backgroundColor: Colors.error, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', width: '100%', ...Shadow.sm },
  btnConfirmText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnCancel:     { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', width: '100%' },
  btnCancelText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
});

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
});