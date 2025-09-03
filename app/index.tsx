import { Text, View } from "react-native";
import Login from './../components/Login'
import { auth } from './../configs/FirebaseConfig';
import { useRouter } from 'expo-router';
import 'react-native-get-random-values';

export default function Index() {
  const user = auth.currentUser;
  const router = useRouter();

  // Redirect if user is logged in
  if (user) {
    router.push('/mytrip');
    return null; // Prevent rendering the rest of the component
  }

  return (
    <View style={{ flex: 1 }}>
      <Login />
    </View>
  );
}  