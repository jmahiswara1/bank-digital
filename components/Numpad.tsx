import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';

interface NumpadProps {
    onPress: (val: string) => void;
    onDelete: () => void;
}

const numpadLayout = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete'],
];

export default function Numpad({ onPress, onDelete }: NumpadProps) {
    return (
        <View className="px-8 pb-8">
            {numpadLayout.map((row, rowIndex) => (
                <View key={rowIndex} className="flex-row justify-between mb-4">
                    {row.map((item, colIndex) => {
                        if (item === '') {
                            return <View key={`${rowIndex}-${colIndex}`} className="w-20 h-20" />;
                        }

                        if (item === 'delete') {
                            return (
                                <TouchableOpacity
                                    key={`${rowIndex}-${colIndex}`}
                                    className="w-20 h-20 items-center justify-center rounded-full"
                                    onPress={onDelete}
                                >
                                    <Ionicons name="backspace-outline" size={32} color={Colors.textPrimary} />
                                </TouchableOpacity>
                            );
                        }

                        return (
                            <TouchableOpacity
                                key={`${rowIndex}-${colIndex}`}
                                className="w-20 h-20 bg-slate-50 items-center justify-center rounded-full"
                                onPress={() => onPress(item)}
                            >
                                <Text className="text-3xl font-interMedium text-textPrimary">{item}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            ))}
        </View>
    );
}
