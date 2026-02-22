import Numpad from '@/components/Numpad';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransferAmount() {
    const router = useRouter();
    const [amount, setAmount] = useState('');

    const handlePress = (val: string) => {
        if (amount.length < 12) {
            setAmount((prev) => prev + val);
        }
    };

    const handleDelete = () => {
        setAmount((prev) => prev.slice(0, -1));
    };

    const formattedAmount = amount
        ? "Rp " + parseInt(amount, 10).toLocaleString('id-ID')
        : "Rp 0";

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <View className="px-6 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center -ml-2">
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-xl font-interBold text-textPrimary">Input Amount</Text>
                <View className="w-10" />
            </View>

            <View className="flex-1 px-6 justify-center items-center">
                <View className="bg-slate-50 w-full py-4 px-4 rounded-2xl flex-row items-center mb-8 border border-slate-100">
                    <View className="w-12 h-12 bg-primary rounded-full items-center justify-center mr-4">
                        <Text className="text-white font-interBold text-lg">J</Text>
                    </View>
                    <View>
                        <Text className="text-textPrimary font-interBold text-base">Sandhika Galih</Text>
                        <Text className="text-textSecondary font-inter text-xs">DigiBank • 1234567890</Text>
                    </View>
                </View>

                <Text className="text-textSecondary font-inter text-base mb-2">Amount</Text>
                <Text className="text-5xl font-interBold text-textPrimary mb-1">
                    {formattedAmount}
                </Text>
                <Text className="text-textSecondary font-inter text-sm mb-12">
                    Available Balance: Rp 12.500.000
                </Text>
            </View>

            <View className="bg-white">
                <Numpad onPress={handlePress} onDelete={handleDelete} />

                <View className="px-6 pb-8 pt-2">
                    <TouchableOpacity
                        className={`w-full py-4 rounded-xl items-center ${amount.length > 0 && parseInt(amount) > 0 ? 'bg-primary' : 'bg-slate-300'}`}
                        disabled={amount.length === 0 || parseInt(amount) === 0}
                        onPress={() => router.push('/transfer/confirm')}
                    >
                        <Text className="text-white font-interBold text-lg">Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
