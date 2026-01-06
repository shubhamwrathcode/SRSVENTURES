import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  DISCLAIMTEXT,
  FIFTEEN,
  FOURTEEN,
  SEMI_BOLD,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import WalletHeader from "./WalletHeader";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  appBg,
  loginDarkBg,
  back_ic,
  eye_close_icon,
  eye_open_icon,
  linkIcon,
  externalLinkIcon,
} from "../../helper/ImageAssets";
import FastImage from "react-native-fast-image";
import { colors } from "../../theme/colors";
import WalletMenu from "./WalletMenu";
import WalletList from "./WalletList";
import NavigationService from "../../navigation/NavigationService";
import { useDispatch } from "react-redux";
import {
  getUserArbitrageWallet,
  getUserEarningWallet,
  getUserFuturesWallet,
  getUserMainWallet,
  getUserOptionsWallet,
  getUserPortfolio,
  getUserPortfolioArbitrage,
  getUserPortfolioEarning,
  getUserPortfolioFutures,
  getUserPortfolioMain,
  getUserPortfolioOptions,
  getUserPortfolioSpot,
  getUserPortfolioSwap,
  getUserSpotWallet,
  getUserSwapWallet,
  getUserWallet,
} from "../../actions/walletActions";
import { useAppSelector } from "../../store/hooks";
import { getUserBankDetails } from "../../actions/accountActions";
import { toFixedFive } from "../../helper/utility";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { CURRENCY_PREFERENCE_SCREEN } from "../../navigation/routes";
import RBSheet from "react-native-raw-bottom-sheet";
import DepositSheet from "../../common/DepositSheet";
import WithdrawSheet from "../../common/WithdrawSheet";
import { useFocusEffect } from "@react-navigation/native";

