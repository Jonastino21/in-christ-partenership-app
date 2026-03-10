import React from 'react';
import {
  Modal, View, Text, StyleSheet,
  ScrollView, TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { useNotifStore, Notif } from '../../store/notifStore';

const TYPE_CFG: Record<Notif['type'], {
  icon: keyof typeof MaterialIcons.glyphMap; bg: string; color: string;
}> = {
  yms:        { icon: 'school',              bg: Colors.surfaceAlt,   color: Colors.primary },
  don:        { icon: 'volunteer-activism',  bg: Colors.successLight, color: Colors.success },
  communaute: { icon: 'forum',              bg: '#F3E8FF',           color: '#7C3AED' },
  general:    { icon: 'notifications',      bg: Colors.infoLight,    color: Colors.info },
};

// ── Temps relatif ─────────────────────────────────────────
const tempsRelatif = (date: string) => {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (diff < 1)   return "À l'instant";
  if (diff < 60)  return `Il y a ${diff} min`;
  if (diff < 1440)return `Il y a ${Math.floor(diff / 60)}h`;
  return `Il y a ${Math.floor(diff / 1440)}j`;
};

// ── Notif Item ────────────────────────────────────────────
const NotifItem = ({ notif, onPress, isLast }: {
  notif: Notif; onPress: () => void; isLast: boolean;
}) => {
  const cfg = TYPE_CFG[notif.type] ?? TYPE_CFG.general;
  return (
    <>
      <TouchableOpacity
        style={[ni.row, !notif.lue && ni.rowUnread]}
        onPress={onPress}
        activeOpacity={0.78}
      >
        <View style={[ni.iconBox, { backgroundColor: cfg.bg }]}>
          <MaterialIcons name={cfg.icon} size={20} color={cfg.color} />
        </View>
        <View style={ni.content}>
          <Text style={[ni.titre, !notif.lue && ni.titreUnread]} numberOfLines={1}>
            {notif.titre}
          </Text>
          <Text style={ni.corps} numberOfLines={2}>{notif.corps}</Text>
          <Text style={ni.date}>{tempsRelatif(notif.date)}</Text>
        </View>
        {!notif.lue && <View style={ni.dot} />}
      </TouchableOpacity>
      {!isLast && <View style={ni.sep} />}
    </>
  );
};

// ── Panel ─────────────────────────────────────────────────
interface Props {
  visible: boolean;
  onClose: () => void;
}

export const NotifPanel = ({ visible, onClose }: Props) => {
  const { notifs, nonLues, markAllAsRead, markAsRead } = useNotifStore();

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={s.overlay}>
        <View style={s.sheet}>
          <View style={s.handle} />

          <View style={s.header}>
            <View style={s.headerLeft}>
              <Text style={s.titre}>Notifications</Text>
              {nonLues > 0 && (
                <View style={s.countBadge}>
                  <Text style={s.countBadgeText}>{nonLues}</Text>
                </View>
              )}
            </View>
            {nonLues > 0 && (
              <TouchableOpacity style={s.markAllBtn} onPress={markAllAsRead} activeOpacity={0.7}>
                <MaterialIcons name="done-all" size={16} color={Colors.primary} />
                <Text style={s.markAllText}>Tout lire</Text>
              </TouchableOpacity>
            )}
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={s.list}>
            {notifs.length === 0 ? (
              <View style={s.empty}>
                <MaterialIcons name="notifications-none" size={44} color={Colors.border} />
                <Text style={s.emptyText}>Aucune notification</Text>
              </View>
            ) : (
              <View style={s.listCard}>
                {notifs.map((n, i, arr) => (
                  <NotifItem
                    key={n.id}
                    notif={n}
                    onPress={() => markAsRead(n.id)}
                    isLast={i === arr.length - 1}
                  />
                ))}
              </View>
            )}
            <View style={{ height: Spacing.xl }} />
          </ScrollView>

          <TouchableOpacity style={s.closeBtn} onPress={onClose} activeOpacity={0.85}>
            <Text style={s.closeBtnText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// ── Styles ────────────────────────────────────────────────
const ni = StyleSheet.create({
  row:          { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  rowUnread:    { backgroundColor: Colors.primary + '05' },
  iconBox:      { width: 42, height: 42, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content:      { flex: 1, gap: 3 },
  titre:        { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  titreUnread:  { fontFamily: FontFamily.bold },
  corps:        { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight, lineHeight: 18 },
  date:         { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textXLight },
  dot:          { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginTop: 6, flexShrink: 0 },
  sep:          { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
});

const s = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:        { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '88%', gap: Spacing.md },
  handle:       { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center' },

  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft:   { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  titre:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  countBadge:   { minWidth: 22, height: 22, borderRadius: 11, backgroundColor: Colors.error, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  countBadgeText:{ fontFamily: FontFamily.extraBold, fontSize: 11, color: Colors.white },
  markAllBtn:   { flexDirection: 'row', alignItems: 'center', gap: 4 },
  markAllText:  { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },

  list:         { },
  listCard:     { backgroundColor: Colors.surface, borderRadius: Radius.xl, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.xs },
  empty:        { alignItems: 'center', padding: Spacing.xxxl, gap: Spacing.md },
  emptyText:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },

  closeBtn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', ...Shadow.sm },
  closeBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});