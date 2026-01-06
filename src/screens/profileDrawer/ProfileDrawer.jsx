import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StatusBar,
  FlatList,
} from "react-native";
import FastImage from "react-native-fast-image";
// import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons'; // or use react-native-vector-icons
// import MaterialIcons from 'react-native-vector-icon/MaterialIcons'
const screenWidth = Dimensions.get("window").width;
import Feather from "react-native-vector-icons/Feather";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import {
  alarm,
  arbitary,
  back_ic,
  bank_ic,
  contact,
  currencyPreferIcon,
  depositIcon,
  userPic,
  depositImage,
  earning,
  earningMenuIcon,
  externalLinkIcon,
  helpicon,
  kycixon,
  lock,
  logoutIcon,
  memexIcon,
  Mode,
  moreOption,
  newDepositDarkIcon,
  newDepositIcon,
  newWidthrawDarkIcon,
  newWidthrawIcon,
  notification_bell_ic,
  orderIcon,
  profile_placeholder_ic,
  rewardHubIcon,
  right,
  settings,
  settings_ic,
  spottradingIcon,
  swap,
  swapHistory,
  tradehistory,
  transactionhis,
  walletIcon,
  walletTransferIcon,
  withdrawImage,
  defaultPic,
  copyIcon,
} from "../../helper/ImageAssets";
import AntDesign from "react-native-vector-icons/AntDesign";
import { AppText, BLACK, DISCLAIMTEXT, ELEVEN, THIRTEEN, TWELVE, YELLOW } from "../../common";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import NavigationService from "../../navigation/NavigationService";
import { languages } from "../../helper/languages";
import { checkValue, copyText } from "../../helper/utility";
import {
  ACCOUNT_SCREEN,
  ARBITORY_SCREEN,
  CONVERT_SCREEN,
  CURRENCY_PREFERENCE_SCREEN,
  DEPOSIT_COIN_SCREEN,
  DEPOSIT_WALLET_SCREEN,
  EARING_SCREEN,
  kyc_Details,
  KYC_STATUS_SCREEN,
  MARKET_SCREEN,
  NOTIFICATION_SCREEN,
  PAYMENT_OPTIONS_SCREEN,
  SECURITY,
  SETTING_SCREEN_New,
  TWO_FACTOR_AUTHENTICATION,
  WALLET_WITHDRAW_SCREEN,
  WITHDRAW_Coin_SCREEN,
} from "../../navigation/routes";
import { useAppSelector } from "../../store/hooks";
import { colors } from "../../theme/colors";
import { useDispatch } from "react-redux";
import { getUserProfile } from "../../actions/accountActions";
import { logoutAction } from "../../actions/authActions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setTheme } from "../../slices/authSlice";
import { IMAGE_BASE_URL } from "../../helper/Constants";

const Width = Dimensions.get("window").width;

const Data = [
  {
    id: "1",
    title: checkValue(languages?.memex),
    icon: memexIcon,
    onPress: () =>
      NavigationService.navigate(MARKET_SCREEN, { from: "home", tab: "MemeX" }),
  },

  // {
  //   id: '2',
  //   title: 'FIT Bot',
  //   icon: arbitary,
  //   onPress: () => NavigationService.navigate(ARBITORY_SCREEN),
  // },
  {
    id: "4",
    title: "Staking",
    icon: earning,
    onPress: () => NavigationService.navigate(ACCOUNT_SCREEN),
  },
  {
    id: "5",
    title: "Wallet",
    icon: walletIcon,
    onPress: () => NavigationService.navigate(EARING_SCREEN),
  },
  {
    id: "6",
    title: "Settings",
    icon: settings,
    onPress: () => {
      NavigationService.navigate(SETTING_SCREEN_New);
    },
  },
];

const Data2 = [
  {
    id: "1",
    title: "Notification",
    icon: alarm,
    onPress: () => NavigationService.navigate(NOTIFICATION_SCREEN),
  },

  {
    id: "2",
    title: "Verification",
    icon: kycixon,
    onPress: () =>
      NavigationService.navigate(KYC_STATUS_SCREEN, { from: "home" }),
  },

  {
    id: "4",
    title: "Security",
    icon: lock,
    onPress: () =>
      NavigationService.navigate(TWO_FACTOR_AUTHENTICATION, { from: "home" }),
  },
  // {
  //   id: '5',
  //   title: "Bank Account",
  //   icon: bank_ic,
  //   onPress: () => NavigationService.navigate(PAYMENT_OPTIONS_SCREEN),
  // },
  {
    id: "6",
    title: "Help Center",
    icon: helpicon,
    onPress: () => NavigationService.navigate("Support"),
  },
  {
    id: "7",
    title: "Currency Preference",
    icon: currencyPreferIcon,
    onPress: () => NavigationService.navigate(CURRENCY_PREFERENCE_SCREEN),
  },
];
const Data3 = [
  {
    id: "1",
    title: "Open Orders",
    icon: orderIcon,
    onPress: () => NavigationService.navigate("Open_Order"),
  },

  {
    id: "2",
    title: "Transaction History",
    icon: walletTransferIcon,
    onPress: () => NavigationService.navigate("Wallet_History"),
  },
  {
    id: "3",
    title: "Spot Order",
    icon: tradehistory,
    onPress: () => {
      NavigationService.navigate("Trade_History");
    },
  },
  {
    id: "4",
    title: "Swap History",
    icon: swapHistory,
    onPress: () => NavigationService.navigate("Swap_History"),
  },
  {
    id: "4",
    title: "Interal Tranfer",
    icon: walletTransferIcon,
    onPress: () => NavigationService.navigate("Interanl_Trade_History"),
  },
  {
    id: "5",
    title: "Bonus History",
    icon: transactionhis,
    onPress: () => NavigationService.navigate("Admin_Trade"),
  },
];

