import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types';
import { Colors, FontFamily, FontSize, Spacing, Radius, Shadow } from '../../constants';
import { Button } from '../../components/ui/Button';
import { Input }  from '../../components/ui/Input';
import { useAuthStore } from '../../store/authStore';
import { mockLogin }    from '../../mock/auth';
import type { AuthStackParamList } from '../../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { login } = useAuthStore();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState<{ email?: string; password?: string; global?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim())             e.email    = 'Email requis';
    else if (!email.includes('@')) e.email    = 'Email invalide';
    if (!password)                 e.password = 'Mot de passe requis';
    else if (password.length < 6)  e.password = 'Min. 6 caractères';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      const result = await mockLogin(email.trim().toLowerCase(), password);
      if (result) {
        login(result.user, result.token);
        rootNav.navigate('Main');
      } else {
        setErrors({ global: 'Email ou mot de passe incorrect' });
      }
    } catch (_) {
      setErrors({ global: 'Une erreur est survenue. Réessayez.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* Header bleu */}
          <View style={s.header}>
            <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
              <Text style={s.backIcon}>←</Text>
            </TouchableOpacity>
            <View style={s.logoCircle}>
              <Text style={s.logoText}>ICP</Text>
            </View>
            <Text style={s.title}>Bon retour</Text>
            <Text style={s.subtitle}>Connectez-vous à votre compte</Text>
          </View>

          {/* Formulaire */}
          <View style={s.form}>
            {!!errors.global && (
              <View style={s.errorBanner}>
                <Text style={s.errorBannerText}>❌ {errors.global}</Text>
              </View>
            )}

            <Input label="Email" value={email} onChangeText={setEmail}
              placeholder="votre@email.com" keyboardType="email-address"
              autoCapitalize="none" error={errors.email} />

            <Input label="Mot de passe" value={password} onChangeText={setPassword}
              placeholder="••••••••" password error={errors.password}
              style={{ marginTop: Spacing.lg }} />

            <TouchableOpacity style={s.forgotBtn}>
              <Text style={s.forgotText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>

            <Button label="Se connecter" onPress={handleLogin}
              loading={loading} fullWidth size="lg"
              style={{ marginTop: Spacing.xxl }} />

            <View style={s.separator}>
              <View style={s.sepLine} /><Text style={s.sepText}>ou</Text><View style={s.sepLine} />
            </View>

            <TouchableOpacity style={s.registerBtn} onPress={() => navigation.navigate('Register')}>
              <Text style={s.registerText}>
                Pas encore inscrit ? <Text style={s.registerLink}>Créer un compte</Text>
              </Text>
            </TouchableOpacity>

            {/* Comptes de test */}
            <View style={s.testAccount}>
              <Text style={s.testTitle}>🧪 Comptes de test</Text>
              <Text style={s.testLine}>membre@icp.mg · password123</Text>
              <Text style={s.testLine}>attente@icp.mg · password123</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flexGrow: 1, paddingBottom: Spacing.huge },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: Spacing.lg, paddingBottom: Spacing.xxxl,
    paddingHorizontal: Spacing.xl, alignItems: 'center', gap: Spacing.sm,
  },
  backBtn: { position: 'absolute', top: Spacing.lg, left: Spacing.lg, padding: Spacing.sm },
  backIcon: { fontSize: 22, color: Colors.white },
  logoCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: Colors.primaryLight,
    borderWidth: 2.5, borderColor: Colors.gold,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs,
  },
  logoText:  { fontFamily: FontFamily.extraBold, fontSize: FontSize.xl, color: Colors.gold },
  title:     { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white },
  subtitle:  { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.65)' },
  form: {
    padding: Spacing.xl, marginTop: -Spacing.lg,
    backgroundColor: Colors.bg, borderTopLeftRadius: Spacing.xl,
    borderTopRightRadius: Spacing.xl, flex: 1,
  },
  errorBanner: {
    backgroundColor: '#FDEDEC', borderRadius: Radius.md,
    borderWidth: 1, borderColor: Colors.error + '44',
    padding: Spacing.md, marginBottom: Spacing.lg,
  },
  errorBannerText: { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.error },
  forgotBtn:   { alignSelf: 'flex-end', marginTop: Spacing.sm },
  forgotText:  { fontFamily: FontFamily.medium, fontSize: FontSize.sm, color: Colors.primary },
  separator:   { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginVertical: Spacing.xl },
  sepLine:     { flex: 1, height: 1, backgroundColor: Colors.border },
  sepText:     { fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: Colors.textLight },
  registerBtn: { alignItems: 'center' },
  registerText:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium },
  registerLink:{ fontFamily: FontFamily.bold, color: Colors.primary },
  testAccount: {
    marginTop: Spacing.xxl, backgroundColor: Colors.primary + '10',
    borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.primary + '25',
    padding: Spacing.md, gap: Spacing.xs,
  },
  testTitle: { fontFamily: FontFamily.semiBold, fontSize: FontSize.sm, color: Colors.primary },
  testLine:  { fontFamily: FontFamily.regular, fontSize: FontSize.xs, color: Colors.textMedium },
});