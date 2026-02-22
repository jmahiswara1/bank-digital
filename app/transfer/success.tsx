import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransferSuccess() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-primary" edges={['top']}>
            <View className="flex-1 px-6 pt-12 items-center">
                <View className="w-24 h-24 bg-white/20 rounded-full items-center justify-center mb-8 border border-white/30 backdrop-blur-md">
                    <View className="w-16 h-16 bg-white rounded-full items-center justify-center shadow-lg">
                        <Ionicons name="checkmark" size={40} color={Colors.success} />
                    </View>
                </View>

                <Text className="text-white font-interBold text-2xl mb-2 text-center">Transfer Successful!</Text>
                <Text className="text-blue-200 font-inter text-base text-center mb-10">
                    Your money has been sent securely.
                </Text>

                <View className="bg-white w-full rounded-3xl p-6 shadow-xl relative overflow-hidden">
                    <View className="w-8 h-8 rounded-full bg-primary absolute -left-4 top-24" />
                    <View className="w-8 h-8 rounded-full bg-primary absolute -right-4 top-24" />

                    <Text className="text-textSecondary font-inter text-center text-sm mb-1">Transfer Amount</Text>
                    <Text className="text-3xl font-interBold text-textPrimary text-center mb-6">Rp 150.000</Text>

                    <View className="border-t border-dashed border-slate-300 w-full mb-6" />

                    <View className="flex-row justify-between mb-4">
                        <Text className="text-textSecondary font-inter text-sm">Recipient</Text>
                        <Text className="text-textPrimary font-interMedium text-sm">Sandhika Galih</Text>
                    </View>
                    <View className="flex-row justify-between mb-4">
                        <Text className="text-textSecondary font-inter text-sm">Bank Details</Text>
                        <Text className="text-textPrimary font-interMedium text-sm">DigiBank • 123456</Text>
                    </View>
                    <View className="flex-row justify-between mb-4">
                        <Text className="text-textSecondary font-inter text-sm">Date & Time</Text>
                        <Text className="text-textPrimary font-interMedium text-sm">22 Oct 26, 14:30</Text>
                    </View>
                    <View className="flex-row justify-between">
                        <Text className="text-textSecondary font-inter text-sm">Reference No.</Text>
                        <Text className="text-textPrimary font-interMedium text-sm uppercase">DGB-8A9F32BC</Text>
                    </View>
                </View>
            </View>

            <View className="px-6 py-8 bg-primary">
                <TouchableOpacity
                    className="w-full bg-white py-4 rounded-xl items-center shadow-lg mb-4"
                    onPress={() => router.replace('/(tabs)')}
                >
                    <Text className="text-primary font-interBold text-lg">Back to Home</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="w-full py-4 rounded-xl items-center border border-white/30"
                >
                    <Text className="text-white font-interBold text-lg">Share Receipt</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
