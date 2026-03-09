import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StyleProp, ViewStyle, KeyboardTypeOptions,
} from 'react-native';
import { Colors, FontFamily, FontSize, Radius, Spacing, Shadow } from '../../constants';

interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  password?: boolean;
  error?: string;
  style?: StyleProp<ViewStyle>;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export const Input: React.FC<InputProps> = ({
  label, value, onChangeText,
  placeholder, keyboardType = 'default',
  password, error, style, autoCapitalize,
}) => {
  const [focused,   setFocused]   = useState(false);
  const [showPass,  setShowPass]  = useState(false);

  return (
    <View style={[s.wrapper, style]}>
      <Text style={s.label}>{label}</Text>
      <View style={[
        s.inputRow,
        focused && s.focused,
        !!error && s.hasError,
      ]}>
        <TextInput
          style={s.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textLight}
          keyboardType={keyboardType}
          secureTextEntry={password && !showPass}
          autoCapitalize={autoCapitalize ?? (password ? 'none' : 'sentences')}
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={()  => setFocused(false)}
        />
        {password && (
          <TouchableOpacity onPress={() => setShowPass(v => !v)} style={s.eyeBtn}>
            <Text style={s.eyeIcon}>{showPass ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={s.errorText}>{error}</Text>}
    </View>
  );
};

const s = StyleSheet.create({
  wrapper: { gap: Spacing.xs },

  label: {
    fontFamily: FontFamily.semiBold,
    fontSize:   FontSize.sm,
    color:      Colors.textDark,
  },

  inputRow: {
    flexDirection:   'row',
    alignItems:      'center',
    backgroundColor: Colors.surface,
    borderRadius:    Radius.md,
    borderWidth:     1.5,
    borderColor:     Colors.border,
    paddingHorizontal: Spacing.md,
    minHeight: 50,
    ...Shadow.sm,
  },
  focused:  { borderColor: Colors.primary, borderWidth: 2 },
  hasError: { borderColor: Colors.error },

  input: {
    flex:        1,
    fontFamily:  FontFamily.regular,
    fontSize:    FontSize.md,
    color:       Colors.textDark,
    paddingVertical: Spacing.sm,
  },

  eyeBtn:  { padding: Spacing.xs },
  eyeIcon: { fontSize: 16 },

  errorText: {
    fontFamily: FontFamily.regular,
    fontSize:   FontSize.xs,
    color:      Colors.error,
    marginTop:  2,
  },
});