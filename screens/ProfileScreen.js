// screens/ProfileScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

export default function ProfileScreen({ navigation, route }) {
  // Leximi i parametrave nga HomeScreen (Ushtrimi 2)
  // Bonus 2: Nëse parametri mungon, shfaqim tekstin alternativ
  const name = route.params?.name ?? null;
  const age = route.params?.age ?? null;
  const city = route.params?.city ?? null;

  // Funksioni ndihmës për shfaqjen e vlerës ose mesazhit të mungesës
  const displayValue = (value) =>
    value !== null ? String(value) : 'Nuk ka të dhëna të pranuara.';

  // Navigimi te DetailsScreen me parametra të rinj (Ushtrimi 3)
  const goToDetails = () => {
    navigation.navigate('Details', {
      courseName: 'React Native',
      studentId: 'RN-2024-001',
      // Kalojmë edhe emrin për ta shfaqur në Details
      studentName: name ?? 'I panjohur',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Titulli i ekranit */}
        <View style={styles.header}>
          <Text style={styles.avatar}>👤</Text>
          <Text style={styles.title}>Profili i Studentit</Text>
        </View>

        {/* Karta me të dhënat e pranuara */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📥 Parametrat e Pranuar</Text>
          <Text style={styles.hint}>(nga HomeScreen)</Text>

          {/* Shfaqja e secilit parametër */}
          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>👤 Emri:</Text>
            <Text style={[styles.paramValue, !name && styles.missing]}>
              {displayValue(name)}
            </Text>
          </View>

          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>🎂 Mosha:</Text>
            <Text style={[styles.paramValue, !age && styles.missing]}>
              {displayValue(age)}
            </Text>
          </View>

          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>🏙️ Qyteti:</Text>
            <Text style={[styles.paramValue, !city && styles.missing]}>
              {displayValue(city)}
            </Text>
          </View>
        </View>

        {/* Seksioni i butonave */}
        <View style={styles.buttonGroup}>
          {/* Ushtrimi 3: Navigimi te Details me parametra të rinj */}
          <TouchableOpacity style={styles.primaryButton} onPress={goToDetails}>
            <Text style={styles.primaryButtonText}>Shko te Detajet →</Text>
          </TouchableOpacity>

          {/* Ushtrimi 1: Kthim prapa me goBack() */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.secondaryButtonText}>← Kthehu Prapa</Text>
          </TouchableOpacity>
        </View>

        {/* Info për parametrat e dërguar */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📤 Parametrat që dërgojmë:</Text>
          <Text style={styles.infoText}>• courseName: "React Native"</Text>
          <Text style={styles.infoText}>• studentId: "RN-2024-001"</Text>
          <Text style={styles.infoText}>• studentName: "{name ?? 'I panjohur'}"</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#e489a4',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  avatar: {
    fontSize: 60,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#da2369',
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#da2369',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#da2369',
    marginBottom: 4,
  },
  hint: {
    fontSize: 12,
    color: '#666',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  paramRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4e',
  },
  paramLabel: {
    fontSize: 15,
    color: '#da2369',
    fontWeight: '600',
    width: 110,
  },
  paramValue: {
    fontSize: 15,
    color: '#ffffff',
    flex: 1,
    fontWeight: '500',
  },
  missing: {
    color: '#e94560',
    fontStyle: 'italic',
    fontSize: 13,
  },
  buttonGroup: {
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#e94560',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e94560',
  },
  secondaryButtonText: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2a2a4e',
  },
  infoTitle: {
    color: '#e94560',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 8,
  },
  infoText: {
    color: '#a0a0c0',
    fontSize: 13,
    lineHeight: 22,
  },
});
