import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import BusSearchScreen from '../screens/BusSearchScreen';
import BusTimerScreen from '../screens/BusTimerScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#000',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="BusSearch"
          component={BusSearchScreen}
          options={{
            title: 'Buscar Ônibus',
            headerBackTitle: 'Voltar',
          }}
        />
        <Stack.Screen
          name="BusTimer"
          component={BusTimerScreen}
          options={{
            title: 'Próximo Ônibus',
            headerBackTitle: 'Voltar',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
