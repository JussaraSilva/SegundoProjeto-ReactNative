import { Icon } from './../../../node_modules/react-native-screens/lib/typescript/components/bottom-tabs/BottomTabsScreen.types.d';
import { StyleSheet } from "react-native";
import { themes } from "../../global/themes";


export const style = StyleSheet.create({
    boxInput: {
        flexDirection: "row",
        width: "100%",
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        marginTop: 10,
        alignItems: "center",
        paddingHorizontal: 10,
        backgroundColor: themes.Colors.lightGray,
        borderColor: themes.Colors.lightGray,
    },
    input: {
        height: "100%",
        width: "90%",
        borderRadius: 40,
    },
    labelInput: {
        marginLeft: 5,
        color: themes.Colors.gray,
        marginTop: 40,
  },
    Icon: {
        width: "100%",
    }
});