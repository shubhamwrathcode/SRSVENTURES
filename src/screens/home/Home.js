import React, { useState, useEffect } from "react";
import {
  AppSafeAreaView,
  AppText,
  Button,
  EIGHTEEN,
  ELEVEN,
  Header,
  TWELVE,
  YELLOW,
} from "../../common";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  Linking,
  Alert,
  ImageBackground,
  View,
  StatusBar,
  Dimensions,
} from "react-native";
import HomeSlider from "./HomeSlider";
import CoinSlider from "./CoinSlider";
import HomeMenuBar from "./HomeMenuBar";
import KeyBoardAware from "../../common/KeyboardAware";
import { commonStyles } from "../../theme/commonStyles";
import CoinList from "./CoinList";
import { connect } from "socket.io-client";
import {
  setCoinData,
  setRandom,
  setSocket,
  setSocketLoading,
} from "../../slices/homeSlice";
import {
  appBg,
  loginDarkBg,
  HomeBg,
  verificationImage,
} from "../../helper/ImageAssets";
import { BASE_URL } from "../../helper/Constants";
import {
  getBannerList,
  getCoinList,
  getFavoriteArray,
  getFavorites,
  getNotificationList,
} from "../../actions/homeActions";
import {
  getAdminBankDetails,
  getTradeHistory,
  getUserArbitrageWallet,
  getUserEarningWallet,
  getUserFuturesWallet,
  getUserMainWallet,
  getUserOptionsWallet,
  getUserPortfolio,
  getUserSpotWallet,
  getUserSwapWallet,
  getUserWallet,
  getWalletHistory,
  getWalletType,
} from "../../actions/walletActions";
import { getVersion } from "react-native-device-info";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import HeaderTop from "../../common/HeaderTop";
import FastImage from "react-native-fast-image";
import { KYC_STATUS_SCREEN } from "../../navigation/routes";
import NavigationService from "../../navigation/NavigationService";

const Width = Dimensions.get("window").width;

// Create a socket instance and ensure correct connection options
const socket = connect(BASE_URL, {
  transports: ["websocket"],
  forceNew: true,
  autoConnect: true,
});

const Home = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const loading = useAppSelector((state) => {
    return state.auth.isLoading;
  });
  const userData = useAppSelector((state) => state.auth.userData);
  const { kycVerified } = userData ?? "";
  const [CheckCurrent, setCheckCurrent] = useState(getVersion());
  useEffect(() => {
    // Handle socket connection
    const handleSocketConnect = () => {
      console.log("Connected to socket server");
      dispatch(setSocket(socket));
      dispatch(setRandom(Math.random()));
    };

    socket.on("connect", handleSocketConnect);

    return () => {
      socket.off("connect", handleSocketConnect);
    };
  }, []);

  useEffect(() => {
    // Emit a message to the socket every 5 seconds
    socket.emit("message", { message: "market" });
    const intervalId = setInterval(() => {
      socket.emit("message", { message: "market" });
      // console.log('Emitting message to market');
    }, 5000); // 5000 ms for 5 seconds

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    // Handle incoming socket messages
    const handleSocketMessage = (res) => {
      // console.log(':', res);
      dispatch(setCoinData(res)); // Update Redux state with received data
      dispatch(setSocketLoading(false)); // Change loading state
    };

    socket.on("message", handleSocketMessage);

    return () => {
      socket.off("message", handleSocketMessage); // Cleanup on unmount
    };
  }, []);

  // useEffect(() => {
  //   // Handle socket disconnection
  //   const handleSocketDisconnect = () => {
  //     console.log('Disconnected from socket server');
  //   };

  //   socket.on('disconnect', handleSocketDisconnect);

  //   return () => {
  //     socket.off('disconnect', handleSocketDisconnect); // Cleanup on unmount
  //   };
  // }, []);

  useEffect(() => {
    // Dispatch Redux actions to initialize data
    // dispatch(getBannerList());
    dispatch(getCoinList());
    dispatch(getWalletType());
    dispatch(getUserWallet(""));
    dispatch(getUserMainWallet("main"));
    dispatch(getUserSpotWallet("spot"));
    dispatch(getUserSwapWallet("swap"));
    dispatch(getUserEarningWallet("earning"));
    dispatch(getUserArbitrageWallet("arbitrage"));
    dispatch(getUserFuturesWallet("futures"));
    dispatch(getUserOptionsWallet("options"));
    dispatch(getFavoriteArray());
    // dispatch(getTradeHistory());
    // dispatch(getWalletHistory());
    // dispatch(getFavorites());
    dispatch(getNotificationList());
  }, []);

  // useEffect(() => {
  //   console.log(CheckCurrent,userData?.version, "version");
  //   if(CheckCurrent != userData?.version) {
  //     // InstallAPK();
  //   }
  // }, [userData?.version]);
  const InstallAPK = async () => {
    Alert.alert("Update APK", "Please Update the latest verison.", [
      { text: "Cancel", style: "cancel" },
      { text: "Update", onPress: () => DownloadApk() },
    ]);
  };
  const DownloadApk = () => {
    const apkDownloadUrl = "https://api.fipexchange.com/downloads";
    Linking.openURL(apkDownloadUrl).catch((error) => {
      console.error("Error opening download link:", error);
    });
  };

  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      {/* <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'}/> */}

      {/* <Header isSearch={true}/> */}
      {/* {!useAppSelector((state) => state.home.socketLoading) && ( */}
      <KeyBoardAware style={commonStyles.zeroPadding}>
        {/* <ImageBackground  resizeMode="cover"> */}
        <HeaderTop theme={theme} />
        {(kycVerified === 0 || kycVerified === 3) && (
          <View
            style={{
              backgroundColor: "#1A1A1A",
              marginHorizontal: 20,
              height: 160,
              padding: 10,
              borderRadius: 6,
              marginVertical: 10
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginVertical: 10,
              }}
            >
              <FastImage
                source={verificationImage}
                style={{ width: 70, height: 70 }}
                resizeMode="contain"
              />
              <View style={{ width: "70%" }}>
                <AppText color={YELLOW} type={EIGHTEEN}>
                  Verification
                </AppText>
                <AppText style={{ color: "#FFFFFFB2" }} type={ELEVEN}>
                  Verify your identity to secure your account and unlock
                  trading access.
                </AppText>
              </View>
            </View>
            <Button
            onPress={() => NavigationService.navigate(KYC_STATUS_SCREEN)}
              children="Verify Now"
              containerStyle={{ width: "90%", height: 40, alignSelf: "center" }}
            />
          </View>
        )}
        <HomeMenuBar />
        <HomeSlider theme={theme}/>
        <CoinSlider />
        {/* <View style={{ marginTop: 20 }} /> */}
        <CoinList />
        {/* </ImageBackground> */}
      </KeyBoardAware>
      {/* )} */}
      <SpinnerSecond loading={loading} />
    </AppSafeAreaView>
  );
};

export default Home;
