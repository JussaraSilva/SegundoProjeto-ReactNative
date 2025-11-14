import { Dimensions, StyleSheet } from "react-native";
import { themes } from "../../global/themes";


export const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    boxTop: {
        height: Dimensions.get("window").height/3,
        width: "100%",
        
        alignItems: "center",
        justifyContent:"center",
    },
    boxMid: {
        height: Dimensions.get("window").height/4,
        width: "100%",
        
        paddingHorizontal: 37,
    },
    boxBottom: {
        height: Dimensions.get("window").height/3,
        width: "100%",
        backgroundColor: "blue",
    },
    logo: {
        width:80,
        height:80,
    },
    title: {
        fontWeight: "bold",
        marginTop: 40,
        fontSize:18,
    },

    labelInput: {
        marginLeft: 5,
        color:themes.Colors.gray,
        marginTop: 40,
    },
    boxInput: {
        flexDirection: "row",
        width:"100%",
        height:40,
        borderWidth: 1,
        borderRadius:40,
        marginTop:10,
        alignItems:"center",
        paddingHorizontal: 5,
        backgroundColor:themes.Colors.lightGray,
        borderColor:themes.Colors.lightGray,
    },
    input: {
        height:"100%",
        width:"90%",
        borderRadius:40,
    }

})