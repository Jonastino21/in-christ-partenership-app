import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, KeyboardAvoidingView, Platform, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, FontFamily, FontSize, Spacing, Radius } from '../../constants';
import { Button } from '../../components/ui/Button';
import { Input }  from '../../components/ui/Input';
import { mockRegister } from '../../mock/auth';
import type { AuthStackParamList } from '../../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', telephone: '', password: '', confirm: '' });
  const [loading,  setLoading]  = useState(false);
  const [showModal,setShowModal]= useState(false);
  const [errors,   setErrors]   = useState<Partial<typeof form> & { global?: string }>({});

  const set = (key: keyof typeof form) => (val: string) =>
    setForm(f => ({ ...f, [key]: val }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.prenom.trim())          e.prenom    = 'Prénom requis';
    if (!form.nom.trim())             e.nom       = 'Nom requis';
    if (!form.email.trim())           e.email     = 'Email requis';
    else if (!form.email.includes('@'))e.email    = 'Email invalide';
    if (!form.telephone.trim())       e.telephone = 'Téléphone requis';
    if (!form.password)               e.password  = 'Mot de passe requis';
    else if (form.password.length < 6)e.password  = 'Min. 6 caractères';
    if (form.confirm !== form.password)e.confirm  = 'Les mots de passe ne correspondent pas';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const ok = await mockRegister({
        nom: form.nom, prenom: form.prenom,
        email: form.email.trim().toLowerCase(),
        telephone: form.telephone, password: form.password,
      });
      if (ok) setShowModal(true);
      else setErrors({ global: 'Cet email est déjà utilisé.' });
    } catch (_) {
      setErrors({ global: 'Une erreur est survenue.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* Header */}
          <View style={s.header}>
            <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
              <Text style={s.backIcon}>←</Text>
            </TouchableOpacity>
            <Text style={s.title}>Rejoignez la famille</Text>
            <Text style={s.subtitle}>Créez votre compte Family in Christ</Text>
          </View>

          <View style={s.form}>
            {!!errors.global && (
              <View style={s.errorBanner}>
                <Text style={s.errorBannerText}>❌ {errors.global}</Text>
              </View>
            )}

            {/* Prénom + Nom */}
            <View style={s.row}>
              <Input label="Prénom" value={form.prenom} onChangeText={set('prenom')}
                placeholder="Jean" error={errors.prenom} style={{ flex: 1 }} />
              <Input label="Nom" value={form.nom} onChangeText={set('nom')}
                placeholder="Rakoto" error={errors.nom} style={{ flex: 1 }} />
            </View>

            <Input label="Email" value={form.email} onChangeText={set('email')}
              placeholder="votre@email.com" keyboardType="email-address"
              autoCapitalize="none" error={errors.email}
              style={{ marginTop: Spacing.lg }} />

            <Input label="Téléphone" value={form.telephone} onChangeText={set('telephone')}
              placeholder="+261 34 00 000 00" keyboardType="phone-pad"
              error={errors.telephone} style={{ marginTop: Spacing.lg }} />

            <Input label="Mot de passe" value={form.password} onChangeText={set('password')}
              placeholder="Min. 6 caractères" password error={errors.password}
              style={{ marginTop: Spacing.lg }} />

            <Input label="Confirmer le mot de passe" value={form.confirm} onChangeText={set('confirm')}
              placeholder="••••••••" password error={errors.confirm}
              style={{ marginTop: Spacing.lg }} />

            <Button label="Créer mon compte" onPress={handleRegister}
              loading={loading} fullWidth size="lg"
              style={{ marginTop: Spacing.xxl }} />

            <TouchableOpacity style={s.loginBtn} onPress={() => navigation.navigate('Login')}>
              <Text style={s.loginText}>
                Déjà un compte ? <Text style={s.loginLink}>Se connecter</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal succès */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modalBox}>
            <Text style={s.modalEmoji}>🎉</Text>
            <Text style={s.modalTitle}>Inscription réussie !</Text>
            <Text style={s.modalText}>
              Votre compte est en cours de validation.{'\n'}
              Un responsable vous contactera pour un entretien.{'\n'}
              Vous recevrez une notification une fois votre compte activé.
            </Text>
            <Button label="OK, compris !" onPress={() => {
              setShowModal(false);
              navigation.navigate('Login');
            }} fullWidth style={{ marginTop: Spacing.lg }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: Colors.bg },
  scroll: { flexGrow: 1, paddingBottom: Spacing.huge },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: Spacing.lg, paddingBottom: Spacing.xxxl,
    paddingHorizontal: Spacing.xl, gap: Spacing.sm,
  },
  backBtn:  { padding: Spacing.sm, marginBottom: Spacing.sm },
  backIcon: { fontSize: 22, color: Colors.white },
  title:    { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.white ,textAlign: 'center'},
  subtitle: { fontFamily: FontFamily.regular, fontSize: FontSize.md, color: 'rgba(255,255,255,0.65)' ,textAlign: 'center'},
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
  row:      { flexDirection: 'row', gap: Spacing.md },
  loginBtn: { alignItems: 'center', marginTop: Spacing.xl },
  loginText:{ fontFamily: FontFamily.regular, fontSize: FontSize.md, color: Colors.textMedium },
  loginLink:{ fontFamily: FontFamily.bold, color: Colors.primary },
  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: Colors.overlay,
    alignItems: 'center', justifyContent: 'center', padding: Spacing.xl,
  },
  modalBox: {
    backgroundColor: Colors.surface, borderRadius: Radius.xl,
    padding: Spacing.xxl, alignItems: 'center', gap: Spacing.md,
    width: '100%',
  },
  modalEmoji: { fontSize: 48 },
  modalTitle: { fontFamily: FontFamily.extraBold, fontSize: FontSize.xxl, color: Colors.primary },
  modalText:  {
    fontFamily: FontFamily.regular, fontSize: FontSize.md,
    color: Colors.textMedium, textAlign: 'center', lineHeight: 22,
  },
});