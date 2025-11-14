import React from "react";

import {Text, Image, View, TextInput} from "react-native";

import { style } from "./styles";
import { MaterialIcons } from '@react-native-vector-icons/material-icons';




import Logo from "../../assets/logo.png";
import { themes } from "../../global/themes";

export default function Login(){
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
                <Text style={style.labelInput}>ENDEREÇO DE EMAIL</Text>
                <View style={style.boxInput}>
                    <TextInput style={style.input}/>
                        <MaterialIcons name="email" 
                            color={themes.Colors.gray} 
                            size={20} 
                        />
                </View>
                <Text style={style.labelInput}>SENHA</Text>
                    <TextInput style={style.input}/>
                        <MaterialIcons name="email" 
                            color={themes.Colors.gray} 
                            size={20} 
                        />
                
                
            </View>
            <View style={style.boxBottom}>
                
            </View>
        </View>
    )
}