import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { CINERITZ_COLORS, CineRitzShell } from '@/components/cineritz/cine-ritz-shell';

export function TelaNovaSenha() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleSubmit = () => {
    if (!newPassword.trim() || !confirmPassword.trim()) {
      Alert.alert('Atenção', 'Preencha os dois campos de senha.');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Atenção', 'A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    router.push('/senha-trocada');
  };

  return (
    <CineRitzShell>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <ChevronLeft size={18} color={CINERITZ_COLORS.primary} strokeWidth={2.5} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nova senha</Text>
            <TextInput
              style={styles.input}
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="**********"
              placeholderTextColor="#666666"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              textAlign="center"
              returnKeyType="next"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Repita a senha</Text>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="**********"
              placeholderTextColor="#666666"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              textAlign="center"
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.submitButtonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </CineRitzShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 36,
    paddingTop: 28,
    paddingBottom: 64,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: -16,
    marginBottom: 88,
    gap: 2,
    paddingVertical: 4,
  },
  backText: {
    fontSize: 15,
    fontWeight: '700',
    color: CINERITZ_COLORS.primary,
  },
  form: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    color: CINERITZ_COLORS.text,
    marginBottom: 6,
    marginLeft: 2,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: CINERITZ_COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: CINERITZ_COLORS.textDark,
    backgroundColor: CINERITZ_COLORS.background,
  },
  submitButton: {
    height: 44,
    borderRadius: 8,
    backgroundColor: CINERITZ_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
