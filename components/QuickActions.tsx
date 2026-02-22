import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

const actions = [
    { id: 1, name: 'Transfer', icon: 'swap-horizontal-outline', route: '/transfer' },
    { id: 2, name: 'Top Up', icon: 'wallet-outline', route: null },
    { id: 3, name: 'Pay Bill', icon: 'receipt-outline', route: null },
    { id: 4, name: 'More', icon: 'grid-outline', route: null },
];

export default function QuickActions() {
    const router = useRouter();

    const handlePress = (route: string | null) => {
        if (route) {
            router.push(route as any);
        }
    };

    return (
        <View className="flex-row justify-between mb-8">
            {actions.map((action) => (
                <TouchableOpacity
                    key={action.id}
                    className="items-center"
                    onPress={() => handlePress(action.route)}
                >
                    <View className="w-14 h-14 bg-blue-50 rounded-2xl items-center justify-center mb-2">
                        <Ionicons name={action.icon as any} size={24} color={Colors.primary} />
                    </View>
                    <Text className="text-textPrimary font-interMedium text-xs">{action.name}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}
