import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, FontFamily, Spacing, Radius } from '../../constants';

interface Props {
  count?:   number;
  onPress?: () => void;
  light?:   boolean;
}

export const NotifBell = ({ count = 0, onPress, light = false }: Props) => (
  <TouchableOpacity style={s.btn} onPress={onPress} activeOpacity={0.7}>
    <MaterialIcons
      name="notifications-none"
      size={24}
      color={light ? Colors.white : Colors.textDark}
    />
    {count > 0 && (
      <View style={s.badge}>
        <Text style={s.badgeText}>{count > 99 ? '99+' : count}</Text>
      </View>
    )}
  </TouchableOpacity>
);

const s = StyleSheet.create({
  btn:       { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  badge:     {
    position: 'absolute', top: 4, right: 4,
    minWidth: 17, height: 17, borderRadius: 9,
    backgroundColor: Colors.error,
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 2, borderColor: Colors.white,
  },
  badgeText: { fontFamily: FontFamily.extraBold, fontSize: 9, color: Colors.white, lineHeight: 12 },
});