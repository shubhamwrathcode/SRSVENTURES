import React, { useEffect, useRef, useState } from "react";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  BOLD,
  Button,
  DISCLAIMTEXT,
  EIGHTEEN,
  FOURTEEN,
  Input,
  LIGHTGREY,
  MEDIUM,
  NORMAL,
  SEMI_BOLD,
  TEN,
  THIRTEEN,
  TWELVE,
  TWENTY_SIX,
  WHITE,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { Dimensions, Keyboard, StyleSheet, View } from "react-native";
import { authStyles } from "./authStyles";
import { CAPTCHA_KEY, SITE_URL } from "../../helper/Constants";
import { showError } from "../../helper/logger";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { googleRegister, register, registerWithPhone, sendOtp, verifyOtp } from "../../actions/authActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import {
  appBg,
  loginDarkBg,
  captchaIcon,
  fipLogo,
  MAINHOME_BG,
  back_ic,
  downIcon,
  upIcon,
  googleIcon,
} from "../../helper/ImageAssets";
import {
  checkValue,
  validateEmail,
  validatePassword,
} from "../../helper/utility";
import NavigationService from "../../navigation/NavigationService";
import { CMS_SCREEN, LOGIN_SCREEN } from "../../navigation/routes";
import Checkbox from "../../common/Checkbox";
import FastImage from "react-native-fast-image";
import { useRoute } from "@react-navigation/native";
import { appOperation } from "../../appOperation";
import { registerVerifyToken } from "../../actions/accountActions";
import { colors } from "../../theme/colors";
import { CountrySelector } from "../../common/CountrySelector";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import Recaptcha from "react-native-recaptcha-that-works";
import OTPInputView from "react-native-otp-input-view";
import { isValidPhoneNumber } from "libphonenumber-js";
import { setLoading } from "../../slices/authSlice";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
const Width = Dimensions.get("window").width;
// import {PickerSelect} from '../../common/PickerSelect';
// import {countryCodes} from '../../helper/dummydata';
// import Recaptcha from 'react-native-recaptcha-that-works';

const RenderTabBarAuth = (props) => {
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const routes = [
    { key: "first", title: checkValue(languages?.mobile) },
    { key: "second", title: checkValue(languages?.email) },
  ];
  return (
    <View style={authStyles.tabBarMain}>
      {routes.map((route, i) => {
        return (
          <TouchableOpacityView
            key={i}
            onPress={() => {
              props?.setIndex(i);
            }}
            style={
              i === props?.index
                ? authStyles.tabBarActive
                : authStyles.tabBarInActive
            }
          >
            <AppText
              type={FOURTEEN}
              weight={SEMI_BOLD}
              color={i === props?.index ? YELLOW : BLACK}
            >
              {route.title}
            </AppText>
          </TouchableOpacityView>
        );
      })}
    </View>
  );
};

