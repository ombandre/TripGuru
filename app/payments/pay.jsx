import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from './../../constants/Colors';

export default function Pay() {
  const router = useRouter();

  const handlePayment = () => {
    // razorpay
    Alert.alert("Payment Successful", "You've subscribed to premium benefits!");
    router.back(); // Go back to the Profile screen after payment
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Subscribe to Premium</Text>
      <Text style={styles.description}>Unlock all features and get 20% off on every booking 🚀</Text>

      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
        <Text style={styles.payText}>Pay ₹199/month</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    fontFamily: 'outfit',
    textAlign: 'center',
    color: Colors.DARK_GRAY,
    marginBottom: 40,
  },
  payButton: {
    backgroundColor: Colors.PRIMARY,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginBottom: 20,
  },
  payText: {
    fontSize: 18,
    color: Colors.WHITE,
    fontFamily: 'outfit-bold',
  },
  cancelButton: {
    padding: 10,
  },
  cancelText: {
    fontSize: 16,
    fontFamily: 'outfit',
    color: Colors.DARK_GRAY,
    textDecorationLine: 'underline',
  },
});
