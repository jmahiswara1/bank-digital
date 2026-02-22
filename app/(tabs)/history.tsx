import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const historyData = [
    {
        month: 'October 2026', data: [
            { id: '1', title: 'Netflix Subscription', amount: '-Rp 150.000', type: 'out', date: 'Today, 10:00 AM' },
            { id: '2', title: 'Salary Transfer', amount: '+Rp 10.500.000', type: 'in', date: 'Yesterday, 09:00 AM' },
            { id: '3', title: 'Coffee Shop', amount: '-Rp 45.000', type: 'out', date: '12 Oct, 16:30 PM' },
        ]
    },
    {
        month: 'September 2026', data: [
            { id: '4', title: 'Electricity Bill', amount: '-Rp 450.000', type: 'out', date: '28 Sep, 14:15 PM' },
            { id: '5', title: 'Mbappe Transfer', amount: '+Rp 250.000', type: 'in', date: '15 Sep, 11:00 AM' },
        ]
    }
];

export default function HistoryTab() {
    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-6 pt-4 pb-6 bg-white shadow-sm border-b border-slate-100 flex-row items-center justify-between">
                <Text className="text-xl font-interBold text-textPrimary">Transaction History</Text>
                <Ionicons name="filter-outline" size={24} color={Colors.textPrimary} />
            </View>

            <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
                {historyData.map((section, idx) => (
                    <View key={idx} className="mb-6">
                        <Text className="text-textSecondary font-interMedium text-sm mb-3">{section.month}</Text>
                        <View className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                            {section.data.map((tx, index) => (
                                <View
                                    key={tx.id}
                                    className={`flex-row items-center justify-between py-3 ${index !== section.data.length - 1 ? 'border-b border-slate-100' : ''}`}
                                >
                                    <View className="flex-row items-center">
                                        <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${tx.type === 'in' ? 'bg-green-50' : 'bg-red-50'}`}>
                                            <Ionicons name={tx.type === 'in' ? "arrow-down-outline" : "arrow-up-outline"} size={20} color={tx.type === 'in' ? Colors.success : Colors.danger} />
                                        </View>
                                        <View>
                                            <Text className="text-textPrimary font-interMedium text-base mb-1">{tx.title}</Text>
                                            <Text className="text-textSecondary font-inter text-xs">{tx.date}</Text>
                                        </View>
                                    </View>
                                    <Text className={`font-interBold text-base ${tx.type === 'in' ? 'text-success' : 'text-textPrimary'}`}>
                                        {tx.amount}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ))}
                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
