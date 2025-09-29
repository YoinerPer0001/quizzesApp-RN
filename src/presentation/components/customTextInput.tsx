import { View } from "react-native"
import { TextInput } from 'react-native-paper';

type props = {
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    icon?: string;
    backgroundColor?: string,
    secureText?: boolean,
    iconRight?: string,
    onPressIcon: () => void
}

export default function CustomTextInput({
    label,
    value,
    onChangeText,
    icon,
    backgroundColor,
    secureText,
    iconRight,
    onPressIcon
}: props) {

    return (
        <View className="h-auto w-full flex flex-col my-2">
            <TextInput
                mode="flat"
                label={label}
                value={value}
                textColor="black"
                selectionColor="black"
                onChangeText={onChangeText}
                left={<TextInput.Icon icon={icon ?? ''} />}
                right={iconRight ? <TextInput.Icon icon={iconRight} onPress={onPressIcon} /> : ''}
                secureTextEntry={secureText}
                style={{
                    borderRadius: 5,
                    backgroundColor: backgroundColor ?? "white",
                }}
                activeUnderlineColor="#EC6838"
            />
        </View>
    )
}