import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import * as Speech from 'expo-speech';

export default function HomeScreen({ navigation }) {
  const speak = (text) => {
    Speech.speak(text, { language: 'pt-BR' });
  };

  const handleProcurarOnibus = () => {
    speak('Procurar ônibus');
    navigation.navigate('BusSearch');
  };

  React.useEffect(() => {
    speak('Ponto Cego. Toque no botão para procurar ônibus');
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={styles.personIcon}>
          <View style={styles.head} />
          <View style={styles.body}>
            <View style={styles.leftArm} />
            <View style={styles.rightArm} />
            <View style={styles.leftLeg} />
            <View style={styles.rightLeg} />
            <View style={styles.cane} />
          </View>
        </View>
        <Text style={styles.title}>Ponto Cego</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleProcurarOnibus}
        accessible={true}
        accessibilityLabel="Procurar Ônibus"
        accessibilityHint="Toque duas vezes para buscar ônibus disponíveis"
      >
        <Text style={styles.buttonText}>Procurar Ônibus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 60,
  },
  iconContainer: {
    alignItems: 'center',
  },
  personIcon: {
    width: 120,
    height: 180,
    alignItems: 'center',
    marginBottom: 20,
  },
  head: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginBottom: 10,
  },
  body: {
    position: 'relative',
    width: 80,
    height: 120,
  },
  leftArm: {
    position: 'absolute',
    top: 0,
    left: -15,
    width: 15,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 8,
    transform: [{ rotate: '-20deg' }],
  },
  rightArm: {
    position: 'absolute',
    top: 0,
    right: -15,
    width: 15,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 8,
    transform: [{ rotate: '45deg' }],
  },
  leftLeg: {
    position: 'absolute',
    bottom: 0,
    left: 15,
    width: 15,
    height: 70,
    backgroundColor: '#FFF',
    borderRadius: 8,
    transform: [{ rotate: '-10deg' }],
  },
  rightLeg: {
    position: 'absolute',
    bottom: 0,
    right: 15,
    width: 15,
    height: 70,
    backgroundColor: '#FFF',
    borderRadius: 8,
    transform: [{ rotate: '10deg' }],
  },
  cane: {
    position: 'absolute',
    bottom: -10,
    right: -25,
    width: 4,
    height: 90,
    backgroundColor: '#FFF',
    borderRadius: 2,
    transform: [{ rotate: '35deg' }],
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#FF3333',
    paddingHorizontal: 60,
    paddingVertical: 25,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
