import { router } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { GoogleIcon } from '@/components/cineritz/brand-assets';
import { CINERITZ_COLORS, CineRitzShell } from '@/components/cineritz/cine-ritz-shell';

function formatLoginIdentifier(value: string): string {
  if (/[a-zA-Z@]/.test(value)) return value;
  const digits = value.replace(/\D/g, '').slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function TelaLogin() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleIdentifierChange = (text: string) => {
    setIdentifier(formatLoginIdentifier(text));
  };

  const handleLogin = () => {
    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier || !password.trim()) {
      Alert.alert('Atenção', 'Preencha seu e-mail ou CPF e sua senha.');
      return;
    }

    router.push({
      pathname: '/perfil',
      params: { email: trimmedIdentifier },
    });
  };

  const handleForgotPassword = () => {
    router.push('/nova-senha');
  };

  const handleGoogleLogin = () => {
    Alert.alert(
      'Entrar com o Google',
      'Fluxo de autenticação Google (OAuth) será conectado ao backend/Firebase.'
    );
  };

  return (
    <CineRitzShell>
      <View style={styles.container}>
        <Text style={styles.title}>Entrar</Text>
        <Text style={styles.subtitle}>
          Realize o seu login e tenha acesso a suas compras e descontos exclusivos.
        </Text>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>E-mail ou CPF</Text>
            <TextInput
              style={styles.input}
              value={identifier}
              onChangeText={handleIdentifierChange}
              placeholder="089 999 587 28"
              placeholderTextColor="#666666"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              textAlign="center"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.passwordWrapper}>
              <TextInput
                style={styles.passwordInput}
                value={password}
                onChangeText={setPassword}
                placeholder="**********"
                placeholderTextColor="#666666"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                textAlign="center"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword((prev) => !prev)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? (
                  <EyeOff size={18} color={CINERITZ_COLORS.text} />
                ) : (
                  <Eye size={18} color={CINERITZ_COLORS.text} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.forgotPasswordButton}
            onPress={handleForgotPassword}
            activeOpacity={0.7}
          >
            <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleLogin}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Entrar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.dividerText}>ou</Text>

        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleLogin}
          activeOpacity={0.75}
          accessibilityRole="button"
        >
          <GoogleIcon size={24} />
          <Text style={styles.googleButtonText}>Entrar com o Google</Text>
        </TouchableOpacity>
      </View>
    </CineRitzShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 40,
    paddingBottom: 44,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: CINERITZ_COLORS.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    color: CINERITZ_COLORS.text,
    textAlign: 'center',
    paddingHorizontal: 8,
    marginBottom: 40,
  },
  form: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 11,
    color: CINERITZ_COLORS.text,
    marginBottom: 4,
    marginLeft: 2,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: CINERITZ_COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: CINERITZ_COLORS.textDark,
    backgroundColor: CINERITZ_COLORS.background,
  },
  passwordWrapper: {
    height: 46,
    borderWidth: 1,
    borderColor: CINERITZ_COLORS.border,
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: CINERITZ_COLORS.background,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 40,
    fontSize: 15,
    color: CINERITZ_COLORS.textDark,
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    padding: 4,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 24,
    paddingVertical: 4,
  },
  forgotPasswordText: {
    fontSize: 11,
    color: CINERITZ_COLORS.link,
  },
  primaryButton: {
    height: 44,
    borderRadius: 8,
    backgroundColor: CINERITZ_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  dividerText: {
    fontSize: 12,
    color: CINERITZ_COLORS.textDark,
    textAlign: 'center',
    marginBottom: 18,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: CINERITZ_COLORS.primary,
  },
});
