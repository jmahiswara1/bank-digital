import Numpad from '@/components/Numpad';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransferPin() {
    const router = useRouter();
    const [pin, setPin] = useState('');

    const handlePress = (val: string) => {
        if (pin.length < 6) {
            setPin((prev) => prev + val);
        }
    };

    const handleDelete = () => {
        setPin((prev) => prev.slice(0, -1));
    };

    useEffect(() => {
        if (pin.length === 6) {
            setTimeout(() => {
                router.push('/transfer/success');
            }, 500);
        }
    }, [pin]);

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <View className="px-6 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center -ml-2">
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View className="w-10" />
            </View>

            <View className="flex-1 px-6 justify-center items-center">
                <View className="mb-8 items-center">
                    <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-6">
                        <Ionicons name="lock-closed" size={32} color={Colors.primary} />
                    </View>
                    <Text className="text-2xl font-interBold text-textPrimary mb-2">Enter Security PIN</Text>
                    <Text className="text-textSecondary font-inter text-base text-center">
                        Please enter your 6-digit security PIN to confirm this transaction.
                    </Text>
                </View>

                <View className="flex-row justify-center space-x-4 mb-10 w-full px-8">
                    {[...Array(6)].map((_, index) => (
                        <View
                            key={index}
                            className={`w-5 h-5 rounded-full mx-2 ${index < pin.length ? 'bg-primary' : 'bg-slate-200'}`}
                        />
                    ))}
                </View>
            </View>

            <View className="pb-8">
                <Numpad onPress={handlePress} onDelete={handleDelete} />
                <TouchableOpacity className="items-center mt-2">
                    <Text className="text-primary font-interBold text-base">Forgot PIN?</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