const WalletNew = () => {
  const dispatch = useDispatch();
  const depsoitSheet = useRef(null);
  const withdrawSheet = useRef(null);
  const theme = useAppSelector((state) => state.auth.theme);
  const walletBalance = useAppSelector((state) => {
    return state.wallet.walletBalance;
  });
  const walletBalanceMain = useAppSelector((state) => {
    return state.wallet.walletBalanceMain;
  });
  const walletBalanceSpot = useAppSelector((state) => {
    return state.wallet.walletBalanceSpot;
  });
  const walletBalanceSwap = useAppSelector((state) => {
    return state.wallet.walletBalanceSwap;
  });
  const walletBalanceEarning = useAppSelector((state) => {
    return state.wallet.walletBalanceEarning;
  });
  const walletBalanceArbitrage = useAppSelector((state) => {
    return state.wallet.walletBalanceArbitrage;
  });
  const walletBalanceFutures = useAppSelector((state) => {
    return state.wallet.walletBalanceFutures;
  });
  const walletBalanceOptions = useAppSelector((state) => {
    return state.wallet.walletBalanceOptions;
  });
  const userWallet = useAppSelector((state) => {
    return state.wallet.userWallet;
  });
  const userMainWallet = useAppSelector((state) => {
    return state.wallet.userMainWallet;
  });
  const userSpotWallet = useAppSelector((state) => {
    return state.wallet.userSpotWallet;
  });
  const userSwapWallet = useAppSelector((state) => {
    return state.wallet.userSwapWallet;
  });
  const userEarningWallet = useAppSelector((state) => {
    return state.wallet.userEarningWallet;
  });
  const userArbitrageWallet = useAppSelector((state) => {
    return state.wallet.userArbitrageWallet;
  });
  const userFuturesWallet = useAppSelector((state) => {
    return state.wallet.userFuturesWallet;
  });
  const userOptionsWallet = useAppSelector((state) => {
    return state.wallet.userOptionsWallet;
  });
  const [activeTab, setActiveTab] = useState("Overview");
  const [showBalance, setShowBalance] = useState(false);

  const handleSheetOpen = () => {
    depsoitSheet.current?.open();
  };
  const handleWSheetOpen = () => {
    withdrawSheet.current?.open();
  };

  useFocusEffect(
    useCallback(() => {
      dispatch(getUserPortfolio(""));
      dispatch(getUserPortfolioMain("main"));
      dispatch(getUserPortfolioSpot("spot"));
      dispatch(getUserPortfolioSwap("swap"));
      dispatch(getUserPortfolioEarning("earning"));
      dispatch(getUserPortfolioArbitrage("arbitrage"));
      dispatch(getUserPortfolioFutures("futures"));
      dispatch(getUserPortfolioOptions("options"));
      // dispatch(getUserBankDetails());
      dispatch(getUserWallet(""));
      dispatch(getUserMainWallet("main"));
      dispatch(getUserSpotWallet("spot"));
      dispatch(getUserSwapWallet("swap"));
      dispatch(getUserEarningWallet("earning"));
      dispatch(getUserArbitrageWallet("arbitrage"));
      dispatch(getUserFuturesWallet("futures"));    
      dispatch(getUserOptionsWallet("options"));

      // optional cleanup when unfocused
      return () => {
        console.log("Screen unfocused, cleanup if needed");
      };
    }, [dispatch, activeTab]) // keep dispatch in dependency
  );

  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      <KeyBoardAware>
        {/* <ImageBackground
          // source={theme !== "Dark"?  appBg : loginDarkBg}
          resizeMode="cover"
          // style={{ marginTop: 8 }}
        > */}
        <WalletHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          theme={theme}
        />
        <View style={{ marginVertical: 20, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <AppText color={BLACK} weight={SEMI_BOLD}>
              {activeTab === "Overview"
                ? "Total Equity"
                : activeTab === "Main"
                ? "Estimated Main Wallet Assets"
                : activeTab === "Spot"
                ? "Estimated Spot Wallet Assets"
                : activeTab === "Swap"
                ? "Estimated Swap Wallet Assets"
                : activeTab === "Earning"
                ? "Estimated Earning Wallet"
                : // activeTab === "Arbitrage"
                  // ? "Estimated Fiptrade Wallet Assets"
                  // :
                  activeTab === "Futures"
                  ? "Estimated Futures Wallet Assets"
                  : activeTab === "Options"
                  ? "Estimated Options Wallet Assets"
                  :
                  ""}
            </AppText>
            {/* <AppText color={DISCLAIMTEXT}>{` (USDT)`}</AppText> */}
            {/* <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{
                  width: 12,
                  height: 12,
                  transform: [{ rotateX: "180deg" }, { rotateZ: "1.6rad" }],
                }}
                tintColor={colors.disclaimText}
              /> */}
            <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
              <FastImage
                source={showBalance ? eye_close_icon : eye_open_icon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
                tintColor={
                  theme !== "Dark"
                    ? colors.disclaimText
                    : colors.disclaimDarText
                }
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <AppText
              type={FIFTEEN}
              weight={SEMI_BOLD}
              style={{ marginTop: 10 }}
            >
              {showBalance
                ? toFixedFive(
                    activeTab === "Overview"
                      ? walletBalance?.currencyPrice
                      : activeTab === "Main"
                      ? walletBalanceMain?.currencyPrice
                      : activeTab === "Spot"
                      ? walletBalanceSpot?.currencyPrice
                      : activeTab === "Swap"
                      ? walletBalanceSwap?.currencyPrice
                      : activeTab === "Earning"
                      ? walletBalanceEarning?.currencyPrice
                      : activeTab === "Futures"
                      ? walletBalanceFutures?.currencyPrice
                      : activeTab === "Options"
                      ? walletBalanceOptions?.currencyPrice
                      : walletBalanceArbitrage?.currencyPrice
                      
                  )
                : "********"}{" "}
              <AppText
                color={DISCLAIMTEXT}
                onPress={() =>
                  NavigationService.navigate(CURRENCY_PREFERENCE_SCREEN)
                }
              >
                {walletBalance?.Currency || 0}{" "}
                <FastImage
                  source={externalLinkIcon}
                  resizeMode="contain"
                  style={{ width: 10, height: 10 }}
                  tintColor={theme === "Dark" ? colors.white : colors.black}
                />
              </AppText>
            </AppText>
            <AppText
              // type={}
              weight={SEMI_BOLD}
              style={{ marginTop: 10 }}
            >
              {showBalance
                ? toFixedFive(
                    activeTab === "Overview"
                      ? walletBalance?.dollarPrice || 0
                      : activeTab === "Main"
                      ? walletBalanceMain?.dollarPrice || 0
                      : activeTab === "Spot"
                      ? walletBalanceSpot?.dollarPrice || 0
                      : activeTab === "Swap"
                      ? walletBalanceSwap?.dollarPrice || 0
                      : activeTab === "Earning"
                      ? walletBalanceEarning?.dollarPrice || 0
                      : activeTab === "Futures"
                      ? walletBalanceFutures?.dollarPrice || 0
                      : activeTab === "Options"
                      ? walletBalanceOptions?.dollarPrice || 0
                      : 0
                  )
                : "********"}{" "}
              <AppText color={DISCLAIMTEXT}>{"USDT"}</AppText>
            </AppText>
          </View>
        </View>
        <WalletMenu
          theme={theme}
          onDeposit={handleSheetOpen}
          onWithdraw={handleWSheetOpen}
        />
        <View style={{ marginVertical: 20, paddingHorizontal: 20 }}>
          {activeTab === "Overview" && (
            <>
              <AppText color={BLACK} weight={SEMI_BOLD} type={FIFTEEN}>
                Portfolio
              </AppText>
              <View style={{ marginTop: 10 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Main")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Main Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceMain?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Spot")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Spot Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceSpot?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Swap")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Swap Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceSwap?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Earning")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Earning Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceEarning?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Futures")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Futures Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceFutures?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    flexDirection: "row",
                    borderWidth: 1,
                    borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959",
                    borderRadius: 10,
                    padding: 15,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    backgroundColor:
                      theme !== "Dark" ? colors.offWhite : "#18191DB2",
                  }}
                  onPress={() => setActiveTab("Options")}
                >
                  <View>
                    <AppText
                      style={{
                        color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                        fontWeight: SEMI_BOLD,
                        marginBottom: 5,
                      }}
                      type={FOURTEEN}
                    >
                      Options Wallet
                    </AppText>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                        {toFixedFive(walletBalanceOptions?.currencyPrice) || 0}
                      </AppText>
                      <AppText color={BLACK}>{walletBalance?.Currency}</AppText>
                    </View>
                  </View>
                  <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                      width: 20,
                      height: 20,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black : colors.white}
                  />
                </TouchableOpacity>
                {/* <TouchableOpacity
                     style={{
                      flexDirection: "row",
                      borderWidth: 1,
                      borderColor:  theme !== "Dark" ? "#D4D4D4" : '#595959',
                      borderRadius: 10,
                      padding: 15,
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                      backgroundColor: theme !== "Dark" ? colors.offWhite : "#18191DB2",
                    }}
                    onPress={() => setActiveTab("Arbitrage")}
                  >
                    <View>
                      <AppText
                        style={{
                          color: theme !== "Dark" ? "#404040" : "#A8A7A7",
                          fontWeight: SEMI_BOLD,
                          marginBottom: 5,
                        }}
                        type={FOURTEEN}
                      >
                        Fiptrade Wallet
                      </AppText>

                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 5,
                        }}
                      >
                        <AppText
                          color={BLACK}
                          weight={SEMI_BOLD}
                          type={FOURTEEN}
                        >
                          {toFixedFive(walletBalanceArbitrage?.currencyPrice) || 0}
                        </AppText>
                        <AppText color={BLACK}>
                          {walletBalance?.Currency}
                        </AppText>
                      </View>
                    </View>
                    <FastImage
                      source={back_ic}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                        transform: [
                          { rotateX: "180deg" },
                          { rotateZ: "3.2rad" },
                        ],
                      }}
                      tintColor={theme !== "Dark" ? colors.black  :colors.white}
                    />
                  </TouchableOpacity> */}
              </View>
            </>
          )}

          <WalletList
            userWallet={
              activeTab === "Overview"
                ? userWallet
                : activeTab === "Main"
                ? userMainWallet
                : activeTab === "Spot"
                ? userSpotWallet
                : activeTab === "Swap"
                ? userSwapWallet
                : activeTab === "Earning"
                ? userEarningWallet
                : activeTab === "Futures"
                ? userFuturesWallet
                : activeTab === "Options"
                ? userOptionsWallet
                : ""
            }
            onSheetOpen={handleSheetOpen}
            theme={theme}
          />
        </View>
        {/* </ImageBackground> */}
      </KeyBoardAware>
      <RBSheet
        ref={depsoitSheet}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={250}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#18191D",
            height: 250,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <DepositSheet theme={theme} />
      </RBSheet>
      <RBSheet
        ref={withdrawSheet}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={260}
        animationType="fade"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#18191D",
            height: 250,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <WithdrawSheet theme={theme} />
      </RBSheet>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default WalletNew;
