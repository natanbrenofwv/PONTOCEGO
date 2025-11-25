# Guia de Desenvolvimento - Ponto Cego

## 📋 Estrutura de Dados

### Modelo de Rota de Ônibus

```javascript
{
  id: string,              // Identificador único
  number: string,          // Número da linha (ex: "431")
  name: string,            // Nome da rota (ex: "Palhoça/Biguaçu")
  stops: [                 // Array de pontos de parada
    {
      id: string,
      name: string,
      arrivalTimes: string[] // Horários no formato "HH:MM"
    }
  ],
  frequency: number,       // Frequência em minutos
  operatingHours: {
    start: string,         // Horário de início
    end: string            // Horário de término
  }
}
```

## 🔧 Personalização

### Adicionar Novas Rotas

Edite o arquivo `src/data/busData.js`:

```javascript
export const busRoutes = [
  {
    id: '5',
    number: '303',
    name: 'Nova Rota',
    stops: [
      {
        id: '1',
        name: 'Ponto A',
        arrivalTimes: ['06:00', '07:00', '08:00'],
      },
    ],
    frequency: 60,
    operatingHours: {
      start: '06:00',
      end: '22:00',
    },
  },
  // ... outras rotas
];
```

### Modificar Cores do Tema

Edite os arquivos de tela em `src/screens/`:

```javascript
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000', // Cor de fundo
  },
  button: {
    backgroundColor: '#FF3333', // Cor do botão
  },
});
```

### Ajustar Configurações de Voz

Edite `src/utils/accessibility.js`:

```javascript
const DEFAULT_SPEECH_OPTIONS = {
  language: 'pt-BR',  // Idioma
  pitch: 1.0,         // Tom (0.5 a 2.0)
  rate: 0.9,          // Velocidade (0.1 a 2.0)
};
```

## 🔌 Integração com APIs Reais

### Exemplo de Integração com API de Transporte

Crie um novo arquivo `src/services/busApi.js`:

```javascript
const API_URL = 'https://api.transporte.gov.br';

export const fetchBusRoutes = async () => {
  try {
    const response = await fetch(`${API_URL}/routes`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao buscar rotas:', error);
    return [];
  }
};

export const fetchBusArrival = async (routeId, stopId) => {
  try {
    const response = await fetch(
      `${API_URL}/arrivals/${routeId}/${stopId}`
    );
    const data = await response.json();
    return data.nextArrival;
  } catch (error) {
    console.error('Erro ao buscar chegada:', error);
    return null;
  }
};
```

### Uso da API nas Telas

Modifique `src/screens/BusSearchScreen.js`:

```javascript
import { fetchBusRoutes } from '../services/busApi';

useEffect(() => {
  const loadRoutes = async () => {
    const routes = await fetchBusRoutes();
    setFilteredRoutes(routes);
  };
  loadRoutes();
}, []);
```

## 📍 Adicionar Geolocalização

### Instalar Dependência

```bash
npm install expo-location
```

### Implementar Localização

Crie `src/utils/location.js`:

```javascript
import * as Location from 'expo-location';

export const getCurrentLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  
  if (status !== 'granted') {
    return null;
  }

  const location = await Location.getCurrentPositionAsync({});
  return location.coords;
};

export const findNearestStop = (userLocation, stops) => {
  // Implementar cálculo de distância
  // Retornar ponto mais próximo
};
```

## 🎤 Implementar Reconhecimento de Voz Real

### Instalar Dependência (Android/iOS nativo)

Para reconhecimento de voz completo, você precisará usar:

```bash
npm install @react-native-voice/voice
```

### Configurar Permissões

**Android** (`android/app/src/main/AndroidManifest.xml`):
```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

**iOS** (`ios/PontoCego/Info.plist`):
```xml
<key>NSMicrophoneUsageDescription</key>
<string>Precisamos acessar o microfone para reconhecimento de voz</string>
<key>NSSpeechRecognitionUsageDescription</key>
<string>Precisamos acessar o reconhecimento de voz</string>
```

### Implementar Reconhecimento

Crie `src/utils/voiceRecognition.js`:

```javascript
import Voice from '@react-native-voice/voice';

