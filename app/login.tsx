import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/useAuthStore';

export default function LoginScreen() {
    const router = useRouter();
    const { login } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        if (email && password) {
            login(email);
            router.replace('/(tabs)');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1 px-6 justify-center"
            >
                <TouchableOpacity
                    className="absolute top-12 left-6 z-10 w-10 h-10 items-center justify-center rounded-full bg-slate-100"
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#0F172A" />
                </TouchableOpacity>

                <View className="mb-10 mt-16">
                    <Text className="text-3xl font-bold text-[#0F172A] mb-2">Welcome Back</Text>
                    <Text className="text-[#64748B] text-base">Sign in to continue to your account</Text>
                </View>

                <View className="space-y-4 mb-8">
                    <View>
                        <Text className="text-[#0F172A] font-medium mb-2">Email Address</Text>
                        <View className="flex-row items-center border border-slate-300 rounded-xl px-4 py-3 bg-slate-50 focus:border-[#1E3A8A]">
                            <Ionicons name="mail-outline" size={20} color="#64748B" className="mr-3" />
                            <TextInput
                                className="flex-1 text-[#0F172A] ml-2 text-base"
                                placeholder="Enter your email"
                                placeholderTextColor="#94A3B8"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    <View className="mt-4">
                        <Text className="text-[#0F172A] font-medium mb-2">Password</Text>
                        <View className="flex-row items-center border border-slate-300 rounded-xl px-4 py-3 bg-slate-50 focus:border-[#1E3A8A]">
                            <Ionicons name="lock-closed-outline" size={20} color="#64748B" className="mr-3" />
                            <TextInput
                                className="flex-1 text-[#0F172A] ml-2 text-base"
                                placeholder="Enter your password"
                                placeholderTextColor="#94A3B8"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#64748B" />
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity className="self-end mt-2">
                            <Text className="text-[#3B82F6] font-medium">Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity
                    className="w-full bg-[#1E3A8A] py-4 rounded-xl items-center mb-6"
                    onPress={handleLogin}
                >
                    <Text className="text-white font-bold text-lg">Sign In</Text>
                </TouchableOpacity>

                <View className="flex-row justify-center items-center">
                    <Text className="text-[#64748B]">Don't have an account? </Text>
                    <TouchableOpacity>
                        <Text className="text-[#3B82F6] font-bold">Register</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
