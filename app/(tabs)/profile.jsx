import React, { useEffect, useState } from 'react';
import { ScrollView, Text, StyleSheet, View, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { db, auth } from './../../configs/FirebaseConfig';
import { Colors } from './../../constants/Colors';
import { collection, getDocs, query, where } from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';
import { updateProfile } from 'firebase/auth';

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const router = useRouter(); // For navigation with expo-router

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          console.error("No user is logged in");
          return;
        }

        const userEmail = user.email;
        console.log("Logged-in User Email:", userEmail);

        const q = query(collection(db, 'Users'), where('email', '==', userEmail));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const data = querySnapshot.docs[0].data();
          setUserData({
            fullName: data.fullName || 'N/A',
            phoneNumber: data.phoneNumber || 'N/A',
            email: data.email || 'N/A',
            role: data.role || 'N/A',
            photoURL: user.photoURL || null,
          });
        } else {
          console.error('User not found in Firestore');
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission Required", "Camera roll access is needed to upload an image.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUploading(true);
      try {
        await updateProfile(auth.currentUser, { photoURL: result.assets[0].uri });
        setUserData({ ...userData, photoURL: result.assets[0].uri });
      } catch (error) {
        console.error('Error uploading image:', error);
      } finally {
        setUploading(false);
      }
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color={Colors.PRIMARY} />;
  }

  if (!userData) {
    return <Text style={styles.errorText}>User details not found</Text>;
  }

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.profileContainer}>
        <Text style={styles.title}>Profile</Text>

        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          {uploading ? (
            <ActivityIndicator size="large" color={Colors.PRIMARY} />
          ) : (
            <Image
              source={{ uri: userData.photoURL || 'https://images.unsplash.com/photo-1516454482282-bc7505dfc9f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wyNTg1MTJ8MHwxfGFsbHwxfHx8fHx8fHwxNjg2ODAzMjY0&ixlib=rb-1.2.1&q=80&w=400' }}
              style={styles.avatar}
            />
          )}
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>Name: {userData.fullName}</Text>
          <Text style={styles.infoText}>Email: {userData.email}</Text>
          <Text style={styles.infoText}>Phone: {userData.phoneNumber}</Text>
          <Text style={styles.infoText}>Role: {userData.role}</Text>
        </View>

        <TouchableOpacity style={styles.tripHistoryButton} onPress={() => router.push('/mytrip')}>
          <Text style={styles.tripHistoryText}>Trip History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.paymentButton} onPress={() => router.push('/payments/pay')}>
          <Text style={styles.tripHistoryText}>Pay to Subscribe</Text>
        </TouchableOpacity>

        {/* ⭐ Subscription Benefits Section */}
        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>Subscription Benefits</Text>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitText}>✅ 20% off on every booking</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitText}>💬 Unlimited chats with tour guides</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    padding: 20,
    backgroundColor: Colors.WHITE,
  },
  profileContainer: {
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
    borderRadius: 5,
    padding: 40,
    elevation: 20,
    minHeight: 700,
  },
  title: {
    fontFamily: 'outfit-bold',
    fontSize: 36,
    color: Colors.DARK_GRAY,
    marginBottom: 20,
  },
  avatarContainer: {
    marginBottom: 20,
    borderRadius: 100,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.PRIMARY,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  infoContainer: {
    width: '100%',
    paddingHorizontal: 10,
    marginTop: 20,
  },
  infoText: {
    fontFamily: 'outfit-bold',
    fontSize: 18,
    color: Colors.DARK_GRAY,
    marginBottom: 10,
  },
  tripHistoryButton: {
    marginTop: 35,
    backgroundColor: Colors.PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  paymentButton: {
    marginTop: 20,
    backgroundColor: Colors.PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  tripHistoryText: {
    fontFamily: 'outfit-bold',
    fontSize: 18,
    color: Colors.WHITE,
    textAlign: 'center',
  },
  benefitsContainer: {
    marginTop: 30,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    padding: 20,
    width: '150%',
    elevation: 5,
  },
  benefitsTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 20,
    marginBottom: 10,
    color: Colors.DARK_GRAY,
    textAlign: 'center',
  },
  benefitItem: {
    marginVertical: 5,
  },
  benefitText: {
    fontFamily: 'outfit-bold',
    fontSize: 16,
    color: Colors.PRIMARY,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});
