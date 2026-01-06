import { ImageBackground, View } from "react-native";
import {
  AppSafeAreaView,
  AppText,
  DISCLAIMTEXT,
  FOURTEEN,
  SEMI_BOLD,
  SIXTEEN,
  TWELVE,
  TWENTY,
  TWENTY_FOUR,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { useAppSelector } from "../../store/hooks";
import FastImage from "react-native-fast-image";
import {
  back_ic,
  BACK_ICON,
  facebookIcon,
  instaIcon,
  kycixon,
  newReferImage,
  peopleIcon,
  referBg,
  telegramIcon,
  twitterIcon,
  youTubeIcn,
} from "../../helper/ImageAssets";
import { colors } from "../../theme/colors";
import NavigationService from "../../navigation/NavigationService";
import { TouchableOpacity } from "react-native-gesture-handler";
import { REFFERAL_TREE } from "../../navigation/routes";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getDownline, getUserReferCode } from "../../actions/accountActions";
import { copyText } from "../../helper/utility";
import { SpinnerSecond } from "../../common/SpinnerSecond";

const RefferalReward = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const referCode = useAppSelector((state) => state.home.referCode);

  useEffect(() => {
    dispatch(getUserReferCode());
    // dispatch());
  }, []);

  return (
    <AppSafeAreaView style={{ backgroundColor: theme === "Dark" && "#0A0A0A" }}>
      <KeyBoardAware>
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
            gap: 20,
            marginHorizontal: 10,
          }}
        >
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={BACK_ICON}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>
            Referral/Rewards Hub
          </AppText>
        </View>
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
            marginHorizontal: 20,
            gap: 20,
          }}
        >
          <TouchableOpacity>
            <AppText color={YELLOW} weight={SEMI_BOLD}>Referral Rewards</AppText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => NavigationService.navigate(REFFERAL_TREE)}>
            <AppText weight={SEMI_BOLD}>Referral Dashboard</AppText>
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginHorizontal: 10,
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <View style={{ width: "60%", gap: 10 }}>
            <AppText type={SIXTEEN} weight={SEMI_BOLD} color={YELLOW}>
              Refer and Earn crypto with SRS VENTURES
            </AppText>
            <AppText type={FOURTEEN} weight={SEMI_BOLD}>
              Refer and Earn{" "}
              <AppText color={YELLOW} type={FOURTEEN} weight={SEMI_BOLD}>
                SRS VENTURES
              </AppText>{" "}
              when users sign up and deposit funds through your referral link
            </AppText>
            <AppText type={FOURTEEN} weight={SEMI_BOLD} color={DISCLAIMTEXT}>
              For more details, Please get in touch with us.
            </AppText>
          </View>
          <View>
            <FastImage
              source={newReferImage}
              resizeMode="contain"
              style={{ width: 120, height: 180 }}
            />
          </View>
        </View>
        <View>
          <View style={{ margin: 12, marginTop: 15 }}>
            <AppText weight={SEMI_BOLD}>Referral code</AppText>
            <View
              style={{
                borderWidth: 1,
                borderColor: "#595959",
                width: "60%",
                paddingVertical: 10,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 10,
                marginTop: 10,
                borderRadius: 15,
              }}
            >
              <AppText>{'SRS253626'||referCode}</AppText>
              <AppText onPress={() => copyText(referCode)}>copy</AppText>
            </View>
          </View>
        </View>
        <View style={{ marginHorizontal: 20 }}>
          {/* <AppText color={DISCLAIMTEXT}>OR share via</AppText> */}
          {/* <View style={{ flexDirection: "row", gap: 6, marginTop: 10 }}>
            <FastImage
              source={instaIcon}
              style={{ width: 23, height: 23 }}
              resizeMode="contain"
            />
            <FastImage
              source={twitterIcon}
              style={{ width: 23, height: 23 }}
              resizeMode="contain"
            />
            <FastImage
              source={facebookIcon}
              style={{ width: 23, height: 23 }}
              resizeMode="contain"
            />
            <FastImage
              source={telegramIcon}
              style={{ width: 23, height: 23 }}
              resizeMode="contain"
            />
            <FastImage
              source={youTubeIcn}
              style={{ width: 23, height: 23 }}
              resizeMode="contain"
            />
          </View> */}
        </View>

        {/* <TouchableOpacity
          style={{
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
            marginHorizontal: 20,
            marginTop: 20,
            borderWidth: 1,
            borderColor: colors.buttonBg,
            padding: 8,
            width: "40%",
            borderRadius: 10,
          }}
          
        >
          <FastImage
            source={peopleIcon}
            style={{ width: 15, height: 15 }}
            resizeMode="contain"
            tintColor={colors.buttonBg}
          />
          <AppText color={YELLOW}>View Investors</AppText>
        </TouchableOpacity> */}

        {/* <View
          style={{
            borderRadius: 20,
            overflow: "hidden",
            width: "95%",
            alignSelf: "center",
            marginTop: 30,
          }}
        >
          <ImageBackground
            source={referBg}
            resizeMode="cover"
            style={{
              width: "100%",
              height: 100,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <AppText
              style={{ width: "60%", color: colors.black, textAlign: "center" }}
              weight={SEMI_BOLD}
            >
              Hurry! This limited-time opportunity is available for the first
              1000 purchases
            </AppText>
          </ImageBackground>
        </View> */}
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default RefferalReward;
