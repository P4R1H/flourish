import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './src/hooks/useTheme';

const AppContent = () => {
  const { colors, typography, spacing } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}> 
      <View style={[styles.container, { paddingHorizontal: spacing.lg }]}> 
        <Text style={[typography.headlineMedium, { color: colors.onBackground, textAlign: 'center' }]}> 
          Flourish is ready to bloom 🌿
        </Text>
        <Text style={[typography.bodyMedium, styles.subtitle, { color: colors.onSurface, textAlign: 'center' }]}> 
          Theme system loaded. Let's start building the experience.
        </Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  subtitle: {
    maxWidth: 320,
  },
});
