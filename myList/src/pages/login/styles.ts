import { Dimensions, StyleSheet } from "react-native";
import { themes } from "../../global/themes";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  boxTop: {
    height: Dimensions.get("window").height / 3,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  boxMid: {
    height: Dimensions.get("window").height / 3,
    width: "100%",
    paddingHorizontal: 37,
    justifyContent: "center",
  },
  boxBottom: {
    height: Dimensions.get("window").height / 4,
    width: "100%",
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    fontWeight: "bold",
    marginTop: 40,
    fontSize: 18,
  },

  labelInput: {
    marginLeft: 5,
    color: themes.Colors.gray,
    marginTop: 40,
  },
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

  button: {
    width: 250,
    height: 50,
    backgroundColor: themes.Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 40,
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  },
  textButton: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  textBottom: {
    color: themes.Colors.gray,
    fontWeight: "bold",
    fontSize: 16,
  },
});
