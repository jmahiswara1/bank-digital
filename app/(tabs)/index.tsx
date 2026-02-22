import BalanceCard from '@/components/BalanceCard';
import QuickActions from '@/components/QuickActions';
import VirtualCard from '@/components/VirtualCard';
import { Colors } from '@/constants/Colors';
import { useAuthStore } from '@/store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const recentTransactions = [
  { id: '1', title: 'Netflix Subscription', amount: '-Rp 150.000', type: 'out', date: 'Today, 10:00 AM' },
  { id: '2', title: 'Salary Transfer', amount: '+Rp 10.500.000', type: 'in', date: 'Yesterday, 09:00 AM' },
  { id: '3', title: 'Coffee Shop', amount: '-Rp 45.000', type: 'out', date: '12 Oct, 16:30 PM' },
];

export default function HomeScreen() {
  const { user } = useAuthStore();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>

        <View className="flex-row justify-between items-center mb-6">
          <View className="flex-row items-center">
            <View className="w-12 h-12 bg-slate-200 rounded-full mr-4 items-center justify-center overflow-hidden border-2 border-primary">
              <Ionicons name="person" size={24} color={Colors.textSecondary} />
            </View>
            <View>
              <Text className="text-textSecondary font-inter text-sm mb-1">Good Morning,</Text>
              <Text className="text-textPrimary font-interBold text-lg">{user?.name || 'User'}</Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 bg-white rounded-full items-center justify-center right-0 relative shadow-sm border border-slate-100">
            <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
            <View className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
          </TouchableOpacity>
        </View>

        <BalanceCard />
        <VirtualCard />
        <QuickActions />

        <View className="mb-4 flex-row justify-between items-center">
          <Text className="text-lg font-interBold text-textPrimary">Recent Transactions</Text>
          <TouchableOpacity>
            <Text className="text-sm font-interMedium text-accent">See All</Text>
          </TouchableOpacity>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-8 shadow-sm border border-slate-100">
          {recentTransactions.map((tx, index) => (
            <View
              key={tx.id}
              className={`flex-row items-center justify-between py-3 ${index !== recentTransactions.length - 1 ? 'border-b border-slate-100' : ''}`}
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
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
