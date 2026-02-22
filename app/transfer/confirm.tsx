import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransferConfirm() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-6 py-4 flex-row items-center justify-between bg-white border-b border-slate-100 shadow-sm">
                <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center -ml-2">
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-xl font-interBold text-textPrimary">Confirmation</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
                <View className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 items-center mb-6">
                    <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-4 border-2 border-primary">
                        <Text className="text-primary font-interBold text-2xl">J</Text>
                    </View>
                    <Text className="text-textPrimary font-interBold text-xl mb-1">Sandhika Galih</Text>
                    <Text className="text-textSecondary font-inter text-sm mb-6">DigiBank • 1234567890</Text>

                    <Text className="text-textSecondary font-inter text-sm mb-1">Transfer Amount</Text>
                    <Text className="text-3xl font-interBold text-textPrimary">Rp 150.000</Text>
                </View>

                <Text className="text-textSecondary font-interMedium text-sm mb-4">TRANSACTION DETAILS</Text>
                <View className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-6">
                    <View className="flex-row justify-between mb-4">
                        <Text className="text-textSecondary font-inter text-base">Date</Text>
                        <Text className="text-textPrimary font-interMedium text-base">22 Oct 2026</Text>
                    </View>
                    <View className="flex-row justify-between mb-4">
                        <Text className="text-textSecondary font-inter text-base">Admin Fee</Text>
                        <Text className="text-success font-interMedium text-base">Free</Text>
                    </View>
                    <View className="h-px bg-slate-100 w-full mb-4" />
                    <View className="flex-row justify-between">
                        <Text className="text-textPrimary font-interBold text-base">Total Deduction</Text>
                        <Text className="text-textPrimary font-interBold text-base">Rp 150.000</Text>
                    </View>
                </View>

                <Text className="text-textSecondary font-interMedium text-sm mb-4">NOTES (OPTIONAL)</Text>
                <View className="bg-white border border-slate-200 rounded-xl px-4 py-4 mb-8">
                    <TextInput
                        className="text-textPrimary font-inter text-base"
                        placeholder="e.g. For dinner last night"
                        placeholderTextColor={Colors.textSecondary}
                    />
                </View>
                <View className="h-20" />
            </ScrollView>

            <View className="px-6 py-4 bg-white border-t border-slate-100">
                <TouchableOpacity
                    className="w-full bg-primary py-4 rounded-xl items-center shadow-lg"
                    onPress={() => router.push('/transfer/pin')}
                >
                    <Text className="text-white font-interBold text-lg">Send Money</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
