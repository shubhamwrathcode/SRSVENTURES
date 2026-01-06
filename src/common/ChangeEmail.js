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
import { editEmail } from "../actions/accountActions";

const ChangeEmail = ({ theme, userData, email, setEmail, otp, setOtp, onCloseEmail }) => {
  const dispatch = useDispatch();
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const [otpText, setOtpText] = useState(checkValue(languages?.register_nine));

  const onGetOtp = (addr) => {
    if (!addr) {
      showError("Please Enter New Email");
      return;
    }
    let data = {
      email_or_phone: addr,
      resend: true,
      type: "registration",
    };
    dispatch(forgotOtp(data));
    setOtpText(checkValue(languages?.register_ten));
  };

  const handleChangeEmail = () => {
    let data = {
      emailId: email,
      eotp: otp,
    };
    dispatch(editEmail(data, onCloseEmail));
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <AppText
        style={{ alignSelf: "center" }}
        type={FOURTEEN}
        weight={SEMI_BOLD}
      >
        Change Email
      </AppText>
      {userData?.emailId ? (
        <Input
          title="Registered Email"
          placeholder={userData?.emailId}
          keyboardType="email-address"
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
      {userData?.registeredBy === "phone" && (
        <>
          <Input
            title="New Email"
            placeholder={"Enter New Email"}
            keyboardType="email-address"
            containerStyle={{
              marginVertical: 10,
              borderWidth: 1,
              borderColor: colors.buttonBgDisabled,
            }}
            value={email}
            onChangeText={(val) => setEmail(val)}
            //   editable={false}
            theme={theme}
            otpText={otpText}
            isOtp
            onSendOtp={() => onGetOtp(email)}
          />
          <Input
            title="OTP"
            placeholder={"Enter OTP"}
            keyboardType="email-address"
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
      {userData?.registeredBy === "email" ||
      userData?.registeredBy === "google" ? (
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
          userData?.registeredBy === "email" ||
          userData?.registeredBy === "google"
        }
      />
    </View>
  );
};

export default ChangeEmail;
