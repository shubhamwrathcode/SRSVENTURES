/* eslint-disable react/no-unstable-nested-components */
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import "react-native-gesture-handler";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import NavigationService from "./NavigationService";
import * as routes from "./routes";
import * as React from "react";
import { TransitionPresets } from "@react-navigation/stack";
import AuthLoading from "../screens/other/AuthLoading";
import Welcome from "../screens/auth/Welcome";
import Login from "../screens/auth/Login";
import ForgotPassword from "../screens/auth/ForgotPassword";
import Register from "../screens/auth/Register";
import OtpVerify from "../screens/auth/OtpVerify";
import ResetPassword from "../screens/auth/ResetPassword";
import FastImage from "react-native-fast-image";
import { commonStyles } from "../theme/commonStyles";
import { colors } from "../theme/colors";
import {
  account_ic,
  ads,
  earningIcon,
  futuresActiveIcon,
  futuresIcon,
  home_ic,
  homeIcon,
  marketIcon,
  order,
  p2p_Icon,
  profile_bg,
  profile_placeholder_ic,
  spotActiveIcon,
  spotDarkIcon,
  spotIcon,
  trade_ic,
  wallet_ic,
} from "../helper/ImageAssets";
import Home from "../screens/home/Home";
import Wallet from "../screens/wallet/Wallet";
import Account from "../screens/account/Account";
import Trades from "../screens/trades/Trades";
import EditProfile from "../screens/account/EditProfile";
import Notification from "../screens/other/Notification";
import NotificationSettings from "../screens/account/NotificationSettings";
import Settings from "../screens/account/Settings";
import KycStepOne from "../screens/account/KycStepOne";
import KycStatus from "../screens/account/KycStatus";
import InviteAndEarn from "../screens/account/InviteAndEarn";
import ContactUs from "../screens/account/ContactUs";
import CmsPages from "../screens/account/CmsPages";
import BankingSettings from "../screens/account/BankingSettings";
import ChangePassword from "../screens/account/ChangePassword";
import CurrencyPreference from "../screens/account/CurrencyPreference";
import CoinDetails from "../screens/trades/CoinDetails";
import Deposit from "../screens/other/Deposit";
import Withdraw from "../screens/other/Withdraw";
import WalletDetails from "../screens/wallet/WalletDetails";
import WalletHistoryDetails from "../screens/wallet/WalletHistoryDetails";
import TradeHistoryDetails from "../screens/wallet/TradeHistoryDetails";
import KycStepTwo from "../screens/account/KycStepTwo";
import KycStepThree from "../screens/account/KycStepThree";
import KycStepFour from "../screens/account/KycStepFour";
import KycStepFive from "../screens/account/KycStepFive";
import TradeSettings from "../screens/account/TradeSettings";
import FeeSettings from "../screens/account/FeeSettings";
import DownloadReport from "../screens/account/DownloadReport";
import CoinDetailChart from "../screens/home/CoinDetailChart";
import CoinTransactionHistory from "../screens/home/CoinTransactionHistory";
import TwoFactor from "../screens/account/TwoFactor";
import TwoFactorQr from "../screens/account/TwoFactorQr";
import EnterOtp from "../screens/account/EnterOtp";
import ConvertHistory from "../screens/home/ConvertHistory";
import Convert from "../screens/home/Convert";
import LanguagePreference from "../screens/account/LanguagePreference";
import Search from "../screens/trades/Search";
import SwapNEXBCoin from "../screens/trades/SwapNEXBCoin";
import TouchableOpacityView from "../common/TouchableOpacityView";
import {
  AppText,
  BLACK,
  BOLD,
  MEDIUM,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  THIRTY,
  TWENTY_SIX,
  WHITE,
  YELLOW,
} from "../common";
import { View } from "react-native";
import QuickBuySell from "../screens/QuickBuySell/QuickBuySell";
import Stacking from "../screens/Staking/Staking";
import StakingSuccess from "../screens/Staking/StakingSuccess";
import qsTransaction from "../screens/QuickBuySell/qsTransaction";
import LackedStakes from "../screens/Staking/LackedStakes";
import StakingHistory from "../screens/Staking/StakingHistory";
import BtcCoinDetails from "../screens/trades/BtcCoinDetails";
import p2pHome from "../screens/P2P/p2pHome";
import p2pAmount from "../screens/P2P/p2pOrder";
import p2pProfile from "../screens/P2P/p2pProfile";
import { useAppSelector } from "../store/hooks";
import p2pAds from "../screens/P2P/p2pAds";
import p2pOrder from "../screens/P2P/p2pOrder";
// import p2pFilter from '../screens/P2P/P2pFilter';
// import buyCrypto from '../screens/P2P/buyCrypto';
// import buyByCrypto from '../screens/P2P/BuyByCrypto';
import BuyByCrypto from "../screens/P2P/BuyByCrypto";
import P2pFilter from "../screens/P2P/P2pFilter";
import OrderCreated from "../screens/P2P/OrderCreated";
import OrderHistory from "../screens/trades/OrderHistory";
import { ProjectCommit } from "../screens/trades/ProjectCommit";
import CommitDetails from "../screens/trades/CommitDetails";
import ActivityLogs from "../screens/account/ActivityLogs";
import ReferralList from "../screens/account/ReferralList";
import PaymentOptions from "../screens/account/PaymentOptions";
import AddNewBank from "../screens/account/AddNewBank";
import WalletHistory from "../screens/wallet/WalletHistory";
import Market from "../screens/other/Market";
import SpotMarket from "../screens/other/SpotMarket";
import MoreMenu from "../screens/home/MoreMenu";
import WalletNew from "../screens/wallet/WalletNew";
import Transfer from "../screens/wallet/Transfer";
import ConvertNew from "../screens/wallet/ConvertNew";
import DepositWallet from "../screens/wallet/DepositWallet";
import DepositCoin from "../screens/wallet/DepositCoin";
import WithdrawWallet from "../screens/wallet/WithdrawWallet";
import Earning from "../screens/other/Earning";
import ArbitoryBot from "../screens/arbitory/ArbitoryBot";
import DashboardInner from "../screens/dashboardInner/DashboardInner";
import Spot from "../screens/spotScreen/Spot";
import ProfileDrawer from "../screens/profileDrawer/ProfileDrawer";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Support from "../screens/supportSreen/Support";
import kycDetails from "../screens/kycScrrens/kycDetails";
import PanVerify from "../screens/kycScrrens/PanVerify";
import AadharVerify from "../screens/kycScrrens/AadharVerify";
import UploadSelfie from "../screens/kycScrrens/UploadSelfie";
import CurrencyPrefer from "../screens/currencyPrefer/CurrencyPrefer";
import Security from "../screens/supportSreen/Security";
import SettingsScreen from "../screens/settings/Settings";
import WithdrawCoin from "../screens/wallet/WithdrawCoin";
import WithdrawInr from "../screens/other/WithdrawInr";
import WebLink from "../screens/account/WebLink";
import RefferalReward from "../screens/account/RefferalReward";
import ReferralTree from "../screens/account/ReferralTree";
import TradeHistory from "../screens/account/TradeHistory";
import OpenOrder from "../screens/account/OpenOrder";
import NewWalletHistory from "../screens/account/NewWalletHistory";
import NewSwapHistory from "../screens/account/NewSwapHistory";
import AdminTradeHistory from "../screens/account/AdminTradeHistory";
import InternalWalletHistory from "../screens/account/InternalWalletHistory";
import TicketScreen from "../screens/supportSreen/TickertScreen";
import BuyPackage from "../screens/other/BuyPackage";
import EarningHistory from "../screens/other/EarningHistory";
import EarningPortfolio from "../screens/other/EarningPortfolio";
import Futures from "../screens/Futures/index";
import Launchpad from "../screens/Launchpad";
import AllLiveProjects from "../screens/Launchpad/AllLiveProjects";
import AllUpcomingProjects from "../screens/Launchpad/AllUpcomingProjects";
import FutureOrderHistory from "../screens/Futures/FutureOrderHistory";
import ProjectDetails from "../screens/Launchpad/ProjectDetails";
import OptionsScreen from "../screens/Options";
import BuyOptions from "../screens/Options/BuyOptions";
import OptionsHistory from "../screens/Options/OptionsHistory";
import AllEndedProjects from "../screens/Launchpad/AllEndedProjects";
  
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const P2PTab = createBottomTabNavigator();
const P2PStack = createStackNavigator();
const options = { ...TransitionPresets.SlideFromRightIOS, headerShown: false };

