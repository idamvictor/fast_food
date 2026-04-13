import {View, Text, TextInput, TouchableOpacity} from 'react-native'
import {CustomInputProps} from "@/type";
import {useState} from "react";
import cn from "clsx";
import {Ionicons} from "@expo/vector-icons";

const CustomInput = ({
    placeholder = 'Enter text',
    value,
    onChangeText,
    label,
    secureTextEntry = false,
    keyboardType="default"
}: CustomInputProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View className="w-full">
            <Text className="label">{label}</Text>

            <View className={cn(
                'flex-row items-center border-b w-full',
                isFocused ? 'border-primary' : 'border-gray-300'
            )}>
                <TextInput
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    placeholderTextColor="#888"
                    className="p-3 flex-1 text-base font-quicksand-semibold text-dark-100 leading-5"
                />
                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        className="p-3"
                    >
                        <Ionicons
                            name={showPassword ? "eye-off-outline" : "eye-outline"}
                            size={22}
                            color={isFocused ? "#FE8C00" : "#888"}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    )
}
export default CustomInput

