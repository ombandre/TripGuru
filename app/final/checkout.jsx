import { View, Text, TouchableOpacity } from 'react-native'
import React, { useRef, useEffect } from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../constants/Colors'
import LottieView from 'lottie-react-native'

export default function checkout() {
  const router = useRouter()
  const animation = useRef(null)

  useEffect(() => {
    animation.current?.play()
  }, [])

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <LottieView
        ref={animation}
        source={require('./../../assets/images/booking-success.json')}
        style={{ width: 250, height: 250 }}
        loop={false}
      />

      <Text
        style={{
          fontSize: 24,
          fontFamily: 'outfit-bold',
          marginTop: 10,
          textAlign: 'center',
        }}
      >
        🎉 Booking Confirmed!
      </Text>

      <Text
        style={{
          fontSize: 16,
          fontFamily: 'outfit',
          textAlign: 'center',
          marginBottom: 30,
          color: '#555',
        }}
      >
        Get ready for an unforgettable trip ✈️🌍
      </Text>

      <TouchableOpacity
        onPress={() => router.replace('/')} // Or back()
        style={{
          backgroundColor: Colors.black,
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 10,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <Ionicons name="home-outline" size={20} color="#fff" />
        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontFamily: 'outfit-medium',
          }}
        >
          Back to Home
        </Text>
      </TouchableOpacity>
    </View>
  )
}
