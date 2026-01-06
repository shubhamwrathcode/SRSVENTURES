import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  SEMI_BOLD,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import FastImage from "react-native-fast-image";
import {
  appBg,
  loginDarkBg,
  bitcoin_ic,
  coinActive,
  memeXtext,
  searchIcon,
} from "../../helper/ImageAssets";
import { colors } from "../../theme/colors";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import MarketHeader from "./MarketHeader";
import { useCallback, useContext, useEffect, useState } from "react";
import Favourites from "./Favourites";
import SpotMarket from "./SpotMarket";
import DiscoverMarket from "./DiscoverMarket";
import Memex from "./Memex";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { universalPaddingHorizontal } from "../../theme/dimens";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { getMemeList } from "../../actions/homeActions";
import { SocketContext } from "../../SocketProvider";

const Market = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const coinPairs = useAppSelector((state) => state.home.coinPairs);
  const [activeTab, setActiveTab] = useState("Favourite");
  // const { startEmit } = useContext(SocketContext);
  useEffect(()=>{
    if(route?.params?.tab){
      setActiveTab(route?.params?.tab)
    }
  },[route?.params?.tab]);

  // useFocusEffect(
  //   useCallback(() => {
  //     startEmit(1000); // Spot → 1 sec

  //     return () => {
  //       startEmit(3000); // Exit → back to 3 sec
  //     };
  //   }, [startEmit])
  // );

  console.log(route?.params?.tab,activeTab, "route?.params?.tab");
  
  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      <KeyBoardAware>
        <MarketHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === "Favourite" ? (
          <Favourites coinPairs={coinPairs} style={{paddingHorizontal: universalPaddingHorizontal, marginTop: 20}}/>
        ) : activeTab === "Spots" ? (
          <SpotMarket coinPairs={coinPairs}/>
        ) : activeTab === "Discover" ? (
          <DiscoverMarket coinPairs={coinPairs}/>
        ) :  activeTab === "MemeX" ? (
            <Memex />
        ): ""}
      </KeyBoardAware>
      {/* <SpinnerSecond /> */}
    </AppSafeAreaView>
  );
};

export default Market;
