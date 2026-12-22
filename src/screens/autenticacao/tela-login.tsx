import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';
import { useTheme } from '../../contexts/ThemeContext';

function formatLoginIdentifier(value: string): string {
  if (/[a-zA-Z@]/.test(value)) return value;
  const digits = value.replace(/\D/g, '').slice(0,11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1.$2")
}

export function TelaLogin({navigation}: any) {
  const {theme} = useTheme();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!identifier.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Preencha seu e-mail ou CPF e sua senha.');
      return;
    }
    Alert.alert("Login realizado", `Bem-vindo(a), ${identifier}!`)
  };

  const handleGoogleLogin = () => {
    Alert.alert('Entrar com Google', 'Fluxo de autenticação Google (OAuth) será conectado ao backend/Firebase.');
  }
};

