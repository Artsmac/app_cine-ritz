import React from "react"
import { Text } from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import tw from "twrnc"

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={tw`flex-1 bg-[#0D0D0D] items-center justify-center p-6`}
      >
        <Text style={tw`text-[#E50914] text-3xl font-bold mb-2`}>CineRitz</Text>
        <Text style={tw`text-white text-base text-center`}>
          Ambiente iOS configurado com sucesso!
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