const Register = () => {
  const route = useRoute();
  console.log(route?.params?.myToken, "route");
  const myToken = route?.params?.myToken;
  const userInfo = route?.params?.userData;
  const dispatch = useAppDispatch();
  const otpInput = useRef(null);
  const passwordInput = useRef(null);
  const recaptcha = useRef();
  const theme = useAppSelector((state) => state.auth.theme);
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  const [signUpId, setSignUpId] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showRefer, setShowRefer] = useState(false);
  const [referCode, setReferCode] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [otpText, setOtpText] = useState(checkValue(languages?.register_nine));
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [countryCode, setCountryCode] = useState(["91"]);
  const [country, setCountry] = useState("IN");
  const [verifyToken, setVerifyToken] = useState(myToken || false);
  const [userData, setData] = useState("");
  const [isRobot, setIsRobot] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [disableBtn, setDisbaleBtn] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isGoogleSignInInProgress, setIsGoogleSignInInProgress] =
  useState(false);

  useEffect(() => {
    setSignUpId("");
    setPassword("");
    setReferCode("");
  }, [index]);

  const handleClearCaptcha = () => {
    setIsRobot(false);
    setCaptchaToken("");
  };

  useEffect(() => {
    try {
      GoogleSignin.configure({
        webClientId:
          "181209853085-4biots3iul9k7ag9qudhirgj3olapj4n.apps.googleusercontent.com",
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
    } catch (e) {
      console.warn("GoogleSignin.configure error", e);
    }

    // Cleanup function to handle component unmounting
    return () => {
      // Reset Google Sign-In state when component unmounts
      setIsGoogleSignInInProgress(false);
    };
  }, []);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setDisbaleBtn(false);
    }
    return () => clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      (e) => {
        setKeyboardVisible(true); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const onSubmit = (token) => {
    if (index === 1) {
      console.log(!validateEmail(signUpId), "validateEmail");
      if (!validateEmail(signUpId)) {
        showError(checkValue(languages?.error_email));
        return;
      }
    } else if (index === 0 ) {
      let phone = Number(signUpId);
      if (!isValidPhoneNumber(`+${countryCode}${phone}`)) {
        showError(checkValue(languages?.error_userName));
        return;
      }
     
    }
    if (!password) {
      showError(checkValue("Please Enter Password"));
      return;
    }
    if (!validatePassword(password)) {
      showError(checkValue(languages?.error_passwordRegex));
      return;
    }
    onRegister(token);
  };

  const signupWithGoogle = async () => {
    // Prevent multiple simultaneous calls
    if (isGoogleSignInInProgress) {
      console.log(
        "Google Sign-In already in progress, ignoring duplicate call"
      );
      return;
    }

    try {
      console.log("Starting Google Sign-In...");
      setIsGoogleSignInInProgress(true);
      dispatch(setLoading(true));
      // Prefer native Google sign-in (no external browser)
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const account = await GoogleSignin.signIn();
      console.log("Native Google account:", account);

      // Fetch short-lived OAuth access token (Android only; iOS returns null)
      const tokens = await GoogleSignin.getTokens();
      console.log("Google tokens:", tokens);

      let data = {
        Token: tokens?.accessToken || account?.data?.idToken,
        type: 'google',
        referral_code: referCode,
      };

      dispatch(googleRegister(data));
      // await api.post('/login', userData);
    } catch (error) {
      console.error("Google Sign In Error:", error);

      // Handle specific error types
      if (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof error.message === "string" &&
        error.message.includes("User cancelled flow")
      ) {
        showError("Google Sign-In was cancelled");
      } else if (error.message && error.message.includes("Network error")) {
        showError("Network error. Please check your internet connection.");
      } else if (error.message && error.message.includes("Invalid client")) {
        showError(
          "Google Sign-In configuration error. Please contact support."
        );
      } else if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        showError("Google Sign-In was cancelled");
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        showError("Google Sign-In already in progress");
      } else if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE
      ) {
        showError("Google Play Services not available or outdated");
      } else {
        const fallbackMessage =
          (typeof error === "string" && error) ||
          error?.message ||
          error?.error ||
          error?.error_description ||
          "Google Sign-In failed. Please try again.";
        showError(fallbackMessage);
      }
    } finally {
      setIsGoogleSignInInProgress(false);
      dispatch(setLoading(false));
    }
  };

  const handleVerifyOtp = (token) => {
    if (!otp) {
      showError("Please Enter OTP");
      return;
    }
    let data = {
      verification_code: +otp,
      signId: userData?.signId,
      registeredBy: userData?.registeredBy,
      token: token,
    };

    dispatch(verifyOtp(data, setOtp));
  };
  const onGetOtp = (addr) => {
    if (!addr) {
      // showError(checkValue(languages?.error_email));
      return;
    }
    let data = {
      signId: addr,
      registeredBy: userData?.registeredBy,
    };
    dispatch(sendOtp(data, setDisbaleBtn, setTimer));
    setOtpText(checkValue(languages?.register_ten));
    Keyboard.dismiss();
  };

  const onLogin = () => {
    NavigationService.navigate(LOGIN_SCREEN);
  };

  useEffect(() => {
    dispatch(registerVerifyToken(setData));
  }, [verifyToken]);

  const onRegister = (token) => {
    let data;

    if (index === 0) {
      data = {
        country_code: `+${countryCode[0]}`,
        phone: +signUpId,
        password: password,
        referral_code: referCode,
        token: token,
      };
      dispatch(registerWithPhone(data, setData, setVerifyToken, handleClearCaptcha));
    } else {
      data = {
        email: signUpId,
        password: password,
        referral_code: referCode,
        token: token,
      };
      dispatch(register(data, setData, setVerifyToken, handleClearCaptcha));
    }

   
  };
  const onVerify = (token) => {
    console.log("Verified token:", token);
    if (!verifyToken && token) {
      setCaptchaToken(token);
      onSubmit(token);
    } else if (verifyToken && token) {
      setCaptchaToken(token);
      handleVerifyOtp(token);
    } else {
      showError("something went wrong please try again!");
    }
  };

  const send = () => {
    console.log("send!");
    recaptcha?.current?.open();
  };

  const onExpire = () => {
    console.log("Captcha expired");
  };

  console.log(userInfo, "userInfo");

  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      {/* <Toolbar /> */}
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        <View style={{ marginVertical: 20 }}>
          <TouchableOpacityView onPress={() => NavigationService.goBack()}>
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{ width: 15, height: 15 }}
            />
          </TouchableOpacityView>
        </View>
        {!verifyToken && (
          <AppText
            color={BLACK}
            weight={BOLD}
            type={TWENTY_SIX}
            style={{ marginHorizontal: 10 }}
          >
            Sign Up
          </AppText>
        )}

        {!verifyToken ? (
          <View
            style={theme !== "Dark" ? authStyles.card : authStyles.cardDark}
          >
            <RenderTabBarAuth index={index} setIndex={setIndex} />

            <View style={authStyles.mobileContainer}>
              {index === 0 && (
                <CountrySelector
                  onSelectCountry={setCountryCode}
                  onCountry={setCountry}
                  country={country}
                />
              )}
              <Input
                placeholder={
                  index === 0
                    ? checkValue(languages?.place_userName)
                    : checkValue(languages?.place_login_userName)
                }
                value={signUpId}
                onChangeText={(text) => setSignUpId(text)}
                keyboardType={index === 0 ? "numeric" : "email-address"}
                autoCapitalize="none"
                returnKeyType="next"
                // onSubmitEditing={() => otpInput?.current?.focus()}
                mainContainer={authStyles.mobileInput}
                maxLength={index === 0 ? 10 : 100}
              />
            </View>

            <Input
              placeholder={checkValue(languages?.place_signUpPassword)}
              value={password}
              onChangeText={(text) => setPassword(text)}
              autoCapitalize="none"
              secureTextEntry={isPasswordVisible}
              assignRef={(input) => {
                passwordInput.current = input;
              }}
              returnKeyType="next"
              isSecure
              onPressVisible={() => setIsPasswordVisible(!isPasswordVisible)}
            />

            <TouchableOpacityView
              style={{
                marginTop: 15,
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}
              onPress={() => setShowRefer(!showRefer)}
            >
              <AppText>Invitation Code (Optional)</AppText>
              <FastImage
                source={!showRefer ? downIcon : upIcon}
                resizeMode="contain"
                style={{ width: 10, height: 10 }}
                tintColor={colors.white}
              />
            </TouchableOpacityView>

            {showRefer && (
              <Input
                placeholder={"Enter your invitation code"}
                value={referCode}
                onChangeText={(text) => setReferCode(text)}
                autoCapitalize="none"
                returnKeyType="next"
              />
            )}

            {/* <TouchableOpacityView
              style={{
                flexDirection: "row",
                marginVertical: 20,
                borderWidth: 1,
                borderColor: colors.inputBorder,
                height: 60,
                width: "100%",
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 9,
              }}
              onPress={send}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
              >
                <Checkbox value={isRobot} onPress={() => setIsRobot(!isRobot)}/>
                <AppText type={THIRTEEN}>I'm not Robot</AppText>
              </View>
              <FastImage
                source={captchaIcon}
                resizeMode="contain"
                style={{ width: 45, height: 45 }}
              />
            </TouchableOpacityView> */}

            <Button
              children={"Create an Account"}
              disabled={!signUpId || !password}
              onPress={() => send()}
              containerStyle={{ marginTop: 20 }}
            />
          </View>
        ) : (
          <View style={{ justifyContent: "flex-start" }}>
            <View style={{ justifyContent: "flex-start" }}>
              <AppText
                color={BLACK}
                type={EIGHTEEN}
                weight={SEMI_BOLD}
                style={{ marginTop: 10 }}
              >
                Verify Account
              </AppText>
              <AppText
                color={DISCLAIMTEXT}
                type={TEN}
                weight={MEDIUM}
                style={{
                  // alignSelf: "center",
                  marginTop: 10,
                  // textAlign: "center",
                }}
              >
                Make your account 100% secure against unauthorized logins.
              </AppText>
              <AppText
                color={DISCLAIMTEXT}
                type={TEN}
                weight={MEDIUM}
                style={{
                  // alignSelf: "center",
                  marginTop: 10,
                  // textAlign: "center",
                }}
              >
                We just sent you a six digit code to:
              </AppText>

              <AppText type={FOURTEEN} color={BLACK} weight={NORMAL}>
                {userData?.signId || userInfo?.email_or_phone}
              </AppText>

              <OTPInputView
                style={{
                  width: "100%",
                  height: 100,
                  justifyContent: "flex-start",
                }}
                pinCount={6} // number of OTP digits
                autoFocusOnLoad
                codeInputFieldStyle={styles.underlineStyleBase}
                codeInputHighlightStyle={styles.underlineStyleHighLighted}
                onCodeChanged={setOtp} // update state while typing
                onCodeFilled={(otp) => {
                  // called when all digits entered
                  console.log("OTP Entered: ", otp);
                  if (otp?.toString()?.length) {
                    send();
                  }
                }}
              />
              <View>
                {!disableBtn ? (
                  // <Button
                  //   children={otpText}
                  //   containerStyle={{ width: 70, height: 30, borderRadius: 10 }}
                  //   titleStyle={{ fontSize: 10 }}
                  //   onPress={() => onGetOtp(userData?.signId)}
                  // />
                  <AppText color={YELLOW} onPress={() => onGetOtp(userData?.signId || userInfo?.email_or_phone)}>Send OTP</AppText>
                ) : (
                  <AppText color={BLACK}>Resend OTP in {timer}</AppText>
                )}
              </View>

              {/* <Input
                placeholder={checkValue(languages?.place_otp)}
                value={otp}
                onChangeText={(text) => setOtp(text)}
                keyboardType="numeric"
                autoCapitalize="none"
                returnKeyType="next"
                assignRef={(input) => {
                  otpInput.current = input;
                }}
                isOtp
                onSendOtp={() => onGetOtp(userData?.signId)}
                otpText={otpText}
              /> */}
              {/* <TouchableOpacityView
              style={{
                flexDirection: "row",
                marginVertical: 20,
                borderWidth: 1,
                borderColor: colors.inputBorder,
                height: 60,
                width: "100%",
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 9,
              }}
              onPress={send}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
              >
                <Checkbox value={isRobot} onPress={() => setIsRobot(!isRobot)}/>
                <AppText type={THIRTEEN}>I'm not Robot</AppText>
              </View>
              <FastImage
                source={captchaIcon}
                resizeMode="contain"
                style={{ width: 45, height: 45 }}
              />
            </TouchableOpacityView> */}
              <Button
                children={"Verify"}
                disabled={otp?.toString()?.length}
                onPress={() => send()}
                containerStyle={authStyles.marginTop}
              />

              {/* <AppText
                weight={SEMI_BOLD}
                color={YELLOW}
                style={[authStyles.termsText, { textAlign: "center" }]}
                onPress={() => setVerifyToken(false)}
              >
                {"Go back"}
              </AppText> */}
            </View>
          </View>
        )}
      </KeyBoardAware>
      {isKeyboardVisible ||
        (!verifyToken && (
          <View
            style={{
              alignSelf: "center",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  backgroundColor: colors.lightGrey,
                  width: 100,
                  height: StyleSheet.hairlineWidth,
                }}
              ></View>
              <AppText color={LIGHTGREY} type={TEN}>
                Or sign up with
              </AppText>
              <View
                style={{
                  backgroundColor: colors.lightGrey,
                  width: 100,
                  height: StyleSheet.hairlineWidth,
                }}
              ></View>
            </View>
            <TouchableOpacityView
              style={{
                borderWidth: 1,
                borderColor: colors.inputBorder,
                borderRadius: 40,
                padding: 3,
              }}
              onPress={signupWithGoogle}
            >
              <FastImage
                source={googleIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25 }}
              />
            </TouchableOpacityView>
            <AppText color={LIGHTGREY} type={TEN}>
              By signing up, I agree to SRS VENTURES User{" "}
              <AppText color={YELLOW} type={TEN} onPress={() => {
                // NavigationService.navigate(CMS_SCREEN, {
                //   id: 'https://gatbits.com/TermsofUse',
                // });
              }}>
                Terms and Conditions
              </AppText>
            </AppText>
          </View>
        ))}

      <Recaptcha
        ref={recaptcha}
        siteKey={CAPTCHA_KEY}
        baseUrl={SITE_URL}
        size="normal"
        theme="dark"
        onVerify={onVerify}
        onExpire={() => console.log("Captcha expired")}
      />
      <SpinnerSecond loading={isLoading} />
    </AppSafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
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
