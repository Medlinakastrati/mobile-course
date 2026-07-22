import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens (ensure these filenames match what you saved in your /screens folder)
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import DetailsScreen from './screens/DetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1A0A13' },
          headerTintColor: '#FF1E7E',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Medline Home' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Student Profile' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Course Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}