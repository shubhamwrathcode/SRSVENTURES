import AsyncStorage from '@react-native-async-storage/async-storage';
import {appOperation} from '../appOperation';
import {logger, showError} from '../helper/logger';
import {
  ForgotPasswordProps,
  LoginProps,
  RegistrationProps,
  SendOtpRegistrationProps,
} from '../helper/types';
import {setAppVersion, setLoading, setUserData} from '../slices/authSlice';
import {AppDispatch} from '../store/store';
import {USER_TOKEN_KEY} from '../helper/Constants';
import NavigationService from '../navigation/NavigationService';
import {
  ENTER_OTP_SCREEN,
  LOGIN_SCREEN,
  NAVIGATION_AUTH_STACK,
  NAVIGATION_BOTTOM_TAB_STACK,
  OTP_VERIFY_SCREEN,
  REGISTER_SCREEN,
} from '../navigation/routes';
import {getUserProfile, registerVerifyToken, verifyToken} from './accountActions';

export const sendOtp =
  (data: SendOtpRegistrationProps, setDisbaleBtn = (p0: boolean) => {}, setTimer = (p0: number) => {}) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.send_otp(data);
      if (response.success) {
        showError(response.message);
        setDisbaleBtn(true);
        setTimer(60);
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const forgotOtp =
  (data: any, isNavigate = false) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.forgot_otp(data);
      if (response.success) {
        showError(response.message);
        // isNavigate
        //   ? NavigationService.navigate(OTP_VERIFY_SCREEN, {data})
        //   : null;
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getAppVersion =
  () =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.app_version();
      console.log(response, "getAppVersion");
      if (response.success) {
        // showError(response.message);
        dispatch(setAppVersion(response.data));
      } 
    } catch (e: any) {
      logger(e);
      showError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const register =
  (data: RegistrationProps, setData = () => {}, setVerifyToken = (data: any) => {}, handleClearCaptcha = () => {}) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.register_email(data);
      console.log(response, "register");
      if (!response.success) {
        showError(response.message);
        handleClearCaptcha();
      } else {
        showError(response.message);
        appOperation.setCustomerToken(response?.token); 
        setVerifyToken(true);
        handleClearCaptcha();
        
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
      handleClearCaptcha();
    } finally {
      dispatch(setLoading(false));
      handleClearCaptcha();
    }
  };

  export const registerWithPhone =
  (data: RegistrationProps, setData = () => {}, setVerifyToken = (data: any) => {}, handleClearCaptcha = () => {}) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.register_phone(data);
      console.log(response, "register");
      if (!response.success) {
        showError(response.message);
        handleClearCaptcha();
      } else {
        showError(response.message);
        appOperation.setCustomerToken(response?.token); 
        setVerifyToken(true);
        handleClearCaptcha(); 
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
      handleClearCaptcha();
    } finally {
      dispatch(setLoading(false));
      handleClearCaptcha();
    }
  };

  export const googleRegister =
  (data: RegistrationProps) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.register_google(data);
      console.log(response, "register");
      if (!response.success) {
        showError(response.message);
      } else {
        showError(response.message);
        appOperation.setCustomerToken(response?.token); 
        NavigationService.navigate(LOGIN_SCREEN)
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const login = (data: LoginProps) => async (dispatch: AppDispatch) => {
  console.log('login', data);
  try {
    dispatch(setLoading(true));;
    const response: any = await appOperation.guest.login(data);
    console.log(response, "login");
    if (!response.success) {
      if (response?.code == 403) {
        appOperation.setCustomerToken(response?.data); 
        NavigationService.navigate(REGISTER_SCREEN,{myToken: true, userData: data});
        return;
      }
      showError(response.message);
    } else {
      if (response && response?.data && response?.data['2fa'] === 0) {
        appOperation.setCustomerToken(response?.data?.token);
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        await dispatch(getUserProfile());
        NavigationService.reset(NAVIGATION_BOTTOM_TAB_STACK);
      } else {
        dispatch(setUserData(response?.data));
        NavigationService.navigate(ENTER_OTP_SCREEN, {
          title: 'Two Factor Verification',
          isLogin: true,
          authType: response?.data['2fa'],
          data: response?.data['2fa'] === 2 ? data : response?.data
        });
      }
    }
  } catch (e: any) {
    logger(e);
    showError(e?.message);
    if (e?.code == 403) {
      appOperation.setCustomerToken(e?.data); 
      NavigationService.navigate(REGISTER_SCREEN,{myToken: true});
      return;
    }
  } finally {
    dispatch(setLoading(false));
  }
};

export const googleLogin = (data: any) => async (dispatch: AppDispatch) => {
  console.log('login', data);
  try {
    dispatch(setLoading(true));;
    const response: any = await appOperation.guest.google_login(data);
    console.log(response, "login");
    if (!response.success) {
     
      showError(response.message);
    } else {
     
        appOperation.setCustomerToken(response?.data?.token);
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        await dispatch(getUserProfile());
        NavigationService.reset(NAVIGATION_BOTTOM_TAB_STACK);

    }
  } catch (e: any) {
    logger(e);
    showError(e?.message);
    if (e?.code == 403) {
      appOperation.setCustomerToken(e?.data); 
      NavigationService.navigate(REGISTER_SCREEN,{myToken: true});
      return;
    }
  } finally {
    dispatch(setLoading(false));
  }
};

export const forgotPassword =
  (data: ForgotPasswordProps) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const response: any = await appOperation.guest.forgot(data);
      if (!response.success) {
        showError(response.message);
      } else {
        showError(response.message);
        NavigationService.reset(LOGIN_SCREEN);
      }
    } catch (e: any) {
      logger(e);
      showError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const verifyOtp = (data: any, setOtp = (p0: string) => {}) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const response: any = await appOperation.guest.verify_otp(data);

    if (!response.success) {
      showError(response.message);
      setOtp('');
    } else {
      showError(response.message);
      NavigationService.navigate(LOGIN_SCREEN);
      setOtp('');
    }
  } catch (e: any) {
    logger(e);
    showError(e?.message);
  } finally {
    dispatch(setLoading(false));
    setOtp('');
  }
};


export const verifyUser = (data: LoginProps) => async (dispatch: AppDispatch) => {
  console.log('login', data);
  try {
    dispatch(setLoading(true));;
    const response: any = await appOperation.guest.verify_fac_otp(data);
    console.log(response, "login");
    if (response.success) {
        appOperation.setCustomerToken(response?.data?.token);
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        await dispatch(getUserProfile());
        NavigationService.reset(NAVIGATION_BOTTOM_TAB_STACK);

  } }catch (e: any) {
    logger(e);
    showError(e?.message);
    if (e?.code == 403) {
      appOperation.setCustomerToken(e?.token); 
      NavigationService.navigate(REGISTER_SCREEN,{myToken: true});
      return;
    }
  } finally {
    dispatch(setLoading(false));
  }
};

export const logoutAction = () => async () => {
  appOperation.setCustomerToken('');
  await AsyncStorage.removeItem(USER_TOKEN_KEY);
  NavigationService.reset(NAVIGATION_AUTH_STACK);
};
