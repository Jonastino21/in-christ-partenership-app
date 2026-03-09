import React from 'react';
import {
  Modal, View, Text, StyleSheet,
  ScrollView, TouchableOpacity,
} from 'react-native';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { useNotifStore, Notif } from '../../store/notifStore';

const TYPE_EMOJI: Record<Notif['type'], string> = {
  yms:        '📚',
  don:        '💝',
  communaute: '💬',
  general:    '🔔',
};

const NotifItem = ({ notif, onPress }: { notif: Notif; onPress: () => void }) => {
  const date = new Date(notif.date);
  const diff = Math.floor((Date.now() - date.getTime()) / 60000);
  const label = diff < 60
    ? `Il y a ${diff} min`
    : diff < 1440
    ? `Il y a ${Math.floor(diff / 60)}h`
    : `Il y a ${Math.floor(diff / 1440)}j`;

  return (
    <TouchableOpacity
      style={[ni.row, !notif.lue && ni.rowUnread]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[ni.iconBox, !notif.lue && ni.iconBoxUnread]}>
        <Text style={ni.icon}>{TYPE_EMOJI[notif.type]}</Text>
      </View>
      <View style={ni.content}>
        <Text style={[ni.titre, !notif.lue && ni.titreUnread]}>{notif.titre}</Text>
        <Text style={ni.corps} numberOfLines={2}>{notif.corps}</Text>
        <Text style={ni.date}>{label}</Text>
      </View>
      {!notif.lue && <View style={ni.dot} />}
    </TouchableOpacity>
  );
};

interface Props {
  visible:  boolean;
  onClose:  () => void;
}

export const NotifPanel = ({ visible, onClose }: Props) => {
  const { notifs, nonLues, markAllAsRead, markAsRead } = useNotifStore();

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={s.overlay}>
        <View style={s.sheet}>
          <View style={s.handle} />

          <View style={s.header}>
            <Text style={s.titre}>🔔 Notifications</Text>
            {nonLues > 0 && (
              <TouchableOpacity onPress={markAllAsRead}>
                <Text style={s.markAll}>Tout lire</Text>
              </TouchableOpacity>
            )}
          </View>

          {nonLues > 0 && (
            <View style={s.unreadBanner}>
              <Text style={s.unreadText}>{nonLues} non lue{nonLues > 1 ? 's' : ''}</Text>
            </View>
          )}

          <ScrollView showsVerticalScrollIndicator={false} style={s.list}>
            {notifs.length === 0 ? (
              <View style={s.empty}>
                <Text style={s.emptyEmoji}>📭</Text>
                <Text style={s.emptyText}>Aucune notification</Text>
              </View>
            ) : (
              notifs.map((n, i) => (
                <View key={n.id}>
                  <NotifItem notif={n} onPress={() => markAsRead(n.id)} />
                  {i < notifs.length - 1 && <View style={s.divider} />}
                </View>
              ))
            )}
            <View style={{ height: Spacing.xl }} />
          </ScrollView>

          <TouchableOpacity style={s.closeBtn} onPress={onClose}>
            <Text style={s.closeBtnText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const ni = StyleSheet.create({
  row:          { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, padding: Spacing.md },
  rowUnread:    { backgroundColor: Colors.primary + '06' },
  iconBox:      { width: 44, height: 44, borderRadius: Radius.md, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  iconBoxUnread:{ backgroundColor: Colors.primary + '15' },
  icon:         { fontSize: 22 },
  content:      { flex: 1, gap: 2 },
  titre:        { fontFamily: FontFamily.medium, fontSize: FontSize.md, color: Colors.textDark },
  titreUnread:  { fontFamily: FontFamily.bold },
  corps:        { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textMedium, lineHeight: 18 },
  date:         { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textLight },
  dot:          { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginTop: 6, flexShrink: 0 },
});

const s = StyleSheet.create({
  overlay:      { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
  sheet:        { backgroundColor: Colors.surface, borderTopLeftRadius: Radius.xxl, borderTopRightRadius: Radius.xxl, padding: Spacing.xl, maxHeight: '85%' },
  handle:       { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: Spacing.md },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.sm },
  titre:        { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.textDark },
  markAll:      { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
  unreadBanner: { backgroundColor: Colors.primary + '12', borderRadius: Radius.md, padding: Spacing.sm, marginBottom: Spacing.sm, alignItems: 'center' },
  unreadText:   { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
  list:         { marginBottom: Spacing.md },
  divider:      { height: 1, backgroundColor: Colors.border, marginLeft: 60 },
  empty:        { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md },
  emptyEmoji:   { fontSize: 48 },
  emptyText:    { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textLight },
  closeBtn:     { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center' },
  closeBtnText: { fontFamily: FontFamily.bold, fontSize: FontSize.md, color: Colors.white },
});