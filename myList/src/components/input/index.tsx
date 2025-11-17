import React, { forwardRef, Fragment, Ref } from "react";
import { View, Text, TextInput, TextInputProps, TouchableOpacity } from 'react-native';
import { style } from "./styles";
import { themes } from "../../global/themes";
import { FontAwesome, Octicons, MaterialIcons } from '@expo/vector-icons';



type IconComponent = React.ComponentType<React.ComponentProps<typeof MaterialIcons>> |
                    React.ComponentType<React.ComponentProps<typeof FontAwesome>> |
                    React.ComponentType<React.ComponentProps<typeof Octicons>>;


type Props = TextInputProps & {
    IconLeft?: IconComponent,
    IconRight?: IconComponent,
    iconLeftName?: string,
    iconRightName?: string,
    title?: string,
    onIconLeftPress?: () => void,
    onIconRightPress?: () => void,
};


export const Input = forwardRef((Props:Props, ref: Ref<TextInput>| null) => {

    const {IconLeft, IconRight, iconLeftName, iconRightName, title, onIconLeftPress, onIconRightPress, ...rest} = Props;

    const calculateSizeWidth = () => {
        if (IconLeft && IconRight) {
            return "80%";
        } else if (IconLeft || IconRight) {
            return "90%";
        } else {
            return "100%";
        }
    };

    return (
        <Fragment>
                <Text style={style.labelInput}>{title}</Text>
            <View style={style.boxInput}>
                {IconLeft ? (
                    <TouchableOpacity onPress={onIconLeftPress}>
                        <IconLeft name={iconLeftName as any} size={20} color={themes.Colors.gray} style={style.Icon}/>
                    </TouchableOpacity>
                ) : null}
                

                <TextInput 
                    ref={ref as Ref<TextInput>}
                    style={[
                        style.input,{width: calculateSizeWidth()

                        }]
                        
                    }
                    {...rest}
                />


                {IconRight ? (
                    <TouchableOpacity onPress={onIconRightPress}>
                        <IconRight name={iconRightName as any} size={20} color={themes.Colors.gray} style={style.Icon}/>
                    </TouchableOpacity>
                ) : (
                    <MaterialIcons 
                        name="email"
                        color={themes.Colors.gray}
                        size={20}
                    />
                )}
            </View>
        </Fragment>
    )

});