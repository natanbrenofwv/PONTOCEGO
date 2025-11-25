import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { speak, vibrate } from '../utils/accessibility';

/**
 * Botão com recursos de acessibilidade integrados
 */
export default function AccessibleButton({
  title,
  onPress,
  style,
  textStyle,
  vibrationPattern = 'short',
  speakOnPress = true,
  accessibilityLabel,
  accessibilityHint,
  ...props
}) {
  const handlePress = () => {
    // Feedback tátil
    vibrate(vibrationPattern);
    
    // Feedback sonoro
    if (speakOnPress) {
      speak(accessibilityLabel || title);
    }
    
    // Executa a ação
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={handlePress}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint || 'Toque duas vezes para ativar'}
      {...props}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
