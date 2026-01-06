import React, { useEffect, useRef, useState } from "react";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  DISCLAIMTEXT,
  FOURTEEN,
  Input,
  RadioButton,
  SECOND,
  SEMI_BOLD,
  SIXTEEN,
  Toolbar,
  WHITE,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { Keyboard, StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import {
  borderWidth,
  inputHeight,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
  universalPaddingTop,
} from "../../theme/dimens";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { errorText, placeHolderText, titleText } from "../../helper/Constants";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import moment from "moment";
import FastImage from "react-native-fast-image";
import { appBg, back_ic, calendarIcon, HomeBg } from "../../helper/ImageAssets";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import { showError } from "../../helper/logger";
import { setKycData } from "../../slices/accountSlice";
import NavigationService from "../../navigation/NavigationService";
import { KYC_STEP_THREE_SCREEN } from "../../navigation/routes";
import { checkValue } from "../../helper/utility";
import { forgotOtp, sendOtp } from "../../actions/authActions";
import { TouchableOpacity } from "react-native-gesture-handler";
import { authStyles } from "../auth/authStyles";

const KycStepTwo = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);

  const {
    mobileNumber,
    firstName: _firstName,
    lastName: _lastName,
    emailId,
    country_code,
  } = userData ?? "";
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const kycData = useAppSelector((state) => state.account.kycData);
  const [firstName, setFirstName] = useState(_firstName);
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState(_lastName);
  const [gender, setGender] = useState("Male");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  // const [mobileOtp, setMobileOtp] = useState('');
  const [isDatePickerVisible, serIsDatePickerVisible] = useState(false);
  const middleNameInput = useRef(null);
  const lastNameInput = useRef(null);
  const addressInput = useRef(null);
  const stateInput = useRef(null);
  const cityInput = useRef(null);
  const pinInput = useRef(null);
  // const [email, setEmail] = useState('');
  const [otpText, setOtpText] = useState(checkValue(languages?.register_nine));

  useEffect(() => {
    setFirstName(kycData?.first_name);
    setLastName(kycData?.last_name);;
    setMiddleName(kycData?.middle_name);
    setGender(kycData?.gender);
    setDob(kycData?.dob);
    setAddress(kycData?.address);
    setState(kycData?.state);
    setCity(kycData?.city);
    setPin(kycData?.zip_code);
  }, []);

  const hideDatePicker = () => {
    serIsDatePickerVisible(false);
  };
  const showDatePicker = () => {
    serIsDatePickerVisible(true);
  };
  const handleConfirm = (date) => {
    setDob(moment(date).format("DD-MM-YYYY"));
    hideDatePicker();
  };
  const onNext = () => {
    if (!firstName) {
      showError(checkValue(languages?.error_firstName));
      return;
    }
    // if (!middleName) {
    //   showError(checkValue('Please Enter Valid Middle Name'));
    //   return;
    // }
    if (!lastName) {
      showError(checkValue(languages?.error_lastName));
      return;
    }
    if (!dob) {
      showError(checkValue(languages?.error_dob));
      return;
    }
    if (!address) {
      showError(checkValue(languages?.error_address));
      return;
    }
    if (!state) {
      showError(checkValue(languages?.error_state));
      return;
    }
    if (!city) {
      showError(checkValue(languages?.error_city));
      return;
    }
    if (!pin) {
      showError(checkValue(languages?.error_pin));
      return;
    }
    if (!emailOtp) {
      showError('Please Provide Valid OTP');
      return;
    }
    dispatch(setKycData({ key: "first_name", value: firstName }));
    dispatch(setKycData({ key: "middle_name", value: middleName }));
    dispatch(setKycData({ key: "last_name", value: lastName }));
    dispatch(setKycData({ key: "gender", value: gender }));
    dispatch(setKycData({ key: "dob", value: dob }));
    dispatch(setKycData({ key: "address", value: address }));
    dispatch(setKycData({ key: "state", value: state }));
    dispatch(setKycData({ key: "city", value: city }));
    dispatch(setKycData({ key: "zip_code", value: pin }));
    dispatch(setKycData({ key: "emailId", value: emailId }));
    dispatch(setKycData({ key: "eotp", value: parseInt(emailOtp) }));
    dispatch(
      setKycData({
        key: "mobileNumber",
        value: `${country_code} ${mobileNumber}`,
      })
    );
    // dispatch(setKycData({key: 'mobileOtp', value: mobileOtp}));
    NavigationService.navigate(KYC_STEP_THREE_SCREEN);
  };

  
  const onGetOtpEmail = () => {
    let data = {
      email_or_phone:
        userData?.registeredBy !== "phone"
          ? emailId
          : `${userData?.country_code} ${userData?.mobileNumber}`,
      resend: true,
      type: "kyc",
    };
    dispatch(forgotOtp(data));
    setOtpText(checkValue(languages?.register_ten));
    Keyboard.dismiss();
  };
  // const onGetOtpPhone = () => {
  //   let data = {
  //     email_or_phone: phoneNumber,
  //     resend: true,
  //     type: 'registration',
  //   };
  //   dispatch(sendOtp(data));
  //   setOtpText(checkValue(languages?.register_ten));
  //   Keyboard.dismiss();
  // };

  console.log("userData", userData);

  return (
    <AppSafeAreaView
      source={theme !== "Dark" && appBg}
      style={{ backgroundColor: theme === "Dark" && "#0A0A0A" }}
    >
      <KeyBoardAware>
        {/* <AppText type={SIXTEEN} weight={SEMI_BOLD} style={styles.title}>
          {checkValue(languages?.kyc_four)}
        </AppText>
        <View style={styles.divider} /> */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "60%",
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
            KYC Verification
          </AppText>
        </View>
        <View
          style={[
            theme !== "Dark" ? authStyles.card : styles.cardDark,
            { margin: 20 },
          ]}
        >
          <Input
            title={checkValue(languages?.title_firstName)}
            placeholder={checkValue(languages?.place_firstName)}
            value={firstName}
            onChangeText={(text) => setFirstName(text)}
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => middleNameInput?.current?.focus()}
          />
          <Input
            title={checkValue(languages?.title_middleName)}
            placeholder={checkValue(languages?.place_middleName)}
            value={middleName}
            onChangeText={(text) => setMiddleName(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              middleNameInput.current = input;
            }}
            returnKeyType="next"
            onSubmitEditing={() => lastNameInput?.current?.focus()}
          />
          <Input
            title={checkValue(languages?.title_lastName)}
            placeholder={checkValue(languages?.place_lastName)}
            value={lastName}
            onChangeText={(text) => setLastName(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              lastNameInput.current = input;
            }}
            returnKeyType="next"
            onSubmitEditing={() => addressInput?.current?.focus()}
          />
          <View>
            <AppText style={styles.gender}>{titleText.gender}</AppText>
            <View style={styles.genderContainer}>
              <View style={styles.genderContainerSecond}>
                <AppText type={FOURTEEN}>Male</AppText>
                <RadioButton
                  value={gender === "Male"}
                  onChange={() => setGender("Male")}
                />
              </View>
              <View style={styles.genderContainerThird}>
                <AppText type={FOURTEEN}>Female</AppText>
                <RadioButton
                  value={gender === "Female"}
                  onChange={() => setGender("Female")}
                />
              </View>
            </View>
          </View>

          {userData?.registeredBy === "phone" ? (
            <Input
              title={checkValue(languages?.title_phone)}
              placeholder={"Enter Your Phone"}
              value={mobileNumber || phoneNumber}
              autoCapitalize="none"
              onChangeText={(e) => {
                setPhoneNumber(e);
              }}
              maxLength={10}
              keyboardType="numeric"
              editable={mobileNumber ? false : true}
              isOtp={userData?.registeredBy === "phone" ? true : false}
              otpText={otpText}
              onSendOtp={onGetOtpEmail}
              returnKeyType="next"
            />
          ) : (
            <Input
              title={"Email*"}
              value={emailId || email}
              onChangeText={(e) => {
                setEmail(e);
              }}
              placeholder={"Enter Email"}
              autoCapitalize="none"
              editable={emailId ? false : true}
              returnKeyType="next"
              isOtp={userData?.registeredBy !== "phone" ? true : false}
              otpText={otpText}
              onSendOtp={onGetOtpEmail}
            />
          )}

          {/* {!mobileNumber && (
            <Input
              title={'OTP'}
              value={mobileOtp}
              onChangeText={e => {
                setMobileOtp(e);
              }}
              placeholder={'Enter OTP'}
              autoCapitalize="none"
              returnKeyType="next"
            />
          )} */}

          {/* {!emailId && ( */}
          <Input
            title={"OTP*"}
            value={emailOtp}
            onChangeText={(e) => {
              setEmailOtp(e);
            }}
            placeholder={"Enter OTP"}
            autoCapitalize="none"
            returnKeyType="next"
          />
          {/* )} */}
          <View>
            <AppText style={styles.gender}>
              {checkValue(languages?.title_dob)}
            </AppText>
            <TouchableOpacityView
              onPress={() => showDatePicker()}
              style={styles.dateContainer}
            >
              <AppText type={FOURTEEN} color={dob ? BLACK : DISCLAIMTEXT}>
                {dob ? dob : checkValue(languages?.place_dob)}
              </AppText>
              <FastImage
                source={calendarIcon}
                resizeMode="contain"
                style={styles.calendarIcon}
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacityView>
          </View>
          <Input
            title={checkValue(languages?.title_address)}
            placeholder={checkValue(languages?.place_common)}
            value={address}
            onChangeText={(text) => setAddress(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              addressInput.current = input;
            }}
            returnKeyType="next"
            onSubmitEditing={() => stateInput?.current?.focus()}
          />
          <Input
            title={checkValue(languages?.title_state)}
            placeholder={checkValue(languages?.place_common)}
            value={state}
            onChangeText={(text) => setState(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              stateInput.current = input;
            }}
            returnKeyType="next"
            onSubmitEditing={() => cityInput?.current?.focus()}
          />
          <Input
            title={checkValue(languages?.title_city)}
            placeholder={checkValue(languages?.place_common)}
            value={city}
            onChangeText={(text) => setCity(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              cityInput.current = input;
            }}
            returnKeyType="next"
            onSubmitEditing={() => pinInput?.current?.focus()}
          />
          <Input
            title={checkValue(languages?.title_pin)}
            placeholder={checkValue(languages?.place_common)}
            value={pin}
            onChangeText={(text) => setPin(text)}
            autoCapitalize="none"
            assignRef={(input) => {
              pinInput.current = input;
            }}
            returnKeyType="done"
            onSubmitEditing={() => onNext()}
            keyboardType="numeric"
          />
          <Button
            children={checkValue(languages?.kyc_three)}
            onPress={() => onNext()}
            containerStyle={styles.button}
          />
        </View>
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
          maximumDate={moment().subtract(21, "years").toDate()}
        />
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default KycStepTwo;
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: universalPaddingHorizontal,
    borderWidth: borderWidth,
    borderColor: "#D4D4D4",
    borderRadius: 10,
    marginTop: 10,
  },
  title: {
    marginTop: universalPaddingTop,
  },
  divider: {
    height: borderWidth,
    backgroundColor: colors.inputBorder,
    marginVertical: 15,
  },
  gender: {
    marginTop: 15,
  },
  genderContainer: {
    flexDirection: "row",
    marginTop: 10,
  },
  genderContainerSecond: {
    flexDirection: "row",
    alignItems: "center",
    width: 60,
    justifyContent: "space-between",
  },
  genderContainerThird: {
    flexDirection: "row",
    marginStart: 40,
    alignItems: "center",
    width: 80,
    justifyContent: "space-between",
  },
  dateContainer: {
    marginTop: 5,
    height: inputHeight,
    borderWidth: borderWidth,
    borderColor: colors.inputBorder,
    borderRadius: 10,
    paddingHorizontal: universalPaddingHorizontal,
    // backgroundColor: colors.inputBackground,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  calendarIcon: {
    height: 25,
    width: 25,
  },
  button: {
    marginVertical: universalPaddingHorizontalHigh,
  },
  cardDark: {
    padding: 12,
    marginTop: 20,
    borderRadius: 15,
    backgroundColor: "#18191D",
    borderWidth: 1,
    borderColor: "#595959",
  },
});
