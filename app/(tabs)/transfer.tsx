import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransferTab() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-6 pt-4 pb-6 bg-white shadow-sm border-b border-slate-100 flex-row items-center justify-between">
                <Text className="text-xl font-interBold text-textPrimary">Transfer</Text>
                <Ionicons name="search-outline" size={24} color={Colors.textPrimary} />
            </View>

            <View className="flex-1 px-6 justify-center items-center">
                <View className="w-20 h-20 bg-blue-50 rounded-full items-center justify-center mb-6">
                    <Ionicons name="swap-horizontal" size={40} color={Colors.primary} />
                </View>
                <Text className="text-lg font-interBold text-textPrimary mb-2">Send Money</Text>
                <Text className="text-textSecondary text-center mb-8 px-4">
                    Transfer to any bank instantly through DigiBank without extra fees.
                </Text>

                <TouchableOpacity
                    className="w-full bg-primary py-4 rounded-xl items-center"
                    onPress={() => router.push('/transfer')}
                >
                    <Text className="text-white font-interBold text-lg">Start New Transfer</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
