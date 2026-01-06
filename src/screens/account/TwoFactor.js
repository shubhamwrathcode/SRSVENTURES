import React, { useEffect, useState } from "react";
import {
  AppSafeAreaView,
  AppText,
  Button,
  SEMI_BOLD,
  SIXTEEN,
  Toolbar,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { StyleSheet, View } from "react-native";
import {
  borderWidth,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
  universalPaddingTop,
} from "../../theme/dimens";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { generateTwoFactorQr } from "../../actions/accountActions";
import { forgotOtp, sendOtp } from "../../actions/authActions";
import NavigationService from "../../navigation/NavigationService";
import { ENTER_OTP_SCREEN } from "../../navigation/routes";
import { commonStyles } from "../../theme/commonStyles";
import { Switch } from "react-native-switch";
import { colors } from "../../theme/colors";
import { appBg, back_ic, HomeBg } from "../../helper/ImageAssets";
import { TouchableOpacity } from "react-native-gesture-handler";
import FastImage from "react-native-fast-image";
import { authStyles } from "../auth/authStyles";

const SingleBoxNotificationSettings = ({ title, state, setState, value, theme }) => {
  return (
    <View style={[theme !== "Dark" ? styles.singleBox : styles.singleDarkBox]}>
      <AppText weight={SEMI_BOLD}>{title}</AppText>
      <Switch
        value={state}
        onValueChange={(val) => setState(value)}
        disabled={state}
        circleSize={18}
        barHeight={22}
        circleBorderWidth={0}
        backgroundActive={colors.buttonBg}
        backgroundInactive={"#C5C5C5"}
        circleActiveColor={colors.white}
        circleInActiveColor={colors.white}
        changeValueImmediately={true} // if rendering inside circle, change state immediately or wait for animation to complete
        renderActiveText={false}
        renderInActiveText={false}
        innerCircleStyle={{}}
        switchLeftPx={3}
        switchRightPx={3}
      />
    </View>
  );
};

const TwoFactor = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);

  const { emailId, mobileNumber, country_code } = userData ?? "";
  console.log('isAuth:', isAuth);

  const [isAuth, setIsAuth] = useState(0);

  useEffect(() => {
    if (userData && userData["2fa"]) {
      setIsAuth(userData["2fa"]);
      return;
    }
  }, []);

  const onSubmit = () => {
    if (isAuth === 2) {
      dispatch(generateTwoFactorQr());
    } else if (isAuth === 3) {
      const data = {
        email_or_phone: `${country_code} ${mobileNumber}`,
        resend: true,
      };
      dispatch(forgotOtp(data));
      NavigationService.navigate(ENTER_OTP_SCREEN, {
        title: "Verify Mobile OTP",
        removeAuth: true,
        authType: isAuth,
      });
    }
    else if (isAuth === 1) {
      const data = {
        email_or_phone: emailId,
        resend: true,
      };
      dispatch(forgotOtp(data));
      NavigationService.navigate(ENTER_OTP_SCREEN, {
        title: "Verify Email OTP",
        removeAuth: true,
        authType: isAuth,
      });
    } else if (isAuth === 0) {
        if (userData?.['2fa'] == 1) {
          const data = {
            email_or_phone: emailId,
            resend: true,
          };
          dispatch(forgotOtp(data));
          NavigationService.navigate(ENTER_OTP_SCREEN, {
            title: "Verify Email OTP",
            removeAuth: true,
            authType: isAuth,
          });
        } else if(userData?.['2fa'] == 3) {
          const data = {
            email_or_phone: `${country_code} ${mobileNumber}`,
            resend: true,
          };
          dispatch(forgotOtp(data));
          NavigationService.navigate(ENTER_OTP_SCREEN, {
            title: "Verify Mobile OTP",
            removeAuth: true,
            authType: isAuth,
          });
        } else if(userData?.['2fa'] == 2) {
          const data = {
            email_or_phone: emailId ||  `${country_code} ${mobileNumber}`,
            resend: true,
          };
          dispatch(forgotOtp(data));
          NavigationService.navigate(ENTER_OTP_SCREEN, {
            title: "Verify OTP",
            removeAuth: true,
            authType: isAuth,
          });
        }
    }
    // else {
    //   const data = {
    //     email_or_phone: emailId,
    //     resend: true,
    //   };
    //   dispatch(forgotOtp(data));
    //   NavigationService.navigate(ENTER_OTP_SCREEN, {
    //     title: "Verify Email OTP",
    //     removeAuth: true,
    //     authType: isAuth,
    //   });
    // }
  };
  return (
    <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor: theme === "Dark" && "#0A0A0A"}}>
      <KeyBoardAware>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "72%",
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
            Two Factor Authentication{" "}
          </AppText>
        </View>
        <View style={[theme !== "Dark" ? authStyles.card : styles.cardDark, {margin: 20}]}>
          <SingleBoxNotificationSettings
            title={"Authenticator App"}
            state={isAuth === 2}
            setState={setIsAuth}
            value={2}
            theme={theme}
          />
          {mobileNumber && (
            <SingleBoxNotificationSettings
              title={"Mobile OTP"}
              state={isAuth === 3}
              setState={setIsAuth}
              value={3}
              theme={theme}
            />
          )}

          {emailId && (
            <SingleBoxNotificationSettings
              title={"Email OTP"}
              state={isAuth === 1}
              setState={setIsAuth}
              value={1}
              theme={theme}
            />
          )}

          <SingleBoxNotificationSettings
            title={"None"}
            state={isAuth === 0}
            setState={setIsAuth}
            value={0}
            theme={theme}
          />
          
        </View>
        <Button
            children="Submit"
            onPress={() => onSubmit()}
            disabled={isAuth === userData["2fa"]}
            containerStyle={styles.button}
            titleStyle={styles.buttonTitle}
          />
        {/* <View style={commonStyles.backGround}>
          <Button
            children="Submit"
            onPress={() => onSubmit()}
            disabled={isAuth === userData["2fa"]}
            containerStyle={styles.button}
            titleStyle={styles.buttonTitle}
          />
        </View> */}
      </KeyBoardAware>

      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default TwoFactor;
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
    margin: universalPaddingHorizontalHigh,
    marginHorizontal: 20,
  },
  buttonTitle: {},
  singleBox: {
    paddingHorizontal: universalPaddingHorizontalHigh,
    marginVertical: 5,
    paddingVertical: universalPaddingHorizontal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 10,
    backgroundColor: colors.inputBackground
  },

  singleDarkBox: {
    // paddingHorizontal: universalPaddingHorizontalHigh,
    marginVertical: 5,
    paddingVertical: universalPaddingHorizontal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 10,
    // borderWidth: 1,
    // borderColor: "#595959",
    // backgroundColor: "#18191D"
  },

  cardDark: {
    padding: 12,
    marginTop: 20,
    borderRadius: 15,
    // backgroundColor: "#18191D",
    // borderWidth: 1,
    // borderColor: "#595959",
  },
});
