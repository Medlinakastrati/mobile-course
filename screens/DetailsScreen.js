import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';

export default function DetailsScreen({ navigation, route }) {

  const courseName = route.params?.courseName ?? null;
  const studentId = route.params?.studentId ?? null;
  const studentName = route.params?.studentName ?? null;

  const displayValue = (value) =>
    value !== null ? String(value) : 'Nuk ka të dhëna të pranuara.';

  const openURL = async (url, label) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Gabim', `Nuk mund të hapet: ${label}`);
      }
    } catch (error) {
      Alert.alert('Gabim', `Ndodhi një gabim gjatë hapjes: ${label}`);
    }
  };


  const openWebsite = () => openURL('https://reactnative.dev', 'Website');


  const openEmail = () => openURL('mailto:test@example.com', 'Email');

  const openPhone = () => openURL('tel:+38344111222', 'Telefon');

  const goBack = () => navigation.goBack();

  const goHome = () => navigation.navigate('Home');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        
        <View style={styles.header}>
          <Text style={styles.emoji}>📋</Text>
          <Text style={styles.title}>Detajet e Kursit</Text>
        </View>

        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📥 Parametrat e Pranuar</Text>
          <Text style={styles.hint}>(nga ProfileScreen)</Text>

          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>👤 Studenti:</Text>
            <Text style={[styles.paramValue, !studentName && styles.missing]}>
              {displayValue(studentName)}
            </Text>
          </View>

          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>📚 Kursi:</Text>
            <Text style={[styles.paramValue, !courseName && styles.missing]}>
              {displayValue(courseName)}
            </Text>
          </View>

          <View style={styles.paramRow}>
            <Text style={styles.paramLabel}>🆔 Student ID:</Text>
            <Text style={[styles.paramValue, !studentId && styles.missing]}>
              {displayValue(studentId)}
            </Text>
          </View>
        </View>

        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔗 Linking - Lidhje të Jashtme</Text>
          <Text style={styles.sectionHint}>
            (Bonus 3: canOpenURL() përdoret para hapjes)
          </Text>

          <TouchableOpacity
            style={[styles.linkButton, styles.webButton]}
            onPress={openWebsite}
          >
            <Text style={styles.linkIcon}>🌐</Text>
            <Text style={styles.linkButtonText}>Hap Website-in</Text>
            <Text style={styles.linkUrl}>reactnative.dev</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.linkButton, styles.emailButton]}
            onPress={openEmail}
          >
            <Text style={styles.linkIcon}>✉️</Text>
            <Text style={styles.linkButtonText}>Hap Email-in</Text>
            <Text style={styles.linkUrl}>test@example.com</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.linkButton, styles.phoneButton]}
            onPress={openPhone}
          >
            <Text style={styles.linkIcon}>📞</Text>
            <Text style={styles.linkButtonText}>Hap Telefonin</Text>
            <Text style={styles.linkUrl}>+383 44 111 222</Text>
          </TouchableOpacity>
        </View>

        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 Metodat e Kthimit</Text>

          
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Text style={styles.backButtonText}>← goBack()</Text>
          </TouchableOpacity>

          
          <TouchableOpacity style={styles.homeButton} onPress={goHome}>
            <Text style={styles.homeButtonText}>🏠 Kthehu në Home</Text>
          </TouchableOpacity>

          
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>💡 Dallimi:</Text>
            <Text style={styles.explanationText}>
              <Text style={styles.highlight}>goBack()</Text>
              {' '}→ kthehet TEK NJË hap prapa (te ProfileScreen).{'\n\n'}
              <Text style={styles.highlight}>navigate("Home")</Text>
              {' '}→ kthehet DIREKT te HomeScreen, duke kaluar ProfileScreen.
              Stack-u pastrohet deri te destinacioni.
            </Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A0A13',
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
  emoji: {
    fontSize: 52,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF1E7E',
  },

  
  card: {
    backgroundColor: '#2D0F1E', // Dark Magenta
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF1E7E',
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#FF1E7E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF80AB',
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
    fontSize: 14,
    color: '#a0a0c0',
    fontWeight: '600',
    width: 110,
  },
  paramValue: {
    fontSize: 14,
    color: '#ffffff',
    flex: 1,
    fontWeight: '500',
  },
  missing: {
    color: '#e94560',
    fontStyle: 'italic',
    fontSize: 13,
  },


  section: {
    backgroundColor: '#2D0F1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  sectionHint: {
    fontSize: 11,
    color: '#666',
    marginBottom: 16,
    fontStyle: 'italic',
  },


  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 14,
    backgroundColor: '#3D1429',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  webButton: {
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#FF1E7E',
  },
  emailButton: {
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#F06292',
  },
  phoneButton: {
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#EC407A',
  },
  linkIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  linkButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  linkUrl: {
    color: '#666',
    fontSize: 11,
    fontStyle: 'italic',
  },


  backButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e94560',
    marginBottom: 10,
  },
  backButtonText: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: '#e94560',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  homeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },


  explanationBox: {
    backgroundColor: '#0f0f23',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2a2a4e',
  },
  explanationTitle: {
    color: '#f5a623',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 8,
  },
  explanationText: {
    color: '#a0a0c0',
    fontSize: 13,
    lineHeight: 22,
  },
  highlight: {
    color: '#FF1E7E',
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
});