const TabIcon = ({ focused, icon, color }: any) => (
  <FastImage
    source={icon}
    style={commonStyles.tabIcon}
    tintColor={focused ? color : colors.black}
    resizeMode="contain"
  />
);

const MyAuthLoadingStack = () => {
  const p2p = useAppSelector((state) => state.home.p2p);
  return (
    <Stack.Navigator screenOptions={options}>
      <Stack.Screen
        name={routes.NAVIGATION_AUTH_LOADING_SCREEN}
        component={AuthLoading}
      />
      <Stack.Screen name={routes.NAVIGATION_AUTH_STACK} component={AuthStack} />
      {/* <Stack.Screen
        name={'ProfileDrawer'}
        component={DrawerNavigation}
        /> */}
      <Stack.Screen name="ProfileDrawer" component={ProfileDrawer} />
      <Stack.Screen
        name={routes.NAVIGATION_BOTTOM_TAB_STACK}
        component={BottomNavigation}
      />
      <Stack.Screen name={routes.EDIT_PROFILE_SCREEN} component={EditProfile} />
      <Stack.Screen
        name={routes.NOTIFICATION_SCREEN}
        component={Notification}
      />
      <Stack.Screen name={routes.SEARCH_SCREEN} component={Search} />

      <Stack.Screen
        name={routes.NOTIFICATION_SETTINGS_SCREEN}
        component={NotificationSettings}
      />
      <Stack.Screen name={routes.SETTINGS_SCREEN} component={Settings} />
      <Stack.Screen name={routes.KYC_STEP_ONE_SCREEN} component={KycStepOne} />
      <Stack.Screen name={routes.KYC_STEP_TWO_SCREEN} component={KycStepTwo} />
      <Stack.Screen
        name={routes.KYC_STEP_THREE_SCREEN}
        component={KycStepThree}
      />
      <Stack.Screen
        name={routes.KYC_STEP_FOUR_SCREEN}
        component={KycStepFour}
      />
      <Stack.Screen
        name={routes.KYC_STEP_FIVE_SCREEN}
        component={KycStepFive}
      />
      <Stack.Screen name={routes.KYC_STATUS_SCREEN} component={KycStatus} />
      <Stack.Screen
        name={routes.BANKING_AND_TRADE_SETTINGS_SCREEN}
        component={BankingSettings}
      />
      {/* <Stack.Screen
        name={routes.INVITE_AND_EARN_SCREEN}
        component={InviteAndEarn}
      /> */}
      <Stack.Screen name={routes.CONTACT_US_SCREEN} component={ContactUs} />
      <Stack.Screen name={routes.CMS_SCREEN} component={CmsPages} />
      <Stack.Screen
        name={routes.CHANGE_PASSWORD_SCREEN}
        component={ChangePassword}
      />
      <Stack.Screen
        name={routes.CURRENCY_PREFERENCE_SCREEN}
        component={CurrencyPreference}
      />
      <Stack.Screen name={routes.DEPOSIT_SCREEN} component={Deposit} />
      <Stack.Screen name={routes.WITHDRAW_SCREEN} component={Withdraw} />
      <Stack.Screen name={routes.CONVERT_SCREEN} component={ConvertNew} />
      <Stack.Screen name={routes.COIN_DETAILS_SCREEN} component={CoinDetails} />
      <Stack.Screen
        name={routes.WALLET_DETAIL_SCREEN}
        component={WalletDetails}
      />
      {/* <Stack.Screen name={routes.DEPOSIT_INR_SCREEN} component={DepositInr} /> */}
      <Stack.Screen name={routes.WITHDRAW_INR_SCREEN} component={WithdrawInr} />
      <Stack.Screen
        name={routes.WALLET_HISTORY_DETAILS_SCREEN}
        component={WalletHistoryDetails}
      />
      <Stack.Screen
        name={routes.TRADE_HISTORY_DETAILS_SCREEN}
        component={TradeHistoryDetails}
      />
      <Stack.Screen
        name={routes.PAYMENT_OPTIONS_SCREEN}
        component={PaymentOptions}
      />
      <Stack.Screen
        name={routes.TRADE_SETTINGS_SCREEN}
        component={TradeSettings}
      />
      <Stack.Screen name={routes.FEE_SETTINGS_SCREEN} component={FeeSettings} />
      <Stack.Screen
        name={routes.DOWNLOAD_TRADE_REPORT_SCREEN}
        component={DownloadReport}
      />
      <Stack.Screen name={routes.ADD_NEW_BANK_SCREEN} component={AddNewBank} />
      <Stack.Screen
        name={routes.COIN_DETAILS_CHART_SCREEN}
        component={CoinDetailChart}
      />
      <Stack.Screen
        name={routes.COIN_TRANSACTION_HISTORY_SCREEN}
        component={CoinTransactionHistory}
      />
      <Stack.Screen
        name={routes.TWO_FACTOR_AUTHENTICATION}
        component={TwoFactor}
      />
      <Stack.Screen name={routes.TRADE} component={BtcCoinDetails} />
      <Stack.Screen
        name={routes.TWO_FACTOR_QR_SCREEN}
        component={TwoFactorQr}
      />
      <Stack.Screen name={routes.ENTER_OTP_SCREEN} component={EnterOtp} />

      <Stack.Screen
        name={routes.CONVERT_HISTORY_SCREEN}
        component={ConvertHistory}
      />
      <Stack.Screen
        name={routes.LANGUAGE_PREFERENCE_SCREEN}
        component={LanguagePreference}
      />
      <Stack.Screen name={routes.QUICK_BUY_SELL} component={QuickBuySell} />

      <Stack.Screen name={routes.QS_TRANSACTION} component={qsTransaction} />

      <Stack.Screen name={routes.STAKING} component={Stacking} />

      <Stack.Screen name={routes.STAKING_SUCCESS} component={StakingSuccess} />
      <Stack.Screen name={routes.LAKED_STAKING} component={LackedStakes} />
      <Stack.Screen name={routes.STAKING_HISTORY} component={StakingHistory} />
      <Stack.Screen name={routes.p2pFilter} component={P2pFilter} />
      <Stack.Screen name={routes.BUY_CRYPTO} component={BuyByCrypto} />
      <Stack.Screen name={routes.ORDER_CREATED} component={OrderCreated} />
      <Stack.Screen name={routes.ORDER_HISTORY} component={OrderHistory} />
      <Stack.Screen name={routes.PROJECT_COMMIT} component={ProjectCommit} />
      <Stack.Screen name={routes.COMMIT_DETAIL} component={CommitDetails} />
      <Stack.Screen name={routes.ACTIVITY_LOGS} component={ActivityLogs} />
      <Stack.Screen name={routes.REFERRAL_LIST} component={ReferralList} />
      <Stack.Screen
        name={routes.WALLET_HISTORY_SCREEN}
        component={WalletHistory}
      />
      <Stack.Screen name={routes.SPOT_MARKET_SCREEN} component={SpotMarket} />
      <Stack.Screen name={routes.MORE_MENU_SCREEN} component={MoreMenu} />
      <Stack.Screen name={routes.TRANSFER_SCREEN} component={Transfer} />
      <Stack.Screen
        name={routes.DEPOSIT_WALLET_SCREEN}
        component={DepositWallet}
      />
      <Stack.Screen name={routes.DEPOSIT_COIN_SCREEN} component={DepositCoin} />
      <Stack.Screen
        name={routes.WALLET_WITHDRAW_SCREEN}
        component={WithdrawWallet}
      />
      <Stack.Screen
        name={routes.WITHDRAW_Coin_SCREEN}
        component={WithdrawCoin}
      />
      <Stack.Screen name={routes.ARBITORY_SCREEN} component={ArbitoryBot} />
      <Stack.Screen name={routes.Dashboard_Inner} component={DashboardInner} />

      <Stack.Screen name={"Support"} component={Support} />
      <Stack.Screen name={routes.kyc_Details} component={kycDetails} />
      <Stack.Screen name={"PanVerify"} component={PanVerify} />
      <Stack.Screen name={"AadharVerify"} component={AadharVerify} />
      <Stack.Screen name={"UploadSelfie"} component={UploadSelfie} />
      <Stack.Screen name={"CurrencyPrefer"} component={CurrencyPrefer} />
      <Stack.Screen name={routes.SECURITY} component={Security} />
      <Stack.Screen
        name={routes.SETTING_SCREEN_New}
        component={SettingsScreen}
      />
      <Stack.Screen name={"WebLink"} component={WebLink} />
      <Stack.Screen name={routes.INVITE_AND_EARN_SCREEN} component={RefferalReward} />
      <Stack.Screen name={routes.REFFERAL_TREE} component={ReferralTree} />
      <Stack.Screen name={'Trade_History'} component={TradeHistory} />
      <Stack.Screen name={'Interanl_Trade_History'} component={InternalWalletHistory} />
      <Stack.Screen name={'Open_Order'} component={OpenOrder} />
      <Stack.Screen name={'Wallet_History'} component={NewWalletHistory} />
      <Stack.Screen name={'Swap_History'} component={NewSwapHistory} />
      <Stack.Screen name={'Admin_Trade'} component={AdminTradeHistory} />
      <Stack.Screen name={'Ticket_Screen'} component={TicketScreen} />
      <Stack.Screen name={'BuyPackage'} component={BuyPackage} />
      <Stack.Screen name={'EarningHistory'} component={EarningHistory} />
      <Stack.Screen name={'EarningPortfolio'} component={EarningPortfolio} />
      <Stack.Screen name={'Launchpad'} component={Launchpad} />
      <Stack.Screen name={'AllLiveProjects'} component={AllLiveProjects} />
      <Stack.Screen name={'AllUpcomingProjects'} component={AllUpcomingProjects} />
      <Stack.Screen name={'AllEndedProjects'} component={AllEndedProjects} />
      <Stack.Screen
        name={routes.FUTURE_ORDER_HISTORY}
        component={FutureOrderHistory}
      />
      <Stack.Screen name={'ProjectDetails'} component={ProjectDetails} />
       <Stack.Screen
        name={routes.OPTIONS_SCREEN}
        component={OptionsScreen}
      />
      <Stack.Screen
        name={routes.BUY_OPTIONS_SCREEN}
        component={BuyOptions}
      />
      <Stack.Screen
        name={routes.OPTIONS_HISTORY_SCREEN}
        component={OptionsHistory}
      />
      
    </Stack.Navigator>
  );
};
const AuthStack = () => (
  <Stack.Navigator screenOptions={options}>
    <Stack.Screen name={routes.WELCOME_SCREEN} component={Welcome} />
    <Stack.Screen name={routes.LOGIN_SCREEN} component={Login} />
    <Stack.Screen
      name={routes.FORGOT_PASSWORD_SCREEN}
      component={ForgotPassword}
    />
    <Stack.Screen name={routes.REGISTER_SCREEN} component={Register} />
    <Stack.Screen name={routes.OTP_VERIFY_SCREEN} component={OtpVerify} />
    <Stack.Screen
      name={routes.RESET_PASSWORD_SCREEN}
      component={ResetPassword}
    />
  </Stack.Navigator>
);

