import React from "react";
import { useNavigation } from "@react-navigation/native";



import { Text, Image, View, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";

import { style } from "./styles";
import { MaterialIcons } from '@expo/vector-icons';





import Logo from "../../assets/logo.png";
import { themes } from "../../global/themes";
import { Input } from "../../components/input";

export default function Login() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    async function getLogin() {
        try {
            setLoading(true);

            if (!email || !password) {
                return Alert.alert("Erro", "Preencha todos os campos!");

            }

            setTimeout(() => {
                if (email == "jujujussara2013@gmail.com" && password == "123456") {
                    Alert.alert("Sucesso", "Login realizado com sucesso!");
                }
                else {
                    Alert.alert("Erro", "Email ou senha incorretos!");
                }
                setLoading(false);

            }, 3000);


        } catch (error) {
            console.log(error);
        }
    }
    console.log(loading);
    return (
        <View style={style.container}>
            <View style={style.boxTop}>
                <Image
                    source={Logo}
                    style={style.logo}
                    resizeMode="contain"
                />
                <Text style={style.title}>Bem vindo de Volta!</Text>
            </View>
            <View style={style.boxMid}>
                <Input
                    value={email}
                    onChangeText={setEmail}
                    title="ENDEREÇO DE E-MAIL"
                    iconRightName="email"
                        IconRight={MaterialIcons}
                 />
                <Input
                    value={password}
                    onChangeText={setPassword}
                    title="SENHA"
                    iconRightName="visibility-off"
                    IconRight={MaterialIcons}
                />
                

                {/* <Text style={style.labelInput}>ENDEREÇO DE EMAIL</Text>
                <View style={style.boxInput}>
                    <TextInput style={style.input}
                        value={email}
                        onChangeText={setEmail}
                    />
                    <MaterialIcons name="email"
                        color={themes.Colors.gray}
                        size={20}
                    />
                </View>
                <Text style={style.labelInput}>SENHA</Text>
                <View style={style.boxInput}>
                    <TextInput style={style.input}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <MaterialIcons name="visibility"
                        color={themes.Colors.gray}
                        size={20}
                    />
                </View> */}


            </View>
            <View style={style.boxBottom}>
                <TouchableOpacity style={style.button} onPress={() => getLogin()}>
                    {
                        loading ?
                            <ActivityIndicator color={"#FFF"} size={"small"} />
                            :
                            <Text style={style.textButton}>Entrar</Text>

                    }

                </TouchableOpacity>
            </View>
            <Text style={style.textBottom}>
                Não tem conta?{" "}
                <Text style={{ color: themes.Colors.primary, fontWeight: "bold" }}>
                    Crie agora
                </Text>
            </Text>

        </View>
    )
}