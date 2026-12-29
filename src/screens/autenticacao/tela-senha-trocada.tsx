import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { SuccessCheckIcon } from '@/components/cineritz/brand-assets';
import { CINERITZ_COLORS, CineRitzShell } from '@/components/cineritz/cine-ritz-shell';

export function TelaSenhaTrocada() {
  const handleBackToLogin = () => {
    router.replace('/');
  };

  return (
    <CineRitzShell>
      <View style={styles.container}>
        <Text style={styles.title}>{'Senha trocada\ncom sucesso!'}</Text>

        <View style={styles.iconWrapper}>
          <SuccessCheckIcon size={62} />
        </View>

        <Text style={styles.subtitle}>
          {'Verifique seu e-mail e confirme a\nalteração da senha'}
        </Text>

        <TouchableOpacity
          style={styles.backLink}
          onPress={handleBackToLogin}
          activeOpacity={0.7}
          accessibilityRole="button"
        >
          <Text style={styles.backLinkText}>Voltar para o login</Text>
        </TouchableOpacity>
      </View>
    </CineRitzShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 72,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 42,
  },
  iconWrapper: {
    marginBottom: 56,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    color: CINERITZ_COLORS.text,
    textAlign: 'center',
    marginBottom: 32,
  },
  backLink: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  backLinkText: {
    fontSize: 14,
    fontWeight: '500',
    color: CINERITZ_COLORS.link,
  },
});