const TradeStack = () => (
  <Stack.Navigator screenOptions={options}>
    <Stack.Screen name={routes.TRADE_SCREEN} component={Trades} />
    {/* <Stack.Screen
      name="P2PBottomTabNavigator"
      component={P2PBottomTabNavigator}
    /> */}
    <Stack.Screen name={routes.SWAPNEXBCOIN_SCREEN} component={SwapNEXBCoin} />
    <Stack.Screen name={routes.COIN_DETAILS_SCREEN} component={CoinDetails} />
    <Stack.Screen
      name={routes.COIN_DETAILS_CHART_SCREEN}
      component={CoinDetailChart}
    />
  </Stack.Navigator>
);

const DrawerNavigation = () => {
  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator
      initialRouteName={routes.NAVIGATION_BOTTOM_TAB_STACK}
      drawerContent={(props: any) => <ProfileDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front", // Drawer slides over content
        overlayColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent overlay
      }}
    >
      <Drawer.Screen
        name={routes.NAVIGATION_BOTTOM_TAB_STACK}
        component={BottomNavigation}
        options={{
          drawerStyle: {
            width: "100%",
          },
          sceneContainerStyle: { backgroundColor: "transparent" },
        }}
      />
    </Drawer.Navigator>
  );
};

function BottomNavigation() {
  const theme = useAppSelector((state) => state.auth.theme);
  return (
    <Tab.Navigator
      initialRouteName={routes.HOME_SCREEN}
      backBehavior={"history"}
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: theme !== "Dark" ? colors.offWhite : "rgba(0,0,0,1)",
          height: 60,
          borderTopWidth: 1.5,
          borderTopColor:  theme === "Dark" ? colors.white_fifteen : colors.offWhite,
          // paddingVertical: 5,
        },
        tabBarIconStyle: {},
        tabBarAllowFontScaling: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.buttonBg,
        tabBarInactiveTintColor: colors.tabIcon,
      }}
    >
      <Tab.Screen
        name={routes.HOME_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                <FastImage
                  source={homeIcon}
                  style={{ width: 20, height: 20 }}
                  tintColor={
                    focused
                      ? colors.buttonBg
                      : theme !== "Dark"
                      ? colors.black
                      : colors.white
                  }
                />
                {/* <TabIcon
                  focused={focused}
                  icon={homeIcon}
                  color={colors.buttonBg}
                /> */}
                <AppText
                  color={focused ? YELLOW : BLACK}
                  weight={MEDIUM}
                  type={TEN}
                  style={{ top: 5 }}
                >
                  Home
                </AppText>
              </View>
            </>
          ),
        }}
        component={Home}
      />
      <Tab.Screen
        name={routes.MARKET_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                <FastImage
                  source={marketIcon}
                  style={{ width: 20, height: 20 }}
                  tintColor={
                    focused
                      ? colors.buttonBg
                      : theme !== "Dark"
                      ? colors.black
                      : colors.white
                  }
                  resizeMode="contain"
                />
                <AppText
                  weight={MEDIUM}
                  type={TEN}
                  style={{ top: 5 }}
                  color={focused ? YELLOW : BLACK}
                >
                  Market
                </AppText>
              </View>
            </>
          ),
        }}
        component={Market}
      />

      <Tab.Screen
        name={routes.WALLET_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                {/* <TabIcon focused={focused} icon={spotIcon} color={colors.buttonBg}/> */}
                <FastImage
                  source={
                    focused
                      ? theme !== "Dark"
                        ? spotActiveIcon
                        : spotDarkIcon
                      : spotIcon
                  }
                  style={{ width: 22, height: 22 }}
                  // tintColor={focused ? colors.li}
                  resizeMode="contain"
                />
                <AppText
                  weight={MEDIUM}
                  type={TEN}
                  style={{ top: 5 }}
                  color={focused ? YELLOW : BLACK}
                >
                  Spot
                </AppText>
              </View>
            </>
          ),
        }}
        component={Spot}
      />
      <Tab.Screen
        name={routes.FUTURES_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                {/* <TabIcon focused={focused} icon={spotIcon} color={colors.buttonBg}/> */}
                <FastImage
                  source={
                    focused
                      ? theme !== "Dark"
                        ? futuresActiveIcon
                        : futuresActiveIcon
                      : futuresIcon
                  }
                  style={{ width: 22, height: 22 }}
                  // tintColor={focused ? colors.li}
                  resizeMode="contain"
                />
                <AppText
                  weight={MEDIUM}
                  type={TEN}
                  style={{ top: 5 }}
                  color={focused ? YELLOW : BLACK}
                >
                  Futures
                </AppText>
              </View>
            </>
          ),
        }}
        component={Futures}
      />
      <Tab.Screen
        name={routes.ACCOUNT_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                <FastImage
                  source={earningIcon}
                  style={{ width: 20, height: 20 }}
                  tintColor={
                    focused
                      ? colors.buttonBg
                      : theme !== "Dark"
                      ? colors.black
                      : colors.white
                  }
                  resizeMode="contain"
                />
                {/* <TabIcon
                  focused={focused}
                  icon={earningIcon}
                  color={colors.buttonBg}
                /> */}
                <AppText
                  weight={MEDIUM}
                  style={{ top: 5 }}
                  type={TEN}
                  color={focused ? YELLOW : BLACK}
                >
                  Staking
                </AppText>
              </View>
            </>
          ),
        }}
        component={Earning}
      />
      <Tab.Screen
        name={routes.EARING_SCREEN}
        options={{
          tabBarLabel: "",
          // tabBarStyle: {backgroundColor: "transparent"},
          tabBarIcon: ({ focused }) => (
            <>
              <View style={{ alignItems: "center", marginTop: 10 }}>
                <FastImage
                  source={wallet_ic}
                  style={{ width: 20, height: 20 }}
                  tintColor={
                    focused
                      ? colors.buttonBg
                      : theme !== "Dark"
                      ? colors.black
                      : colors.white
                  }
                  resizeMode="contain"
                />
                {/* <TabIcon
                  focused={focused}
                  icon={wallet_ic}
                  color={colors.buttonBg}
                /> */}
                <AppText
                  weight={MEDIUM}
                  style={{ top: 5 }}
                  type={TEN}
                  color={focused ? YELLOW : BLACK}
                >
                  Wallet
                </AppText>
              </View>
            </>
          ),
        }}
        component={WalletNew}
      />
    </Tab.Navigator>
  );
}

const RootStackScreen = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen
      name={routes.NAVIGATION_AUTH_LOADING_STACK}
      component={MyAuthLoadingStack}
    />
  </Stack.Navigator>
);

const Navigator = () => {
  return (
    <NavigationContainer
      // theme={DarkTheme}
      ref={(navigationRef) => {
        NavigationService.setTopLevelNavigator(navigationRef);
      }}
    >
      <RootStackScreen />
    </NavigationContainer>
  );
};

export default Navigator;
