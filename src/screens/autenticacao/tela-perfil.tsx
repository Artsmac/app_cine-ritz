import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { ProfileAvatar } from '@/components/cineritz/brand-assets';
import { CINERITZ_COLORS, CineRitzShell } from '@/components/cineritz/cine-ritz-shell';

export function TelaPerfil() {
  const params = useLocalSearchParams<{ email?: string }>();
  const initialEmail = typeof params.email === 'string' ? params.email : '';

  const [email, setEmail] = useState(initialEmail);
  const [fullName, setFullName] = useState('');

  return (
    <CineRitzShell>
      <View style={styles.container}>
        <View style={styles.avatarContainer}>
          <ProfileAvatar size={196} />
        </View>

        <View style={styles.form}>
          <View style={styles.row}>
            <Text style={styles.emailLabel}>Email:</Text>
            <TextInput
              style={styles.emailInput}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Email"
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.nameLabel}>{'Nome e\nsobrenome:'}</Text>
            <TextInput
              style={styles.nameInput}
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
              accessibilityLabel="Nome e sobrenome"
            />
          </View>
        </View>
      </View>
    </CineRitzShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 56,
    paddingBottom: 64,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 72,
  },
  form: {
    width: '100%',
    gap: 28,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emailLabel: {
    fontSize: 18,
    color: '#000000',
  },
  emailInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: CINERITZ_COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 15,
    color: CINERITZ_COLORS.textDark,
    backgroundColor: CINERITZ_COLORS.background,
  },
  nameLabel: {
    fontSize: 18,
    lineHeight: 22,
    color: '#000000',
  },
  nameInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: CINERITZ_COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 15,
    color: CINERITZ_COLORS.textDark,
    backgroundColor: CINERITZ_COLORS.background,
  },
});
