import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e' }} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.logo}>👗 MySmartCloset</Text>
        <Text style={styles.slogan}>Votre garde-robe intelligente, à portée de main.</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('SignUp')}
          >
            <Text style={styles.buttonText}>Créer un compte</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.secondaryLink}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: 'center' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  slogan: { fontSize: 18, color: '#fff', textAlign: 'center', marginBottom: 40 },
  buttonContainer: { width: '100%', alignItems: 'center' },
  primaryButton: { backgroundColor: '#FF6F61', paddingVertical: 15, paddingHorizontal: 60, borderRadius: 30, marginBottom: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  secondaryLink: { color: '#fff', textDecorationLine: 'underline' }
});

export default WelcomeScreen;