import { Colors } from '@/constants/Colors';
import { useAuthStore } from '@/store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileTab() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.replace('/');
    };

    const menuItems = [
        { icon: 'person-circle-outline', title: 'Personal Information' },
        { icon: 'shield-checkmark-outline', title: 'Security Settings' },
        { icon: 'card-outline', title: 'Manage Cards' },
        { icon: 'help-circle-outline', title: 'Help Center' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-6 pt-4 pb-6 bg-white shadow-sm border-b border-slate-100">
                <Text className="text-xl font-interBold text-textPrimary">Profile</Text>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="bg-white px-6 py-8 items-center border-b border-slate-100">
                    <View className="w-24 h-24 bg-slate-200 rounded-full items-center justify-center mb-4 border-4 border-blue-50">
                        <Ionicons name="person" size={40} color={Colors.textSecondary} />
                    </View>
                    <Text className="text-2xl font-interBold text-textPrimary mb-1">{user?.name || 'User'}</Text>
                    <Text className="text-textSecondary font-inter text-base mb-4">{user?.email || 'user@example.com'}</Text>
                    <View className="bg-blue-50 px-4 py-2 rounded-full">
                        <Text className="text-primary font-interMedium text-sm">Account Type: Premium</Text>
                    </View>
                </View>

                <View className="px-6 py-6">
                    <Text className="text-textSecondary font-interMedium text-sm mb-4">GENERAL</Text>
                    <View className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                className={`flex-row items-center justify-between px-4 py-4 ${index !== menuItems.length - 1 ? 'border-b border-slate-100' : ''}`}
                            >
                                <View className="flex-row items-center">
                                    <View className="w-10 h-10 bg-slate-50 items-center justify-center rounded-xl mr-4">
                                        <Ionicons name={item.icon as any} size={22} color={Colors.textPrimary} />
                                    </View>
                                    <Text className="text-textPrimary font-interMedium text-base">{item.title}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity
                        className="mt-8 bg-red-50 py-4 rounded-xl flex-row justify-center items-center"
                        onPress={handleLogout}
                    >
                        <Ionicons name="log-out-outline" size={20} color={Colors.danger} className="mr-2" />
                        <Text className="text-danger font-interBold text-lg">Log Out</Text>
                    </TouchableOpacity>
                    <View className="h-20" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
