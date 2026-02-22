import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function BalanceCard() {
    const [showBalance, setShowBalance] = useState(true);
    const balance = "Rp 12.500.000";

    return (
        <View className="bg-white rounded-2xl p-5 mb-6 border border-slate-100 shadow-sm">
            <View className="flex-row justify-between items-center mb-2">
                <Text className="text-textSecondary font-interMedium text-sm">Total Balance</Text>
                <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
                    <Ionicons name={showBalance ? "eye-outline" : "eye-off-outline"} size={20} color={Colors.textSecondary} />
                </TouchableOpacity>
            </View>
            <View className="flex-row items-end">
                <Text className="text-3xl font-interBold text-textPrimary">
                    {showBalance ? balance : "Rp •••••••••"}
                </Text>
            </View>
        </View>
    );
}
