import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { announceArrival, feedbackWithVibration } from '../utils/accessibility';

export default function BusTimerScreen({ route }) {
  const { route: busRoute } = route.params;
  const [timeRemaining, setTimeRemaining] = useState(10); // Tempo em minutos
  const [progress, setProgress] = useState(0);
  const [hasAnnounced5Min, setHasAnnounced5Min] = useState(false);
  const [hasAnnounced2Min, setHasAnnounced2Min] = useState(false);
  const [hasAnnouncedArrival, setHasAnnouncedArrival] = useState(false);

  useEffect(() => {
    announceArrival(timeRemaining, busRoute.number);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // Atualiza a cada minuto (para demonstração, pode ser reduzido)

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simula progresso baseado no tempo
    const totalTime = 10;
    const progressPercent = ((totalTime - timeRemaining) / totalTime) * 100;
    setProgress(progressPercent);

    // Alerta quando faltar 5 minutos
    if (timeRemaining === 5 && !hasAnnounced5Min) {
      announceArrival(5, busRoute.number);
      setHasAnnounced5Min(true);
    }

    // Alerta quando faltar 2 minutos
    if (timeRemaining === 2 && !hasAnnounced2Min) {
      announceArrival(2, busRoute.number);
      setHasAnnounced2Min(true);
    }

    // Alerta quando o ônibus chegar
    if (timeRemaining === 0 && !hasAnnouncedArrival) {
      announceArrival(0, busRoute.number);
      setHasAnnouncedArrival(true);
    }
  }, [timeRemaining, hasAnnounced5Min, hasAnnounced2Min, hasAnnouncedArrival, busRoute.number]);

  const handleAlert = () => {
    announceArrival(timeRemaining, busRoute.number);
  };

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text 
          style={styles.title}
          accessible={true}
          accessibilityLabel="Próximo ônibus"
        >
          Próximo ônibus:
        </Text>
        <Text 
          style={styles.time}
          accessible={true}
          accessibilityLabel={`${timeRemaining} minutos`}
        >
          {timeRemaining} minutos
        </Text>
        <Text 
          style={styles.routeInfo}
          accessible={true}
          accessibilityLabel={`Linha ${busRoute.number}, ${busRoute.name}`}
        >
          {busRoute.number} - {busRoute.name}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <View 
          style={styles.progressBarBackground}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel={`Progresso: ${Math.round(progress)}%`}
        >
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.alertButton}
        onPress={handleAlert}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Alerta"
        accessibilityHint="Toque para ouvir o tempo restante novamente"
      >
        <Text style={styles.alertButtonText}>Alerta</Text>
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
    paddingVertical: 80,
    paddingHorizontal: 20,
  },
  infoContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#FFF',
    marginBottom: 10,
  },
  time: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
  },
  routeInfo: {
    fontSize: 18,
    color: '#CCC',
    textAlign: 'center',
  },
  progressContainer: {
    width: '80%',
    alignItems: 'center',
  },
  progressBarBackground: {
    width: '100%',
    height: 20,
    backgroundColor: '#333',
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFF',
  },
  alertButton: {
    backgroundColor: '#FF3333',
    paddingHorizontal: 60,
    paddingVertical: 25,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
  },
  alertButtonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
