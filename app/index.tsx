import { Redirect, useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/useAuthStore';

export default function WelcomeScreen() {
    const router = useRouter();
    const { isAuthenticated } = useAuthStore();

    if (isAuthenticated) {
        return <Redirect href="/(tabs)" />;
    }

    return (
        <SafeAreaView className="flex-1 bg-white items-center justify-between py-12 px-6">
            <View className="flex-1 justify-center items-center">
                <View className="w-24 h-24 bg-[#1E3A8A] rounded-full items-center justify-center mb-6">
                    <Text className="text-white text-3xl font-bold">B</Text>
                </View>
                <Text className="text-3xl font-bold text-[#0F172A] text-center mb-2">
                    Banking Made Simple
                </Text>
                <Text className="text-base text-[#64748B] text-center px-4">
                    Manage your finances securely and easily with digital bank.
                </Text>
            </View>

            <View className="w-full gap-4">
                <TouchableOpacity
                    className="w-full bg-[#1E3A8A] py-4 rounded-xl items-center"
                    onPress={() => router.push('/login')}
                >
                    <Text className="text-white font-bold text-lg">Login</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="w-full border-2 border-[#1E3A8A] py-4 rounded-xl items-center"
                >
                    <Text className="text-[#1E3A8A] font-bold text-lg">Open Account</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
