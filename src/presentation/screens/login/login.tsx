import { Alert, Image, Text, View } from "react-native";
import { useState } from "react";
import Logo from '../../assets/logo.png'
import LoginStyles from "./styles";
import { StyleSheet, KeyboardAvoidingView } from "react-native";

import CustomTextInput from "../../components/customTextInput";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import CustomButton from "../../components/customButton";
import googleIcon from '../../assets/google.png'




export default function Login() {
    const [textEmail, setTextEmail] = useState('');
    const [textPassInput, setTextPassword] = useState('');
    const [showPass, setShowPass] = useState(false)

    return (
        <View className="flex-1 pt-6">

            <KeyboardAwareScrollView
                style={{ flex: 3 }}
                enableOnAndroid={true}
                extraScrollHeight={60}
                keyboardShouldPersistTaps="handled"
            >
                <View className="flex-col items-center px-6">
                    <Image source={Logo} style={LoginStyles.imageLogo} />
                    <Text className="text-white text-5xl mt-3 font-semibold">Quiz AI Creator</Text>
                    <Text className="text-white text-lg mt-2 italic font-light">
                        Make a quiz out of any topic
                    </Text>

                    <View className="w-full mt-8">
                        <CustomTextInput
                            label="Email"
                            value={textEmail}
                            onChangeText={setTextEmail}
                            icon="email"
                            onPressIcon={() => setShowPass(!showPass)}
                        />

                        <CustomTextInput
                            label="Password"
                            value={textPassInput}
                            onChangeText={setTextPassword}
                            icon="lock"
                            secureText={!showPass}
                            iconRight={!showPass ? "eye" : "eye-off"}
                            onPressIcon={() => setShowPass(!showPass)}
                        />

                        <CustomButton
                            onPress={() => Alert.alert("holi")}
                            children={<Text>Log in</Text>}
                        />
                    </View>
                </View>

                <View className="p-4 flex flex-col justify-center items-center" >
                    <Text className="text-center text-gray-400 mb-0 text-lg">
                        Forgot your password?
                    </Text>

                    <View className="h-10 my-4 w-full  flex flex-row justify-center items-center">
                        <View style={{ height: 1 }} className=" my-4 flex-1 bg-gray-300"></View>
                        <Text className="mx-2 text-gray-300">Or</Text>
                        <View style={{ height: 1 }} className="h-1 my-4 flex-1 bg-gray-300"></View>
                    </View>


                    <View className="w-full">
                        <CustomButton
                            buttonColor="#ffffff"
                            icon={<Image source={googleIcon}
                                style={{ width: 30, height: 30 }} />}
                            onPress={() => Alert.alert("Google login")}>

                            <Text className="text-OrangeMain">Sign In with Google</Text>
                        </CustomButton>
                    </View>



                    <View className="mt-4 w-52">
                        <Text className="text-center text-gray-400 mb-2  text-lg">
                            Don't have an account?
                        </Text>

                        <CustomButton
                            borderColor="#EC6838"
                            onPress={() => { }}
                            mode='outlined'
                            buttonColor="transparent">
                            <Text className="text-OrangeMain">Register</Text>
                        </CustomButton>
                    </View>
                </View>
            </KeyboardAwareScrollView>
        </View>

    );

}

