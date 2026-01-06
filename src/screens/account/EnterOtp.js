import React, { useState } from "react";
import {
  AppSafeAreaView,
  AppText,
  Button,
  Input,
  SEMI_BOLD,
  SIXTEEN,
  Toolbar,
} from "../../common";
import { useRoute } from "@react-navigation/native";
import KeyBoardAware from "../../common/KeyboardAware";
import { Keyboard, StyleSheet, View, TouchableOpacity } from "react-native";
import { colors } from "../../theme/colors";
import {
  borderWidth,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
  universalPaddingTop,
} from "../../theme/dimens";
import { errorText, placeHolderText } from "../../helper/Constants";
import { showError } from "../../helper/logger";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { enableTwoFa } from "../../actions/accountActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { verifyOtp, verifyUser } from "../../actions/authActions";
import NavigationService from "../../navigation/NavigationService";
import { appBg, back_ic } from "../../helper/ImageAssets";
import FastImage from "react-native-fast-image";
import { authStyles } from "../auth/authStyles";
import OTPInputView from "@twotalltotems/react-native-otp-input";

const EnterOtp = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);
  const { emailId, mobileNumber, country_code } = userData ?? "";
  const route = useRoute();
  const { email_or_phone } = route?.params?.data ?? "";
  const isLogin = route?.params?.isLogin ?? "";
  const authType = route?.params?.authType ?? "";
  const [code, setCode] = useState("");
  const onSubmit = () => {
    if (!code) {
      showError(errorText.otp);
      return;
    }

    Keyboard.dismiss();
    if (isLogin) {
      const data = {
        email_or_phone: emailId || mobileNumber || email_or_phone,
        otp: code,
        type: authType,
      };
      dispatch(verifyUser(data));
    } else {
      const data = {
        // email_or_phone: emailId || authType == 0 ? `${country_code} ${mobileNumber}` : `${mobileNumber}`,
        email_or_phone:
          authType === 1
            ? emailId
            : authType === 3
            ? `${country_code} ${mobileNumber}`
            : authType === 0 && userData?.["2fa"] === 1
            ? emailId
            : `${country_code} ${mobileNumber}`,
        type: authType,
        verification_code: code,
      };
      dispatch(enableTwoFa(data));
    }
    setCode("");
  };

  console.log(email_or_phone, "email_or_phone");

  return (
    <AppSafeAreaView
      source={theme !== "Dark" && appBg}
      style={{ backgroundColor: theme === "Dark" && "#0A0A0A" }}
    >
      <KeyBoardAware containerStyle={{justifyContent: "space-between"}}>
        <View >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "75%",
            marginTop: 20,
            marginHorizontal: 10,
          }}
        >
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>
            Two Factor Authentication
          </AppText>
        </View>
        <AppText style={{ alignSelf: "center", marginLeft: 25 }}>
          {authType === 2
            ? "Your Code will be sent to Authenticator App"
            : `Your Code has been sent ${authType === 1 ? "to Email" : authType === 3 ?  "to Mobile" : ""} `}
        </AppText>
        <View
          style={[
            theme !== "Dark" ? authStyles.card : styles.cardDark,
            { margin: 20 },
          ]}
        >
          {/* <Input
            // title={placeHolderText.code}
            placeholder={placeHolderText.code}
            value={code}
            onChangeText={(text) => setCode(text)}
            containerStyle={{borderWidth: 1, borderColor: "#595959"}}
            autoCapitalize="none"
            returnKeyType="done"
            keyboardType="numeric"
            onSubmitEditing={() => onSubmit()}
          /> */}
          <OTPInputView
                style={{
                  width: "100%",
                  height: 100,
                  justifyContent: "flex-start",
                }}
                pinCount={6} // number of OTP digits
                // autoFocusOnLoad
                codeInputFieldStyle={styles.underlineStyleBase}
                codeInputHighlightStyle={styles.underlineStyleHighLighted}
                onCodeChanged={setCode} // update state while typing
                onCodeFilled={(otp) => {
                  // called when all digits entered
                  console.log("OTP Entered: ", otp?.length);
                  if (otp?.length == 6) {
                    if (isLogin) {
                      const data = {
                        email_or_phone: emailId || mobileNumber || email_or_phone,
                        otp: parseInt(otp),
                        type: authType,
                      };
                      dispatch(verifyUser(data));
                    } else {
                      const data = {
                        // email_or_phone: emailId || authType == 0 ? `${country_code} ${mobileNumber}` : `${mobileNumber}`,
                        email_or_phone:
                          authType === 1
                            ? emailId
                            : authType === 3
                            ? `${country_code} ${mobileNumber}`
                            : authType === 0 && userData?.["2fa"] === 1
                            ? emailId
                            : authType === 0 && userData?.["2fa"] === 3 ? `${country_code} ${mobileNumber}` : emailId || `${country_code} ${mobileNumber}`,
                        type: authType,
                        verification_code: parseInt(otp),
                      };
                      dispatch(enableTwoFa(data));
                    }
                  }
                }}
              />
          
        </View>
        </View>
        
        <Button
            children="Submit"
            disabled={!code}
            onPress={() => onSubmit()}
            containerStyle={styles.button}
          />
      </KeyBoardAware>

      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default EnterOtp;
const styles = StyleSheet.create({
  container: {
    paddingTop: universalPaddingTop,
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    padding: universalPaddingHorizontal,
    borderWidth: borderWidth,
    borderColor: "#D4D4D4",
    borderRadius: 10,
  },
  button: {
    marginVertical: universalPaddingHorizontalHigh,
    width: "80%",
    alignSelf: "center",
    marginBottom: "5%"
  },
  cardDark: {
    padding: 12,
    marginTop: 20,
    borderRadius: 15,
    // backgroundColor: "#18191D",
    // borderWidth: 1,
    // borderColor: "#595959",
  },
  underlineStyleBase: {
    width: 40,
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.inputBorder,
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    // gap: 10
  },
  underlineStyleHighLighted: {
    borderColor: colors.disabledText,
  },
});
