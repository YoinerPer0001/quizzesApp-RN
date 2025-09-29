import { Button, TextInput } from 'react-native-paper';
import { Alert } from "react-native";

type buttonProps = {
    mode?: "text" | "outlined" | "contained" | "elevated" | "contained-tonal",
    buttonColor?: string,
    borderColor?: string
    height?: number,
    borderRadius?: number,
    onPress: () => void,
    children: React.ReactNode,
    icon?:string | React.ReactNode
}

export default function CustomButton({
    mode = "contained",
    buttonColor = "#EC6838",
    borderColor = "transparent",
    height = 56,
    borderRadius = 5,
    onPress,
    children,
    icon
}: buttonProps) {
    return (
        <Button 
            className='my-2'
            mode={mode}
            icon = {()=> icon ?? undefined}
            buttonColor={buttonColor}
            labelStyle={{ fontSize: 18 }}
            contentStyle={{ height: height }}
            style={{ borderRadius: borderRadius , borderColor: borderColor }}
            onPress={() => onPress()}
        >
           {children}
        </Button>
    )
}