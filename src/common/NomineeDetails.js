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
import { editEmail, editNominee, editPhone } from "../actions/accountActions";
import { authStyles } from "../screens/auth/authStyles";
import { CountrySelector } from "./CountrySelector";
import CustomDropdown from "./CustomDropdown";

const NomineeDetails = ({
  theme,
  userData,
  onCloseNominee,
  nomineeName,
  setNomineeName,
  nomineeRel,
  setNomineeRel,
}) => {
  const dispatch = useDispatch();

  const handleChangeNominee = () => {
    let data = {
      nomineeName: nomineeName,
      nomineeRelation: nomineeRel,
    };
    dispatch(editNominee(data, onCloseNominee));
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <AppText
        style={{ alignSelf: "center" }}
        type={FOURTEEN}
        weight={SEMI_BOLD}
      >
        Edit Nominee Details
      </AppText>

      <Input
        title="Nominee Name"
        placeholder={"Enter Nominee Name"}
        containerStyle={{
            marginVertical: 10,
          borderWidth: 1,
          borderColor: colors.buttonBgDisabled,
        }}
        value={nomineeName}
        onChangeText={(val) => setNomineeName(val)}
        theme={theme}
      />

      <CustomDropdown
        selected={nomineeRel}
        data={["Father", "Mother", "Spouse", "Son", 'Daughter', 'Brother', 'Sister', 'Friend', 'Other']}
        theme={theme}
        onSelect={(value) => setNomineeRel(value)}
      />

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

export default NomineeDetails;
