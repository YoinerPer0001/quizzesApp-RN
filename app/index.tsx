import { SafeAreaView } from "react-native-safe-area-context";
import Login from "../src/presentation/screens/login/login"
import { PaperProvider } from 'react-native-paper';

export default function Index() {
    return (
        <PaperProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <Login />
            </SafeAreaView>
        </PaperProvider>
    )
}