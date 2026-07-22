
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function HomeScreen({ navigation }) {

  const [userName, setUserName] = useState('');


  const goToProfile = () => {
    navigation.navigate('Profile', {

      name: userName.trim() !== '' ? userName.trim() : 'Ardit',
      age: 20,
      city: 'Prishtinë',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
      
        <View style={styles.header}>
          <Text style={styles.title}>React Native</Text>
          <Text style={styles.subtitle}>Navigimi & Routing</Text>
        </View>

  
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏠 Home Screen</Text>
          <Text style={styles.description}>
            Mirësevini! Ky aplikacion demonstron navigimin bazik,
            dërgimin e parametrave dhe përdorimin e Linking.
          </Text>

         
          <Text style={styles.label}>Shkruaj emrin tënd:</Text>
          <TextInput
            style={styles.input}
            placeholder="p.sh. Ardit"
            placeholderTextColor="#666"
            value={userName}
            onChangeText={setUserName}
            maxLength={30}
          />

        
          <TouchableOpacity style={styles.button} onPress={goToProfile}>
            <Text style={styles.buttonText}>Shko te Profili →</Text>
          </TouchableOpacity>
        </View>

      
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            💡 Parametrat e dërguar: name, age, city
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A0A13',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF1E7E',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#F06292',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#2D0B1F',
    borderRadius: 16,
    padding: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#FF1E7E',
    shadowColor: '#FF1E7E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#FFB6C1',
    lineHeight: 22,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#FF1E7E',
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a0a13',
    borderWidth: 1,
    borderColor: '#FF4D94',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FF1E7E',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  infoBox: {
    marginTop: 20,
    backgroundColor: '#2D0B1F',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FF4D94',
  },
  infoText: {
    color: '#F06292',
    fontSize: 13,
    textAlign: 'center',
  },
});