export const startListening = async (onResult) => {
  try {
    await Voice.start('pt-BR');
    Voice.onSpeechResults = (e) => {
      if (e.value && e.value[0]) {
        onResult(e.value[0]);
      }
    };
  } catch (error) {
    console.error('Erro ao iniciar reconhecimento:', error);
  }
};

export const stopListening = async () => {
  try {
    await Voice.stop();
  } catch (error) {
    console.error('Erro ao parar reconhecimento:', error);
  }
};
```

## 💾 Persistência de Dados

### Salvar Favoritos

Crie `src/utils/storage.js`:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveFavoriteRoute = async (route) => {
  try {
    const favorites = await getFavoriteRoutes();
    favorites.push(route);
    await AsyncStorage.setItem(
      'favorites',
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.error('Erro ao salvar favorito:', error);
  }
};

export const getFavoriteRoutes = async () => {
  try {
    const data = await AsyncStorage.getItem('favorites');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar favoritos:', error);
    return [];
  }
};
```

## 🔔 Notificações Push

### Instalar Expo Notifications

```bash
npm install expo-notifications
```

### Configurar Notificações

```javascript
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const scheduleArrivalNotification = async (minutes, busNumber) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Ônibus Chegando!',
      body: `O ônibus ${busNumber} chegará em ${minutes} minutos`,
      sound: true,
      vibrate: [0, 500, 200, 500],
    },
    trigger: {
      seconds: minutes * 60,
    },
  });
};
```

## 🧪 Testes Automatizados

### Instalar Jest e Testing Library

```bash
npm install --save-dev @testing-library/react-native @testing-library/jest-native
```

### Exemplo de Teste

Crie `src/screens/__tests__/HomeScreen.test.js`:

```javascript
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../HomeScreen';

describe('HomeScreen', () => {
  it('deve renderizar o botão Procurar Ônibus', () => {
    const { getByText } = render(<HomeScreen />);
    expect(getByText('Procurar Ônibus')).toBeTruthy();
  });

  it('deve navegar ao clicar no botão', () => {
    const mockNavigate = jest.fn();
    const { getByText } = render(
      <HomeScreen navigation={{ navigate: mockNavigate }} />
    );
    
    fireEvent.press(getByText('Procurar Ônibus'));
    expect(mockNavigate).toHaveBeenCalledWith('BusSearch');
  });
});
```

## 🚀 Build e Publicação

### Build para Android (APK)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login na Expo
eas login

# Configurar projeto
eas build:configure

# Build APK
eas build --platform android --profile preview
```

### Build para iOS (IPA)

```bash
# Build IPA (requer conta Apple Developer)
eas build --platform ios --profile preview
```

### Publicar na Expo

```bash
expo publish
```

## 📱 Otimizações de Performance

### Lazy Loading de Telas

```javascript
import { lazy, Suspense } from 'react';

const BusSearchScreen = lazy(() => import('./screens/BusSearchScreen'));

// No navegador
<Suspense fallback={<LoadingScreen />}>
  <BusSearchScreen />
</Suspense>
```

### Memoização de Componentes

```javascript
import React, { memo } from 'react';

const BusCard = memo(({ route, onSelect }) => {
  // Componente só re-renderiza se props mudarem
  return (
    <View>
      <Text>{route.name}</Text>
    </View>
  );
});
```

## 🐛 Debug

### React Native Debugger

```bash
# Instalar
brew install --cask react-native-debugger

# Abrir menu de debug no app
# iOS: Cmd + D
# Android: Cmd + M (ou shake o dispositivo)
```

### Logs

```javascript
// Console logs
console.log('Debug:', data);

// React Native Debugger
import { YellowBox } from 'react-native';
YellowBox.ignoreWarnings(['Warning: ...']);
```

## 📚 Recursos Adicionais

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Acessibilidade no React Native](https://reactnative.dev/docs/accessibility)

---

**Boa sorte no desenvolvimento! 🚀**
