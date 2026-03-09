import React from 'react';
import {
  TouchableOpacity, Text, StyleSheet,
  ActivityIndicator, View, StyleProp, ViewStyle,
} from 'react-native';
import { Colors, FontFamily, FontSize, Radius, Spacing } from '../../constants';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  label, onPress,
  variant  = 'primary',
  size     = 'md',
  loading, disabled, fullWidth, style,
}) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        s.base,
        s[variant],
        s[`sz_${size}`],
        fullWidth  && s.fullWidth,
        isDisabled && s.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.82}
    >
      {loading
        ? <ActivityIndicator color={variant === 'outline' ? Colors.primary : Colors.white} size="small" />
        : <Text style={[s.label, s[`lbl_${variant}`], s[`lbl_sz_${size}`]]}>{label}</Text>
      }
    </TouchableOpacity>
  );
};

const s = StyleSheet.create({
  base: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Variantes
  primary: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  gold: {
    backgroundColor: Colors.gold,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 8,
    elevation: 4,
  },
  outline: {
    backgroundColor: Colors.transparent,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  ghost: {
    backgroundColor: Colors.transparent,
  },
  // Tailles
  sz_sm: { paddingVertical: Spacing.xs,      paddingHorizontal: Spacing.md,  minHeight: 36 },
  sz_md: { paddingVertical: Spacing.sm + 2,  paddingHorizontal: Spacing.xl,  minHeight: 50 },
  sz_lg: { paddingVertical: Spacing.md,      paddingHorizontal: Spacing.xxl, minHeight: 56 },
  // État
  disabled:  { opacity: 0.45 },
  fullWidth: { width: '100%' },
  // Labels
  label:       { fontFamily: FontFamily.bold, letterSpacing: 0.4 },
  lbl_primary: { color: Colors.white },
  lbl_gold:    { color: Colors.primaryDark },
  lbl_outline: { color: Colors.primary },
  lbl_ghost:   { color: Colors.primary },
  lbl_sz_sm:   { fontSize: FontSize.sm },
  lbl_sz_md:   { fontSize: FontSize.md },
  lbl_sz_lg:   { fontSize: FontSize.lg },
});