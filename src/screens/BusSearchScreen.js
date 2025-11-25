import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import * as Speech from 'expo-speech';
import { busRoutes } from '../data/busData';

export default function BusSearchScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [filteredRoutes, setFilteredRoutes] = useState(busRoutes);

  const speak = (text) => {
    Speech.speak(text, { language: 'pt-BR' });
  };

  useEffect(() => {
    speak('Digite ou fale o número do ônibus');
  }, []);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredRoutes(busRoutes);
    } else {
      const filtered = busRoutes.filter(
        (route) =>
          route.number.includes(searchText) ||
          route.name.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredRoutes(filtered);
    }
  }, [searchText]);

  const handleSelectBus = (route) => {
    speak(`Selecionado ônibus ${route.number}, ${route.name}`);
    navigation.navigate('BusTimer', { route });
  };

  const handleVoiceInput = () => {
    speak('Função de voz não disponível nesta demonstração');
    Alert.alert(
      'Entrada por Voz',
      'Em um aplicativo completo, aqui seria ativado o reconhecimento de voz.'
    );
  };

  const renderBusItem = ({ item }) => (
    <View style={styles.busCard}>
      <Text style={styles.busNumber}>{item.number} - {item.name}</Text>
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => handleSelectBus(item)}
        accessible={true}
        accessibilityLabel={`Selecionar ônibus ${item.number} ${item.name}`}
      >
        <Text style={styles.selectButtonText}>Selecionar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Digite ou fale o{'\n'}número do ônibus</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Digite ou fale o número"
          placeholderTextColor="#666"
          value={searchText}
          onChangeText={setSearchText}
          keyboardType="default"
          accessible={true}
          accessibilityLabel="Campo de busca de ônibus"
        />
        <TouchableOpacity
          style={styles.micButton}
          onPress={handleVoiceInput}
          accessible={true}
          accessibilityLabel="Ativar entrada por voz"
        >
          <Text style={styles.micIcon}>🎤</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredRoutes}
        renderItem={renderBusItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
    paddingVertical: 15,
  },
  micButton: {
    padding: 5,
  },
  micIcon: {
    fontSize: 24,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  busCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  busNumber: {
    fontSize: 18,
    color: '#FFF',
    marginBottom: 15,
    fontWeight: '500',
  },
  selectButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
