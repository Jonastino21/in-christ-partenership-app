import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Modal, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../constants';
import { useAuthStore } from '../store/authStore';
import { useYmsStore }  from '../store/ymsStore';
import { MOCK_PARTENAIRES } from '../mock';

// ── Partenaire Card ───────────────────────────────────────
const PartenaireCard = ({ item }: { item: typeof MOCK_PARTENAIRES[0] }) => {
  const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
    'Église': { bg: '#EBF5FB', color: '#2980B9' },
    'ONG':    { bg: '#E8F8EE', color: Colors.success },
    'École':  { bg: Colors.primary + '15', color: Colors.primary },
    'Média':  { bg: '#FDF3E3', color: Colors.warning },
  };
  const tc = TYPE_COLORS[item.type] ?? { bg: Colors.border, color: Colors.textLight };

  return (
    <View style={pc.card}>
      <View style={pc.left}>
        <Text style={pc.emoji}>{item.emoji}</Text>
      </View>
      <View style={pc.content}>
        <View style={pc.topRow}>
          <View style={[pc.badge, { backgroundColor: tc.bg }]}>
            <Text style={[pc.badgeText, { color: tc.color }]}>{item.type}</Text>
          </View>
          <Text style={pc.ville}>📍 {item.ville}</Text>
        </View>
        <Text style={pc.nom}>{item.nom}</Text>
        <Text style={pc.desc} numberOfLines={2}>{item.description}</Text>
        <Text style={pc.contact}>📞 {item.contact}</Text>
      </View>
    </View>
  );
};

// ── Section lien ──────────────────────────────────────────
const LienItem = ({ emoji, label, onPress, danger }: {
  emoji: string; label: string; onPress: () => void; danger?: boolean;
}) => (
  <TouchableOpacity style={li.row} onPress={onPress} activeOpacity={0.75}>
    <Text style={li.emoji}>{emoji}</Text>
    <Text style={[li.label, danger && li.labelDanger]}>{label}</Text>
    <Text style={li.chevron}>›</Text>
  </TouchableOpacity>
);

