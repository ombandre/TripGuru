import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { collection, getDocs, query, where, doc, getDoc, updateDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from './../../configs/FirebaseConfig';
import { useRouter } from 'expo-router';

export default function UserList() {
  const [currentUser, setCurrentUser] = useState(null);
  const [oppositeUsers, setOppositeUsers] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      setCurrentUser(user);
      fetchUserRoleAndOppositeUsers(user.uid);
    }
  }, []);

  const fetchUserRoleAndOppositeUsers = async (uid) => {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const userData = userSnap.data();
      const role = userData.role; // Changed variable name from userRole to role

      console.log('Current User Role:', role); // Debugging line

      // Fetch users based on the opposite role
      const oppositeRole = role === 'Traveler' ? 'Tour Guide' : 'Traveler';

      console.log('Fetching users with role:', oppositeRole); // Debugging line

      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('role', '==', oppositeRole));
      const querySnapshot = await getDocs(q);

      const users = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOppositeUsers(users);
    } else {
      console.log('User not found');
    }
  };

  const handleSelectUser = (user) => {
    router.push({ pathname: '/chat', params: { id: user.id, name: user.name } });
  };

  // Update the role of the user
  const updateRole = async (newRole) => {
    const userRef = doc(db, 'users', currentUser.uid);
    await updateDoc(userRef, {
      role: newRole, // Change the user's role to the new role
    });

    // After updating the role, fetch the opposite users again
    fetchUserRoleAndOppositeUsers(currentUser.uid);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Available {oppositeUsers.length > 0 ? 'Users' : 'Contacts'}</Text>

      <FlatList
        data={oppositeUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleSelectUser(item)} style={styles.userItem}>
            <Text style={styles.userName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Buttons to allow changing the role */}
      {currentUser && (
        <View style={styles.buttonContainer}>
          <Button title="Change to Traveler" onPress={() => updateRole('Traveler')} />
          <Button title="Change to Tour Guide" onPress={() => updateRole('Tour Guide')} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  userItem: {
    padding: 15,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    marginBottom: 10,
  },
  userName: { fontSize: 18 },
  buttonContainer: {
    marginTop: 20,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
});
