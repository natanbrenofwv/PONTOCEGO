import * as Speech from 'expo-speech';
import { Vibration } from 'react-native';

/**
 * Utilitários de acessibilidade para pessoas com deficiência visual
 */

// Configurações padrão de fala
const DEFAULT_SPEECH_OPTIONS = {
  language: 'pt-BR',
  pitch: 1.0,
  rate: 0.9, // Um pouco mais lento para melhor compreensão
};

/**
 * Fala um texto com opções personalizadas
 * @param {string} text - Texto a ser falado
 * @param {object} options - Opções adicionais de fala
 */
export const speak = (text, options = {}) => {
  const speechOptions = { ...DEFAULT_SPEECH_OPTIONS, ...options };
  Speech.speak(text, speechOptions);
};

/**
 * Para a fala atual
 */
export const stopSpeaking = () => {
  Speech.stop();
};

/**
 * Verifica se está falando
 */
export const isSpeaking = async () => {
  return await Speech.isSpeakingAsync();
};

/**
 * Padrões de vibração para diferentes alertas
 */
export const VIBRATION_PATTERNS = {
  short: 200,
  medium: 500,
  long: 1000,
  alert: [0, 500, 200, 500],
  urgent: [0, 500, 200, 500, 200, 500],
  arrival: [0, 1000, 500, 1000],
};

/**
 * Vibra o dispositivo com um padrão específico
 * @param {string|number|array} pattern - Padrão de vibração
 */
export const vibrate = (pattern = 'short') => {
  if (typeof pattern === 'string') {
    const vibrationPattern = VIBRATION_PATTERNS[pattern];
    if (Array.isArray(vibrationPattern)) {
      Vibration.vibrate(vibrationPattern);
    } else {
      Vibration.vibrate(vibrationPattern);
    }
  } else {
    Vibration.vibrate(pattern);
  }
};

/**
 * Cancela todas as vibrações
 */
export const cancelVibration = () => {
  Vibration.cancel();
};

/**
 * Feedback combinado de fala e vibração
 * @param {string} text - Texto a ser falado
 * @param {string} vibrationPattern - Padrão de vibração
 */
export const feedbackWithVibration = (text, vibrationPattern = 'short') => {
  speak(text);
  vibrate(vibrationPattern);
};

/**
 * Formata tempo em minutos para fala natural
 * @param {number} minutes - Tempo em minutos
 * @returns {string} - Texto formatado
 */
export const formatTimeForSpeech = (minutes) => {
  if (minutes === 0) {
    return 'agora';
  } else if (minutes === 1) {
    return '1 minuto';
  } else if (minutes < 60) {
    return `${minutes} minutos`;
  } else {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
      return hours === 1 ? '1 hora' : `${hours} horas`;
    }
    return `${hours} ${hours === 1 ? 'hora' : 'horas'} e ${mins} ${
      mins === 1 ? 'minuto' : 'minutos'
    }`;
  }
};

/**
 * Anuncia a chegada do ônibus com alertas progressivos
 * @param {number} minutes - Minutos até a chegada
 * @param {string} busNumber - Número do ônibus
 */
export const announceArrival = (minutes, busNumber) => {
  const timeText = formatTimeForSpeech(minutes);
  
  if (minutes === 0) {
    feedbackWithVibration(
      `O ônibus ${busNumber} está chegando agora!`,
      'arrival'
    );
  } else if (minutes <= 2) {
    feedbackWithVibration(
      `Atenção! O ônibus ${busNumber} chegará em ${timeText}`,
      'urgent'
    );
  } else if (minutes <= 5) {
    feedbackWithVibration(
      `O ônibus ${busNumber} chegará em ${timeText}`,
      'alert'
    );
  } else {
    speak(`Próximo ônibus ${busNumber} em ${timeText}`);
  }
};

/**
 * Configurações de acessibilidade recomendadas para componentes
 */
export const ACCESSIBILITY_HINTS = {
  button: 'Toque duas vezes para ativar',
  input: 'Toque duas vezes para editar',
  link: 'Toque duas vezes para abrir',
  list: 'Deslize para navegar pelos itens',
};

/**
 * Cria props de acessibilidade para um botão
 * @param {string} label - Rótulo do botão
 * @param {string} hint - Dica adicional
 */
export const createButtonAccessibility = (label, hint = null) => ({
  accessible: true,
  accessibilityRole: 'button',
  accessibilityLabel: label,
  accessibilityHint: hint || ACCESSIBILITY_HINTS.button,
});

/**
 * Cria props de acessibilidade para um campo de texto
 * @param {string} label - Rótulo do campo
 * @param {string} hint - Dica adicional
 */
export const createInputAccessibility = (label, hint = null) => ({
  accessible: true,
  accessibilityRole: 'text',
  accessibilityLabel: label,
  accessibilityHint: hint || ACCESSIBILITY_HINTS.input,
});
