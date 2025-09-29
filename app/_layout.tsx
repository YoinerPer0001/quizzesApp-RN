import { View, Text, KeyboardAvoidingView, Platform } from "react-native";
import { Slot } from 'expo-router'
import "../global.css"
import appStyles from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Layout() {
    return (

        <View className="flex-1" style={appStyles.container}>
            <Slot />
        </View>

    )
}