// ── Écran Visiteur ────────────────────────────────────────
const VisiteurView = () => {
  const navigation = useNavigation<any>();
  return (
    <ScrollView contentContainerStyle={vv.container} showsVerticalScrollIndicator={false}>
      <View style={vv.heroSection}>
        <View style={vv.circle1} /><View style={vv.circle2} />
        <Text style={vv.avatar}>👤</Text>
        <Text style={vv.titre}>Bienvenue !</Text>
        <Text style={vv.sub}>Rejoignez Family in Christ pour accéder à toutes les fonctionnalités</Text>
      </View>

      <View style={vv.actionsSection}>
        <TouchableOpacity style={vv.btnLogin} onPress={() => navigation.navigate('Auth')} activeOpacity={0.85}>
          <Text style={vv.btnLoginText}>🔐  Se connecter</Text>
        </TouchableOpacity>
        <TouchableOpacity style={vv.btnRegister} onPress={() => navigation.navigate('Auth', { screen: 'Register' })} activeOpacity={0.85}>
          <Text style={vv.btnRegisterText}>✨  Créer un compte</Text>
        </TouchableOpacity>
      </View>

      <View style={vv.featuresSection}>
        <Text style={vv.featuresTitle}>Avec un compte membre :</Text>
        {[
          { emoji: '📚', text: 'Accès complet à la formation YMS (18 modules)' },
          { emoji: '💝', text: 'Suivi de vos dons et partenariat financier' },
          { emoji: '💬', text: 'Participation au forum communautaire' },
          { emoji: '📖', text: 'Bibliothèque complète et quiz illimités' },
        ].map((f, i) => (
          <View key={i} style={vv.featureRow}>
            <Text style={vv.featureEmoji}>{f.emoji}</Text>
            <Text style={vv.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>

      {/* Partenaires */}
      <View style={[vv.partenairesSection, { paddingBottom: Spacing.xl }]}>
        <TouchableOpacity style={vv.aproposBtn} onPress={() => navigation.navigate('APropos')} activeOpacity={0.8}>
          <Text style={vv.aproposBtnText}>ℹ️  À propos de l'application</Text>
        </TouchableOpacity>
      </View>
      <View style={vv.partenairesSection}>
        <Text style={vv.sectionTitle}>🤝 Nos Partenaires</Text>
        {MOCK_PARTENAIRES.map(p => <PartenaireCard key={p.id} item={p} />)}
      </View>

      <View style={{ height: Spacing.huge }} />
    </ScrollView>
  );
};

// ── Écran Membre ──────────────────────────────────────────
const MembreView = () => {
  const { user, logout } = useAuthStore();
  const { modules }      = useYmsStore();
  const navigation       = useNavigation<any>();
  const [showPartenaires, setShowPartenaires] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const termines      = modules.filter(m => m.statut === 'termine').length;
  const enCours       = modules.filter(m => m.statut === 'en_cours').length;
  const progressionPct= Math.round((termines / modules.length) * 100);

  const statutConfig: Record<string, { color: string; bg: string; label: string }> = {
    actif:      { color: Colors.success, bg: '#E8F8EE', label: '✅ Actif' },
    en_attente: { color: Colors.warning, bg: '#FDF3E3', label: '⏳ En attente' },
    suspendu:   { color: Colors.error,   bg: '#FDEDEC', label: '🚫 Suspendu' },
    bloque:     { color: Colors.error,   bg: '#FDEDEC', label: '🔒 Bloqué' },
  };
  const sc = statutConfig[user?.statut ?? 'en_attente'];

  const handleLogout = () => {
    setShowLogoutModal(false);
    logout();
  };

  return (
    <ScrollView style={mv.scroll} showsVerticalScrollIndicator={false}>

      {/* Header profil */}
      <View style={mv.header}>
        <View style={mv.circle1} /><View style={mv.circle2} />
        <View style={mv.avatarContainer}>
          <View style={mv.avatarRing}>
            <View style={mv.avatar}>
              <Text style={mv.avatarText}>
                {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
              </Text>
            </View>
          </View>
          <View style={[mv.statutBadge, { backgroundColor: sc.bg }]}>
            <Text style={[mv.statutText, { color: sc.color }]}>{sc.label}</Text>
          </View>
        </View>
        <Text style={mv.nom}>{user?.prenom} {user?.nom}</Text>
        <Text style={mv.email}>{user?.email}</Text>
        <View style={mv.roleBadge}>
          <Text style={mv.roleText}>{user?.role === 'admin' ? '⚡ Admin' : '🙏 Membre'}</Text>
        </View>
      </View>

      {/* Stats YMS */}
      <View style={mv.section}>
        <Text style={mv.sectionTitle}>📊 Ma progression YMS</Text>
        <View style={mv.statsCard}>
          <View style={mv.statsRow}>
            <View style={mv.stat}>
              <Text style={mv.statVal}>{termines}</Text>
              <Text style={mv.statLabel}>Terminés</Text>
            </View>
            <View style={mv.statDiv} />
            <View style={mv.stat}>
              <Text style={mv.statVal}>{enCours}</Text>
              <Text style={mv.statLabel}>En cours</Text>
            </View>
            <View style={mv.statDiv} />
            <View style={mv.stat}>
              <Text style={[mv.statVal, { color: Colors.gold }]}>{progressionPct}%</Text>
              <Text style={mv.statLabel}>Progression</Text>
            </View>
          </View>
          <View style={mv.progressTrack}>
            <View style={[mv.progressFill, { width: `${progressionPct}%` as any }]} />
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('YMS')} style={mv.ymsLink}>
            <Text style={mv.ymsLinkText}>Continuer la formation →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Infos personnelles */}
      <View style={mv.section}>
        <Text style={mv.sectionTitle}>👤 Informations personnelles</Text>
        <View style={mv.infoCard}>
          {[
            { label: 'Prénom',   val: user?.prenom },
            { label: 'Nom',      val: user?.nom },
            { label: 'Email',    val: user?.email },
            { label: 'Rôle',     val: user?.role === 'admin' ? 'Administrateur' : 'Membre' },
          ].map((item, i, arr) => (
            <View key={item.label}>
              <View style={mv.infoRow}>
                <Text style={mv.infoLabel}>{item.label}</Text>
                <Text style={mv.infoVal}>{item.val ?? '—'}</Text>
              </View>
              {i < arr.length - 1 && <View style={mv.infoDivider} />}
            </View>
          ))}
        </View>
      </View>

      {/* Menu rapide */}
      <View style={mv.section}>
        <Text style={mv.sectionTitle}>⚡ Accès rapide</Text>
        <View style={mv.menuCard}>
          <LienItem emoji="📖" label="Bibliothèque"  onPress={() => navigation.navigate('Biblio')} />
          <View style={mv.menuDivider} />
          <LienItem emoji="🎯" label="Quiz bibliques" onPress={() => navigation.navigate('Quiz')} />
          <View style={mv.menuDivider} />
          <LienItem emoji="💝" label="Mes dons"       onPress={() => navigation.navigate('Dons')} />
          <View style={mv.menuDivider} />
          <LienItem emoji="🤝" label="Nos partenaires" onPress={() => setShowPartenaires(true)} />
          <View style={mv.menuDivider} />
          <LienItem emoji="ℹ️" label="À propos" onPress={() => navigation.navigate('APropos')} />
        </View>
      </View>

      {/* Déconnexion */}
      <View style={[mv.section, { paddingBottom: Spacing.lg }]}>
        <View style={mv.menuCard}>
          <LienItem emoji="🚪" label="Se déconnecter" onPress={() => setShowLogoutModal(true)} danger />
        </View>
      </View>

      <View style={{ height: Spacing.huge }} />

      {/* Modal partenaires */}
      <Modal visible={showPartenaires} transparent animationType="slide">
        <View style={pm.overlay}>
          <View style={pm.sheet}>
            <View style={pm.handle} />
            <Text style={pm.titre}>🤝 Nos Partenaires</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {MOCK_PARTENAIRES.map(p => <PartenaireCard key={p.id} item={p} />)}
              <View style={{ height: Spacing.xl }} />
            </ScrollView>
            <TouchableOpacity style={pm.closeBtn} onPress={() => setShowPartenaires(false)}>
              <Text style={pm.closeBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal confirmation déconnexion */}
      <Modal visible={showLogoutModal} transparent animationType="fade">
        <View style={lm.overlay}>
          <View style={lm.box}>
            <Text style={lm.emoji}>🚪</Text>
            <Text style={lm.titre}>Se déconnecter ?</Text>
            <Text style={lm.sub}>Vous devrez vous reconnecter pour accéder à votre compte.</Text>
            <TouchableOpacity style={lm.btnConfirm} onPress={handleLogout}>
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
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      {isLogged ? <MembreView /> : <VisiteurView />}
    </SafeAreaView>
  );
};

// ── Styles ────────────────────────────────────────────────
const pc = StyleSheet.create({
  card:    { flexDirection: 'row', gap: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.sm },
  left:    { width: 48, height: 48, borderRadius: Radius.md, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  emoji:   { fontSize: 26 },
  content: { flex: 1, gap: Spacing.xxs },
  topRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge:   { borderRadius: Radius.round, paddingVertical: 2, paddingHorizontal: Spacing.sm },
  badgeText:{ fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  ville:   { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  nom:     { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textDark },
  desc:    { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMedium, lineHeight: 16 },
  contact: { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs, color: Colors.primary },
});

const li = StyleSheet.create({
  row:        { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.md },
  emoji:      { fontSize: 20, width: 28, textAlign: 'center' },
  label:      { flex: 1, fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  labelDanger:{ color: Colors.error },
  chevron:    { fontSize: 20, color: Colors.textLight },
});

const vv = StyleSheet.create({
  container:       { flexGrow: 1 },
  heroSection:     { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl, paddingBottom: Spacing.xxxl, alignItems: 'center', gap: Spacing.md, overflow: 'hidden' },
  circle1:         { position: 'absolute', width: 260, height: 260, borderRadius: 130, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -80, right: -80 },
  circle2:         { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -40, left: -40 },
  avatar:          { fontSize: 64 },
  titre:           { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxxl, color: Colors.white },
  sub:             { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 22, maxWidth: 280 },
  actionsSection:  { padding: Spacing.xl, gap: Spacing.sm },
  btnLogin:        { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  btnLoginText:    { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnRegister:     { borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  btnRegisterText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.primary },
  featuresSection: { paddingHorizontal: Spacing.xl, gap: Spacing.md },
  featuresTitle:   { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark },
  featureRow:      { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  featureEmoji:    { fontSize: 20, width: 28 },
  featureText:     { flex: 1, fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium, lineHeight: 22 },
  partenairesSection: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl },
  aproposBtn:      { borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginBottom: Spacing.sm },
  aproposBtnText:  { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textMedium },
  sectionTitle:    { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },
});

const mv = StyleSheet.create({
  scroll:  { flex: 1 },
  header:  { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.xxxl, alignItems: 'center', gap: Spacing.sm, overflow: 'hidden' },
  circle1: { position: 'absolute', width: 260, height: 260, borderRadius: 130, borderWidth: 1, borderColor: 'rgba(212,175,55,0.12)', top: -80, right: -80 },
  circle2: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(212,175,55,0.06)', bottom: -40, left: -40 },
  avatarContainer:{ alignItems: 'center', gap: Spacing.xs },
  avatarRing:     { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  avatar:         { width: 76, height: 76, borderRadius: 38, backgroundColor: Colors.primaryLight ?? Colors.primary + '80', alignItems: 'center', justifyContent: 'center' },
  avatarText:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  statutBadge:    { borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md },
  statutText:     { fontFamily: FontFamily.semiBold, fontSize: FontSize.xs },
  nom:            { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.white },
  email:          { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)' },
  roleBadge:      { backgroundColor: Colors.gold + '22', borderRadius: Radius.round, paddingVertical: 4, paddingHorizontal: Spacing.md, borderWidth: 1, borderColor: Colors.gold + '44' },
  roleText:       { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.gold },
  section:        { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl },
  sectionTitle:   { fontFamily: FontFamily.bold, fontSize: FontSize.lg, color: Colors.textDark, marginBottom: Spacing.md },
  statsCard:      { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  statsRow:       { flexDirection: 'row', padding: Spacing.md },
  stat:           { flex: 1, alignItems: 'center', gap: 2 },
  statVal:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  statLabel:      { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  statDiv:        { width: 1, backgroundColor: Colors.border },
  progressTrack:  { height: 6, backgroundColor: Colors.border, margin: Spacing.md, marginTop: 0, borderRadius: 3, overflow: 'hidden' },
  progressFill:   { height: '100%', backgroundColor: Colors.gold, borderRadius: 3 },
  ymsLink:        { padding: Spacing.md, alignItems: 'center', borderTopWidth: 1, borderTopColor: Colors.border },
  ymsLinkText:    { fontFamily: FontFamily.bold, fontSize: FontSize.sm, color: Colors.primary },
  infoCard:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  infoRow:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md },
  infoLabel:      { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  infoVal:        { fontFamily: FontFamily.semiBold, fontSize: FontSize.md, color: Colors.textDark },
  infoDivider:    { height: 1, backgroundColor: Colors.border },
  menuCard:       { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.sm },
  menuDivider:    { height: 1, backgroundColor: Colors.border, marginLeft: 56 },
});

const pm = StyleSheet.create({
  overlay:     { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:       { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '85%', gap: Spacing.md },
  handle:      { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },
  titre:       { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  closeBtn:    { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  closeBtnText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});

const lm = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  box:          { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.xxl, alignItems: 'center', gap: Spacing.md, width: '100%' },
  emoji:        { fontSize: 40 },
  titre:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  sub:          { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight, textAlign: 'center' },
  btnConfirm:   { backgroundColor: Colors.error, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', width: '100%' },
  btnConfirmText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
  btnCancel:    { borderWidth: 2, borderColor: Colors.border, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', width: '100%' },
  btnCancelText:{ fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.textMedium },
});

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
});