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
import {
  editEmail,
  editName,
  editNominee,
  editPhone,
} from "../actions/accountActions";
import { authStyles } from "../screens/auth/authStyles";
import { CountrySelector } from "./CountrySelector";
import CustomDropdown from "./CustomDropdown";

const NameDetails = ({
  theme,
  userData,
  onCloseNominee,
  firstName,
  setFirstName,
  lastName,
  setLastName,
}) => {
  const dispatch = useDispatch();

  const handleChangeNominee = () => {
    let data = {
      firstName: firstName,
      lastName: lastName,
    };
    dispatch(editName(data, onCloseNominee));
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <AppText
        style={{ alignSelf: "center" }}
        type={FOURTEEN}
        weight={SEMI_BOLD}
      >
        Edit Name
      </AppText>

      <Input
        title="First Name"
        placeholder={"Enter First Name"}
        containerStyle={{
          marginVertical: 10,
          borderWidth: 1,
          borderColor: colors.buttonBgDisabled,
        }}
        value={firstName}
        onChangeText={(val) => setFirstName(val)}
        theme={theme}
      />
      <Input
        title="Last Name"
        placeholder={"Enter Last Name"}
        containerStyle={{
          marginVertical: 10,
          borderWidth: 1,
          borderColor: colors.buttonBgDisabled,
        }}
        value={lastName}
        onChangeText={(val) => setLastName(val)}
        theme={theme}
      />

      {/* <CustomDropdown
        selected={nomineeRel}
        data={["Father", "Mother", "Spouse", "Son", 'Daughter', 'Brother', 'Sister', 'Friend', 'Other']}
        theme={theme}
        onSelect={(value) => setNomineeRel(value)}
      /> */}

      {/* <Input
        title="OTP"
        placeholder={"Enter OTP"}
        containerStyle={{
          marginVertical: 10,
          borderWidth: 1,
          borderColor: colors.buttonBgDisabled,
        }}
        value={nomineeRel}
        onChangeText={(val) => setNomineeRel(val)}
        //   editable={false}
        theme={theme}
      /> */}

      <Button
        children="Submit"
        containerStyle={{ marginVertical: 15 }}
        onPress={handleChangeNominee}
      />
    </View>
  );
};

export default NameDetails;
