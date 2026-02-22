import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

export default function VirtualCard() {
    return (
        <View className="bg-primary rounded-3xl p-6 mb-6 overflow-hidden relative">
            <View className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white opacity-10" />
            <View className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full bg-accent opacity-20" />

            <View className="flex-row justify-between items-start mb-8">
                <Text className="text-white font-interBold text-lg tracking-widest">DIGIBANK</Text>
                <Ionicons name="wifi" size={24} color="white" style={{ transform: [{ rotate: '90deg' }] }} />
            </View>

            <Text className="text-white font-interMedium text-xl tracking-[4px] mb-6">
                **** **** **** 3456
            </Text>

            <View className="flex-row justify-between items-end">
                <View>
                    <Text className="text-slate-300 font-inter text-xs mb-1">Card Holder</Text>
                    <Text className="text-white font-interMedium">Jmahiswara</Text>
                </View>
                <View>
                    <Text className="text-slate-300 font-inter text-xs mb-1">Expires</Text>
                    <Text className="text-white font-interMedium">12/28</Text>
                </View>
                <View className="flex-row">
                    <View className="w-8 h-8 rounded-full bg-red-500 opacity-80" />
                    <View className="w-8 h-8 rounded-full bg-yellow-400 opacity-80 -ml-4" />
                </View>
            </View>
        </View>
    );
}