const ProfileDrawer = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);
  const [refresh, setRefresh] = useState(true);
  useEffect(() => {
    dispatch(getUserProfile());
  }, [refresh]);
  console.log(userData, "userData");

  const handleChangeMode = async () => {
    if (theme === "Dark") {
      dispatch(setTheme("Light"));
      await AsyncStorage.setItem(APP_THEME, "Light");
    } else {
      dispatch(setTheme("Dark"));
      await AsyncStorage.setItem(APP_THEME, "Dark");
    }
    setRefresh(false);
  };
  const renderItem = ({ item }) => {
    return (
      <TouchableOpacityView
        key={item.id}
        onPress={item.onPress}
        style={styles.singleItem}
      >
        <FastImage
          source={item.icon}
          resizeMode="contain"
          style={styles.icon}
        />
        <AppText color={BLACK} style={{ fontWeight: "600" }} type={THIRTEEN}>
          {item.title}
        </AppText>
      </TouchableOpacityView>
    );
  };

  console.log(userData, "IMAGE_BASE_URL + userData?.uri");
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={"#070707"} barStyle={"dark-Content"} />
      <View
        style={{ marginTop: 20, marginHorizontal: 16, marginBottom: "10%" }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
          </TouchableOpacity>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              style={{ marginRight: 10 }}
              onPress={() => dispatch(logoutAction())}
            >
              <FastImage
                source={logoutIcon}
                resizeMode="contain"
                style={{
                  width: 25,
                  height: 25,
                  transform: [{ rotateX: "360deg" }, { rotateZ: "180deg" }],
                }}
                tintColor={colors.white}
              />
            </TouchableOpacity>
            {/* <TouchableOpacity onPress={handleChangeMode}>
              <FastImage source={Mode} style={{ height: 25, width: 25 }} resizeMode='contain' />
            </TouchableOpacity> */}
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={{
                borderRadius: 50,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: colors.disclaimDarText,
              }}
            >
              <FastImage
                source={
                  userData?.profilepicture
                    ? { uri: IMAGE_BASE_URL + userData?.profilepicture }
                    : defaultPic
                }
                style={{ height: 40, width: 40 }}
                resizeMode="cover"
              />
            </View>
            <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
              <View style={{ marginLeft: 15 }}>
                <View style={{ flexDirection: "row", gap: 10 }}>
                  <View>
                  <AppText
                    style={{ color: "#fff", fontSize: 19, fontWeight: "600" }}
                  >
                    {userData?.emailId ||
                      `${userData?.country_code} ${userData?.mobileNumber}`}
                  </AppText>
                  <View style={{flexDirection: "row", alignItems: "center", gap: 5}}>
                  <AppText color={DISCLAIMTEXT} type={ELEVEN}>UID: {userData?.uuid}</AppText>
                  <TouchableOpacity onPress={() => copyText(userData?.uuid)}><FastImage source={copyIcon} resizeMode="contain" style={{width: 10, height: 10}} tintColor={colors.disabledText} /></TouchableOpacity>
                  
                  </View>
                  
                  </View>
                  
                  {userData?.kycVerified === 2 ? (
                    <FastImage
                      source={right}
                      style={{ height: 20, width: 20, marginTop: 4 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={{ gap: 10, marginTop: 5 }}>
                      <TouchableOpacity
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 5,
                        }}
                        onPress={() =>
                          NavigationService.navigate(KYC_STATUS_SCREEN)
                        }
                      >
                        <AppText type={TWELVE} color={YELLOW}>
                          Verify Now
                        </AppText>
                        <FastImage
                          source={externalLinkIcon}
                          resizeMode="contain"
                          style={{ width: 10, height: 10 }}
                          tintColor={colors.buttonDarkBg}
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>

                {/* <AppText style={{ color: "#fff", fontSize: 12 }}>
                  {userData?.emailId}
                </AppText> */}
              </View>
            </View>
          </View>
          {/* <View>
            <AntDesign name={'right'} color={'#fff'} size={20} />
          </View> */}
        </View>
      </View>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: theme !== "Dark" ? "#fff" : "#18191D",
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
        }}
      >
        <View
          style={{
            marginTop: "10%",
            marginHorizontal: 20,
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          {/* Deposit Card */}
          <TouchableOpacity
            style={{
              flexDirection: "row",
              borderWidth: 1,
              borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
              borderRadius: 10,
              padding: 10,
              width: "47%",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: theme !== "Dark" ? "#fff" : "#18191D",
            }}
            onPress={() => NavigationService.navigate(DEPOSIT_WALLET_SCREEN)}
          >
            <FastImage
              source={depositImage}
              style={{ height: 60, width: 60 }}
              resizeMode="contain"
            />
            <View style={{ alignItems: "center" }}>
              <FastImage
                source={theme !== "Dark" ? newDepositIcon : newDepositDarkIcon}
                style={{ height: 24, width: 24, marginBottom: 6 }}
                resizeMode="contain"
              />
              <AppText style={{ fontWeight: "500" }}>Deposit</AppText>
            </View>
          </TouchableOpacity>

          {/* Withdrawal Card */}
          <TouchableOpacity
            style={{
              flexDirection: "row",
              borderWidth: 1,
              borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
              borderRadius: 10,
              padding: 10,
              width: "47%",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: theme !== "Dark" ? "#fff" : "#18191D",
            }}
            onPress={() => NavigationService.navigate(WITHDRAW_Coin_SCREEN)}
          >
            <FastImage
              source={withdrawImage}
              style={{ height: 60, width: 60 }}
              resizeMode="contain"
            />
            <View style={{ alignItems: "center" }}>
              <FastImage
                source={
                  theme !== "Dark" ? newWidthrawIcon : newWidthrawDarkIcon
                }
                style={{ height: 24, width: 24, marginBottom: 6 }}
                resizeMode="contain"
              />
              <AppText style={{ fontWeight: "500" }}>Withdrawal</AppText>
            </View>
          </TouchableOpacity>
        </View>
        <AppText
          style={{
            fontSize: 17,
            fontWeight: "700",
            marginHorizontal: 20,
            marginTop: 10,
          }}
        >
          General Features
        </AppText>
        <View style={styles.secondcontainer}>
          {Data.map((item) => (
            <TouchableOpacityView
              key={item.id}
              onPress={item?.onPress}
              style={styles.singleItem}
            >
              <FastImage
                source={item.icon}
                resizeMode="contain"
                style={styles.icon}
                tintColor={colors.white}
              />
              <AppText
                color={BLACK}
                style={{ fontWeight: "700", fontSize: 10, textAlign: "center" }}
                type={THIRTEEN}
              >
                {item.title}
              </AppText>
            </TouchableOpacityView>
          ))}
        </View>

        <AppText
          style={{
            fontSize: 17,
            fontWeight: "700",
            marginHorizontal: 20,
            marginTop: 10,
          }}
        >
          Support Tools
        </AppText>
        <View style={styles.secondcontainer}>
          {Data2.map((item) => (
            <TouchableOpacityView
              key={item.id}
              onPress={item.onPress}
              style={styles.singleItem}
            >
              <FastImage
                source={item.icon}
                resizeMode="contain"
                style={styles.icon}
                tintColor={colors.white}
              />
              <AppText
                color={BLACK}
                style={{ fontWeight: "700", fontSize: 10, textAlign: "center" }}
                type={THIRTEEN}
              >
                {item.title}
              </AppText>
            </TouchableOpacityView>
          ))}
        </View>
        <AppText
          style={{
            fontSize: 17,
            fontWeight: "700",
            marginHorizontal: 20,
            marginTop: 10,
          }}
        >
          History
        </AppText>
        <View style={styles.secondcontainer}>
          {Data3.map((item) => (
            <TouchableOpacityView
              key={item.id}
              onPress={item.onPress}
              style={styles.singleItem}
            >
              <FastImage
                source={item.icon}
                resizeMode="contain"
                style={styles.icon}
                tintColor={colors.white}
              />
              <AppText
                color={BLACK}
                style={{
                  fontWeight: "700",
                  fontSize: 10,
                  textAlign: "center",
                  width: 60,
                }}
                type={THIRTEEN}
              >
                {item.title}
              </AppText>
            </TouchableOpacityView>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070707",
    width: screenWidth,
    // padding: 16,
  },
  secondcontainer: {
    // width: Width*0.92,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-start",
    paddingVertical: 10,
    // marginTop: 20,
    marginHorizontal: 15,
    // backgroundColor:"orange"
  },

  icon: {
    height: 30,
    width: 30,
    // marginBottom: 10,
  },
  singleItem: {
    width: "20%",
    gap: 8,
    // justifyContent:"center",
    // backgroundColor:"orange",
    alignItems: "center",
    marginTop: 20,
    height: 60,
  },
});
