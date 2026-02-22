import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const savedContacts = [
    { id: '1', name: 'Sandhika Galih', bank: 'DigiBank', account: '1234567890' },
    { id: '2', name: 'Arda Guler', bank: 'DigiBank', account: '0987654321' },
    { id: '3', name: 'Kopipi', bank: 'Other Bank', account: '555111222' },
];

export default function TransferDestination() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    return (
        <SafeAreaView className="flex-1 bg-white" edges={['top']}>
            <View className="px-6 py-4 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center -ml-2">
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-xl font-interBold text-textPrimary">Transfer To</Text>
                <View className="w-10" />
            </View>

            <View className="px-6 py-4">
                <View className="flex-row items-center border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:border-primary">
                    <Ionicons name="search-outline" size={20} color={Colors.textSecondary} className="mr-3" />
                    <TextInput
                        className="flex-1 text-textPrimary ml-2 text-base font-inter"
                        placeholder="Search name, account number..."
                        placeholderTextColor={Colors.textSecondary}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                <TouchableOpacity
                    className="flex-row items-center bg-blue-50 py-4 px-4 rounded-xl mt-4 border border-blue-100"
                    onPress={() => router.push('/transfer/amount')}
                >
                    <View className="w-10 h-10 bg-primary items-center justify-center rounded-full mr-4">
                        <Ionicons name="add" size={24} color="white" />
                    </View>
                    <View>
                        <Text className="text-primary font-interBold text-base mb-1">New Recipient</Text>
                        <Text className="text-primary font-inter text-xs">Send to a new bank account</Text>
                    </View>
                </TouchableOpacity>
            </View>

            <View className="flex-1 bg-slate-50 pt-4 px-6 rounded-t-3xl border-t border-slate-100 shadow-sm mt-2">
                <Text className="text-textSecondary font-interMedium text-sm mb-4">SAVED CONTACTS</Text>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {savedContacts.map((contact, index) => (
                        <TouchableOpacity
                            key={contact.id}
                            className={`flex-row items-center py-4 ${index !== savedContacts.length - 1 ? 'border-b border-slate-200' : ''}`}
                            onPress={() => router.push('/transfer/amount')}
                        >
                            <View className="w-12 h-12 bg-slate-200 rounded-full items-center justify-center mr-4">
                                <Text className="text-textSecondary font-interBold text-lg">{contact.name.charAt(0)}</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="text-textPrimary font-interBold text-base mb-1">{contact.name}</Text>
                                <Text className="text-textSecondary font-inter text-xs">{contact.bank} • {contact.account}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
                        </TouchableOpacity>
                    ))}
                    <View className="h-10" />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}
