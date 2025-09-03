import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from './../../configs/FirebaseConfig';
import { Colors } from './../../constants/Colors';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function TourGuide() {
  const [tourGuides, setTourGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchTourGuides = async () => {
      try {
        const q = query(collection(db, 'Users'), where('role', '==', 'Tour Guide'));
        const querySnapshot = await getDocs(q);

        const guides = querySnapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().fullName,
          role: doc.data().role,
        }));

        setTourGuides(guides);
      } catch (error) {
        console.error('Error fetching tour guides:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTourGuides();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tour Guides</Text>

      <FlatList
        data={tourGuides}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.guideContainer}
            onPress={() => router.push({ pathname: '/tour-guide/chat', params: { id: item.id, name: item.name } })}
          >
            <Text style={styles.guideName}>{item.name}</Text>
            <Text style={styles.guideRole}>{item.role}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.WHITE,
    flex: 1,
    paddingTop:50
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
  },
  text: {
    fontFamily: 'outfit-bold',
    fontSize: 35,
    color: '#343a40',
    marginBottom: 20,
    textAlign: 'center',
  },
  guideContainer: {
    width: width * 0.9,
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  guideName: {
    fontFamily: 'outfit-bold',
    fontSize: 18,
    color: 'black',
  },
  guideRole: {
    fontFamily: 'outfit-bold',
    fontSize: 16,
    color: '#6c757d',
  },
  listContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
});
