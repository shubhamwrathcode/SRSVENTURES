import React, { useEffect, useRef, useState } from "react";
import NavigationService from "../../navigation/NavigationService";
import FastImage from "react-native-fast-image";
import {
  CMS_SCREEN,
  FORGOT_PASSWORD_SCREEN,
  REGISTER_SCREEN,
  WELCOME_SCREEN,
} from "../../navigation/routes";
import {
  AppSafeAreaView,
  AppText,
  MEDIUM,
  Button,
  FOURTEEN,
  Input,
  SEMI_BOLD,
  TWENTY,
  TWENTY_SIX,
  Toolbar,
  WHITE,
  YELLOW,
  BLACK,
  BOLD,
  LIGHTGREY,
  TEN,
} from "../../common";
import {
  welcomeBg,
  welcomeBg2,
  Logo,
  back_ic,
  googleIcon,
} from "../../helper/ImageAssets";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { authStyles } from "./authStyles";
import { CAPTCHA_KEY, SITE_URL } from "../../helper/Constants";
import KeyBoardAware from "../../common/KeyboardAware";
import { showError } from "../../helper/logger";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { googleLogin, login } from "../../actions/authActions";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import {
  checkValue,
  validateEmail,
  validatePassword,
} from "../../helper/utility";
import Recaptcha from "react-native-recaptcha-that-works";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { CountrySelector } from "../../common/CountrySelector";
import { colors } from "../../theme/colors";
import { isValidPhoneNumber } from "libphonenumber-js";
import { setLoading } from "../../slices/authSlice";

const RenderTabBarAuth = (props: any) => {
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
              props?.setIndex(i), props?.setShowPassField(false);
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

const Login = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const passwordInput = useRef(null);
  const [signUpId, setSignUpId] = useState("");
  const [password, setPassword] = useState<string>("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [showPassField, setShowPassField] = useState(false);
  const [countryCode, setCountryCode] = useState(["91"]);
  const [country, setCountry] = useState("IN");
  const [captchaToken, setCaptchaToken] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [isGoogleSignInInProgress, setIsGoogleSignInInProgress] =
    useState(false);

  const recaptcha = useRef();

  useEffect(() => {
    setSignUpId("");
    setPassword("");
  }, [index]);

  // Configure native Google Sign-In once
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

  const signInWithGoogle = async () => {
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
      };

      dispatch(googleLogin(data));
      // await api.post('/login', userData);
    } catch (error: any) {
      console.error("Google Sign In Error:", error?.code, error?.message, error);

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
        (error as { code?: string })?.code ===
        statusCodes.PLAY_SERVICES_NOT_AVAILABLE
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

  const onSubmit = () => {
    if (!password) {
      showError(checkValue("Please Enter Password"));
      return;
    }
    if (!validatePassword(password)) {
      showError(checkValue(languages?.error_passwordRegex));
      return;
    }
    Keyboard.dismiss();
    // console.log('Verify');
    // send();
    onLogin();
  };
  const onRegister = () => {
    NavigationService.navigate(REGISTER_SCREEN);
  };
  const onForgot = async () => {
    NavigationService.navigate(FORGOT_PASSWORD_SCREEN);
  };

  const send = () => {
    recaptcha?.current?.open();
  };

  const onVerify = (token) => {
    console.log("Verified token:", token);
    if (token) {
      setCaptchaToken(token);
      onSubmit(token);
    } else {
      showError("something went wrong please try again!");
    }
  };

  const onLogin = (token: any) => {
    let data = {
      email_or_phone: signUpId,
      password: password,
      token: token,
    };

    dispatch(login(data));
  };

  const changeInput = (val: any) => {
    if (index === 0) {
      let phone = Number(val);
      setSignUpId(val);
      let valid = isValidPhoneNumber(`+${countryCode}${phone}`);
      setIsValid(valid);
      console.log(valid, val, "input");
    } else if (index === 1) {
      setSignUpId(val);
      setIsValid(validateEmail(val));
    }

    // console.log(isValid, val, "input");
  };

  const onExpire = () => {};

  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        <View style={{ marginVertical: 20 }}>
          <TouchableOpacityView
            onPress={() => NavigationService.navigate(WELCOME_SCREEN)}
          >
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{ width: 15, height: 15 }}
            />
          </TouchableOpacityView>
        </View>
        <AppText
          color={BLACK}
          weight={BOLD}
          type={TWENTY_SIX}
          style={{ marginHorizontal: 10 }}
        >
          Login
        </AppText>
        <View style={{ marginTop: 20 }}>
          <RenderTabBarAuth
            index={index}
            setIndex={setIndex}
            setShowPassField={setShowPassField}
          />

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
              onChangeText={(text) => changeInput(text)}
              keyboardType={index === 0 ? "numeric" : "email-address"}
              autoCapitalize="none"
              returnKeyType="next"
              onfocus={() => setShowPassField(false)}
              onSubmitEditing={() => passwordInput?.current?.focus()}
              onEndEditing={() => passwordInput?.current?.focus()}
              onFocus={() => setShowPassField(true)}
              mainContainer={authStyles.mobileInput}
              maxLength={100}
            />
          </View>
          {!showPassField && (
            <Button
              children={"Next"}
              disabled={!isValid}
              onPress={() => setShowPassField(true)}
              containerStyle={{ marginTop: 30 }}
            />
          )}

          {showPassField && (
            <>
              <Input
                placeholder={checkValue(languages?.place_signUpPassword)}
                value={password}
                onChangeText={(text) => setPassword(text)}
                autoCapitalize="none"
                secureTextEntry={isPasswordVisible}
                assignRef={(input: any) => {
                  passwordInput.current = input;
                }}
                returnKeyType="next"
                isSecure
                // onSubmitEditing={() => confirmPasswordInput?.current?.focus()}
                onPressVisible={() => setIsPasswordVisible(!isPasswordVisible)}
              />
              <AppText
                style={{ alignSelf: "flex-end", marginTop: 5 }}
                onPress={() =>
                  NavigationService.navigate(FORGOT_PASSWORD_SCREEN)
                }
              >
                Forgot Password?
              </AppText>

              <Button
                children={"Login"}
                disabled={!password}
                onPress={() => send()}
                containerStyle={{ marginTop: 30 }}
              />
            </>
          )}
        </View>
      </KeyBoardAware>
      {!isKeyboardVisible && (
        <View
          style={{
            alignSelf: "center",
            alignItems: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View
              style={{
                backgroundColor: colors.lightGrey,
                width: 100,
                height: StyleSheet.hairlineWidth,
              }}
            ></View>
            <AppText color={LIGHTGREY} type={TEN}>
              Or login with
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
            onPress={signInWithGoogle}
          >
            <FastImage
              source={googleIcon}
              resizeMode="contain"
              style={{ width: 25, height: 25 }}
            />
          </TouchableOpacityView>
          <AppText color={LIGHTGREY} type={TEN}>
            By signing in, I agree to SRS VENTURES User{" "}
            <AppText
              color={YELLOW}
              type={TEN}
              onPress={() => {
                // NavigationService.navigate(CMS_SCREEN, {
                //   id: "https://gatbits.com/TermsofUse",
                // });
              }}
            >
              Terms and Conditions
            </AppText>
          </AppText>
        </View>
      )}
      <Recaptcha
        ref={recaptcha}
        siteKey={CAPTCHA_KEY}
        baseUrl={SITE_URL}
        size="normal"
        theme="dark"
        onVerify={onVerify}
        onExpire={() => console.log("Captcha expired")}
      />
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default Login;
