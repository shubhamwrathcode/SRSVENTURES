import { ScrollView, View } from "react-native";
import {
  AppText,
  BLACK,
  DISCLAIMTEXT,
  FOURTEEN,
  SEMI_BOLD,
  TEN,
} from "./AppText";
import { Input } from "./Input";
import { Button } from "./Button";
import { colors } from "../theme/colors";
import KeyBoardAware from "./KeyboardAware";
import { useDispatch } from "react-redux";
import { checkValue } from "../helper/utility";
import { useAppSelector } from "../store/hooks";
import { forgotOtp, sendOtp } from "../actions/authActions";
import { useState } from "react";
import { editEmail, editPhone } from "../actions/accountActions";
import { authStyles } from "../screens/auth/authStyles";
import { CountrySelector } from "./CountrySelector";

const ChangePhone = ({
  theme,
  userData,
  phone,
  setPhone,
  otp,
  setOtp,
  onClosePhone,
  country,
  setCountry,
  setCountryCode,
  countryCode,
}) => {
  const dispatch = useDispatch();
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const [otpText, setOtpText] = useState(checkValue(languages?.register_nine));

  const onGetOtp = (addr) => {
    if (!addr) {
      showError("Please Enter New Mobile Number");
      return;
    }
    let data = {
      email_or_phone: `+${countryCode[0]} ${addr}` ,
      resend: true,
      type: "registration",
    };
    dispatch(forgotOtp(data));
    setOtpText(checkValue(languages?.register_ten));
  };

  const handleChangeEmail = () => {
    let data = {
      mobileNumber: `+${countryCode[0]} ${phone}`,
      motp: otp,
    };
    dispatch(editPhone(data, onClosePhone));
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <AppText
        style={{ alignSelf: "center" }}
        type={FOURTEEN}
        weight={SEMI_BOLD}
      >
        Change Phone
      </AppText>
      {userData?.mobileNumber ? (
        <Input
          title="Registered Mobile Number"
          placeholder={userData?.mobileNumber}
          keyboardType="numeric"
          containerStyle={{
            marginVertical: 10,
            borderWidth: 1,
            borderColor: colors.buttonBgDisabled,
          }}
          editable={false}
          theme={theme}
        />
      ) : (
        ""
      )}
      {userData?.registeredBy !== "phone" && (
        <>
        <AppText weight={SEMI_BOLD} style={{marginTop: 15}}>New Mobile Number</AppText>
          <View style={authStyles.mobileContainer}>
            <CountrySelector
              onSelectCountry={setCountryCode}
              onCountry={setCountry}
              country={country}
              style={{marginTop: 15}}
            />
            <Input
              // title="New Mobile Number"
              placeholder={"Enter Mobile Number"}
              keyboardType="numeric"
              containerStyle={{
                marginVertical: 10,
                borderWidth: 1,
                borderColor: colors.buttonBgDisabled,
              }}
              mainContainer={authStyles.mobileInput}
              value={phone}
              onChangeText={(val) => setPhone(val)}
              //   editable={false}
              theme={theme}
              otpText={otpText}
              isOtp
              onSendOtp={() => onGetOtp(phone)}
            />
          </View>

          <Input
            title="OTP"
            placeholder={"Enter OTP"}
            keyboardType="numeric"
            containerStyle={{
              marginVertical: 10,
              borderWidth: 1,
              borderColor: colors.buttonBgDisabled,
            }}
            value={otp}
            onChangeText={(val) => setOtp(val)}
            //   editable={false}
            theme={theme}
          />
        </>
      )}
      {userData?.registeredBy === "phone" ? (
        <AppText color={DISCLAIMTEXT} type={TEN}>
          *Signup method cannot be changed. Contact support for any modification
          in email.
        </AppText>
      ) : (
        ""
      )}
      <Button
        children="Submit"
        containerStyle={{ marginVertical: 15 }}
        onPress={handleChangeEmail}
        disabled={
          userData?.registeredBy === "phone"
        }
      />
    </View>
  );
};

export default ChangePhone;
