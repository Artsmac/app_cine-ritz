import { router } from 'expo-router';
import { User } from 'lucide-react-native';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CineRitzFooterLogo, CineRitzHeaderLogo } from './brand-assets';

export const CINERITZ_COLORS = {
  dark: '#131313',
  primary: '#DD021C',
  link: '#155487',
  background: '#FFFFFF',
  text: '#333333',
  textDark: '#262626',
  textMuted: '#CCCCCC',
  border: '#333333',
  success: '#4ECB71',
  avatarBg: '#D9D9D9',
} as const;

type CineRitzHeaderProps = {
  onPressLogo?: () => void;
  onPressProfile?: () => void;
};

export function CineRitzHeader({ onPressLogo, onPressProfile }: CineRitzHeaderProps) {
  const insets = useSafeAreaInsets();

  const handleLogoPress = () => {
    if (onPressLogo) {
      onPressLogo();
      return;
    }
    router.replace('/');
  };

  const handleProfilePress = () => {
    if (onPressProfile) {
      onPressProfile();
      return;
    }
    router.push('/perfil');
  };

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <View style={styles.headerContent}>
        <View style={styles.headerSideSpacer} />

        <TouchableOpacity
          onPress={handleLogoPress}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ir para o início"
        >
          <CineRitzHeaderLogo size={42} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.profileButton}
          onPress={handleProfilePress}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Abrir perfil"
        >
          <User size={26} color="#FFFFFF" strokeWidth={1.6} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export function CineRitzFooter() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
      <CineRitzFooterLogo size={102} />

      <Text style={styles.footerHeading}>ATENDIMENTO</Text>
      <Text style={styles.footerInfo}>(37) 3216 5244</Text>
      <Text style={styles.footerInfo}>patio@patiodivinopolis.com.br</Text>

      <Text style={styles.footerCopyright}>
        © Copyright 2023 - CineRitz Divinópolis | Todos os Direitos Reservados
      </Text>
    </View>
  );
}

type CineRitzShellProps = {
  children: React.ReactNode;
  onPressLogo?: () => void;
  onPressProfile?: () => void;
  showHeader?: boolean;
  showFooter?: boolean;
};

export function CineRitzShell({
  children,
  onPressLogo,
  onPressProfile,
  showHeader = true,
  showFooter = true,
}: CineRitzShellProps) {
  return (
    <View style={styles.root}>
      {showHeader && (
        <CineRitzHeader onPressLogo={onPressLogo} onPressProfile={onPressProfile} />
      )}

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.body}>{children}</View>
          {showFooter && <CineRitzFooter />}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: CINERITZ_COLORS.dark,
  },
  flex: {
    flex: 1,
  },
  header: {
    backgroundColor: CINERITZ_COLORS.dark,
  },
  headerContent: {
    height: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSideSpacer: {
    width: 36,
  },
  profileButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
    backgroundColor: CINERITZ_COLORS.dark,
  },
  scrollContent: {
    flexGrow: 1,
  },
  body: {
    flexGrow: 1,
    backgroundColor: CINERITZ_COLORS.background,
  },
  footer: {
    backgroundColor: CINERITZ_COLORS.dark,
    alignItems: 'center',
    paddingTop: 28,
    paddingHorizontal: 20,
  },
  footerHeading: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 8,
    letterSpacing: 0.4,
  },
  footerInfo: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '400',
    marginBottom: 6,
  },
  footerCopyright: {
    color: CINERITZ_COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 28,
  },
});
