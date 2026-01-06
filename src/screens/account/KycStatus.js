import React, { useEffect } from "react";
import {
  AppSafeAreaView,
  AppText,
  BOLD,
  Button,
  RED,
  SEMI_BOLD,
  SIXTEEN,
  Toolbar,
} from "../../common";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import FastImage from "react-native-fast-image";
import {
  appBg,
  loginDarkBg,
  back_ic,
  HomeBg,
  kyc_completed,
  kyc_due,
  kyc_pending,
  kyc_rejected,
} from "../../helper/ImageAssets";
import KeyBoardAware from "../../common/KeyboardAware";
import {
  borderWidth,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
} from "../../theme/dimens";
import { colors } from "../../theme/colors";
import { commonStyles } from "../../theme/commonStyles";
import NavigationService from "../../navigation/NavigationService";
import {
  KYC_STEP_ONE_SCREEN,
  SEARCH_SCREEN,
  TRADE_SCREEN,
  NAVIGATION_BOTTOM_TAB_STACK,
  NAVIGATION_TRADE_STACK,
} from "../../navigation/routes";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { getUserProfile } from "../../actions/accountActions";
import { useNavigation } from "@react-navigation/native";
import { authStyles } from "../auth/authStyles";

const KycPending = () => {
  return (
    <View>
      <FastImage
        source={kyc_pending}
        resizeMode="contain"
        style={styles.icon}
      />
      <AppText weight={SEMI_BOLD} style={styles.title2}>
        Your SRS VENTURES Exchange Account KYC approval is pending. Please wait for the
        approval.
      </AppText>
      <Button
        children="Start Trading"
        disabled
        containerStyle={styles.button}
      />
    </View>
  );
};

const KycRejected = () => {
  const dispatch = useDispatch();
  const userData = useAppSelector((state) => state.auth.userData);
  useEffect(() => {
    dispatch(getUserProfile());
  }, []);
  const { kyc_reject_reason } = userData ?? "";
  return (
    <View>
      <FastImage
        source={kyc_rejected}
        resizeMode="contain"
        style={styles.icon}
      />
      <AppText
        weight={SEMI_BOLD}
        style={[styles.title, { color: colors.text_one }]}
      >
        Your SRS VENTURES Exchange Account KYC is rejected. Please complete your KYC
        again.
      </AppText>
      <View style={styles.reasonContainer}>
        <AppText style={commonStyles.centerText} color={RED}>
          Reason:{kyc_reject_reason}
        </AppText>
      </View>
      <Button
        children="Verify Again"
        onPress={() => NavigationService.navigate(KYC_STEP_ONE_SCREEN)}
        containerStyle={styles.button}
      />
    </View>
  );
};
const KycDue = ({theme}) => {
  return (
    <View style={[authStyles.card, {margin: 20}]}>
      <FastImage source={kyc_pending} resizeMode="contain" style={styles.icon} />
      <AppText
        weight={BOLD}
        style={[styles.title]}
      >
        Your SRS VENTURES Exchange Account KYC is Due. Please complete your KYC.
      </AppText>
      <Button
        children="Complete Your KYC"
        onPress={() => NavigationService.navigate(KYC_STEP_ONE_SCREEN)}
        containerStyle={styles.button}
      />
    </View>
  );
};
const KycCompleted = () => {
  const navigation = useNavigation();
  return (
    <View>
      <FastImage
        source={kyc_completed}
        resizeMode="contain"
        style={styles.icon}
      />
      <AppText
        weight={SEMI_BOLD}
        style={[styles.title, { color: colors.green }]}
      >
        Your SRS VENTURES Exchange Account KYC is Completed.
      </AppText>

      <Button
        children="Start Trading"
        onPress={() =>
          navigation.navigate(NAVIGATION_BOTTOM_TAB_STACK, {
            screen: NAVIGATION_TRADE_STACK,
            params: {
              screen: TRADE_SCREEN,
            },
          })
        }
        containerStyle={styles.button}
      />
    </View>
  );
};

const KycStatus = () => {
  const theme = useAppSelector(state => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);
  const { kycVerified } = userData ?? "";

  const kycStatus = (theme) => {
    if (kycVerified === 0) {
      return <KycDue theme={theme}/>;
    } else if (kycVerified === 1) {
      return <KycPending />;
    } else if (kycVerified === 2) {
      return <KycCompleted />;
    } else if (kycVerified === 3) {
      return <KycRejected />;
    }
  };
  return (
    <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor: theme === "Dark" && "#0A0A0A"}}>
      <KeyBoardAware>
        <View style={{flexDirection: "row", justifyContent: "space-between", width: "60%", marginTop: 20, marginHorizontal: 10}}>
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage source={back_ic} resizeMode="contain" style={{width: 20, height: 20}} tintColor={theme !== "Dark" ? colors.black :colors.white}/>
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>KYC Status</AppText>
        </View>
        {/* <Toolbar isLogo /> */}
        {kycStatus(theme)}
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default KycStatus;
const styles = StyleSheet.create({
  icon: {
    height: 170,
    width: 200,
    alignSelf: "center",
    marginTop: 50,
  },
  title: {
    textAlign: "center",
    marginHorizontal: universalPaddingHorizontalHigh,
    marginTop: 20,
  },
  title2: {
    textAlign: "center",
    marginHorizontal: universalPaddingHorizontalHigh,
    marginTop: 20,
    color: colors.text_three,
  },
  button: {
    marginTop: 60,
    width: "80%",
    alignSelf: "center"
  },
  reasonContainer: {
    backgroundColor: colors.redBg,
    borderWidth: borderWidth,
    borderColor: colors.red,
    padding: universalPaddingHorizontal,
    borderRadius: 10,
    marginTop: 10,
    width: "80%",
    alignSelf: "center"
  },
});
