import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Colors, FontFamily, FontSize, Spacing, Radius } from '../../constants';

interface Props {
  count?: number;       // nb de notifs non lues (0 = pas de badge)
  onPress?: () => void;
  light?: boolean;      // true = icône blanche (sur fond sombre)
}

export const NotifBell = ({ count = 0, onPress, light = true }: Props) => (
  <TouchableOpacity style={s.btn} onPress={onPress} activeOpacity={0.7}>
    <Text style={[s.icon, light && s.iconLight]}>🔔</Text>
    {count > 0 && (
      <View style={s.badge}>
        <Text style={s.badgeText}>{count > 99 ? '99+' : count}</Text>
      </View>
    )}
  </TouchableOpacity>
);

const s = StyleSheet.create({
  btn:       { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  icon:      { fontSize: 22 },
  iconLight: { },   // l'emoji 🔔 s'affiche bien sur fond sombre sans filtre
  badge:     {
    position: 'absolute', top: 4, right: 4,
    minWidth: 18, height: 18, borderRadius: 9,
    backgroundColor: Colors.error,
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2, borderColor: Colors.primary,
  },
  badgeText: { fontFamily: FontFamily.extraBold, fontSize: 9, color: Colors.white, lineHeight: 12 },
});