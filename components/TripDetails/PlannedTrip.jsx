import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../../constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import PlaceCard from './PlaceCard'
import { useRouter } from 'expo-router'

export default function PlannedTrip({ details }) {
  const router = useRouter()

  return (
    <View style={{ marginTop: 20 }}>
      <Text
        style={{
          fontSize: 20,
          fontFamily: 'outfit-bold',
        }}
      >
        🏕️ Plan Details
      </Text>

      {Object.entries(details)
        .reverse()
        .map(([day, details]) => (
          <View key={day}>
            <Text
              style={{
                fontFamily: 'outfit-medium',
                fontSize: 20,
                marginTop: 20,
              }}
            >
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </Text>

            {details.plan.map((place, index) => (
              <PlaceCard
                key={place.id || place.name || `${day}-${index}`}
                place={place}
              />
            ))}
          </View>
        ))}

      {/* Checkout Button */}
      <TouchableOpacity
        onPress={() => router.push('/final/checkout')}
        style={{
          marginTop: 30,
          backgroundColor: '#000',
          padding: 15,
          borderRadius: 10,
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        <Ionicons name="cart-outline" size={22} color="#fff" />
        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontFamily: 'outfit-medium',
          }}
        >
          💳 Proceed to Checkout
        </Text>
      </TouchableOpacity>

      {/* Extra space to prevent cut off */}
      <View style={{ height: 40 }} />
    </View>
  )
}
