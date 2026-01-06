import { StyleSheet, View, TextInput,  TouchableOpacity, FlatList} from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  DISCLAIMTEXT,
  EIGHT,
  EIGHTEEN,
  Input,
  NINE,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  TWENTY,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import {
  loginDarkBg,
  back_ic,
  BACK_ICON,
  bitcoinIcon,
  copyIcon,
  disclaimerIcon,
  moonIcon,
  moreOption,
  printIcon,
  qrCodeIcon,
  rectangleIcon,
  searchIcon,
} from "../../helper/ImageAssets";
import NavigationService from "../../navigation/NavigationService";
import FastImage from "react-native-fast-image";
import { colors } from "../../theme/colors";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRoute } from "@react-navigation/native";
import { BASE_URL } from "../../helper/Constants";
import { SETTING_SCREEN_New, SETTINGS_SCREEN, WITHDRAW_SCREEN } from "../../navigation/routes";
import { useAppSelector } from "../../store/hooks";

const WithdrawWallet = () => {
  const route = useRoute();
  const theme = useAppSelector(state => state.auth.theme);
  let item = route?.params?.data;
  console.log(item, "item");
  const [network, setNetwork] = useState("");
  const [withdrawAddress, setWithdrawAddress] = useState("");
  const [isValidWalletAddress, setIsValidWalletAddress] = useState(true);
  const userData = useAppSelector((state) => state.auth.userData);

  const { emailId } = userData ?? "";

  const handleWithdrawalAddress = (value) => {
    const address = value;
    setWithdrawAddress(address);
    let isValid = false;
    let regexPattern = /^$/;

    if (network === "BEP20" || network === "ERC20" || network === "POLYGON") {
      regexPattern = /^0x[a-fA-F0-9]{40}$/;
    } else if (network === "TRC20") {
      regexPattern = /^T[a-zA-Z0-9]{33}$/;
    }



    isValid = regexPattern.test(address);

    if (!isValid && address.length > 0) {
      setIsValidWalletAddress(false)
    } else {
      setIsValidWalletAddress(true)
    }
  }
  return (
    <AppSafeAreaView style={{ backgroundColor: "#0A0A0A" }}>
      <KeyBoardAware>
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => NavigationService.goBack()}>
              <FastImage
                source={BACK_ICON}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
                tintColor={theme === 'Dark'? colors.white : colors.black}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              onPress={() => NavigationService.navigate("Wallet_History")}
            >
              <FastImage
                source={printIcon}
                resizeMode="contain"
                style={{ width: 24, height: 20 }}
                tintColor={theme === 'Dark'? colors.white : colors.black}
              />
              {/* <FastImage
                source={moreOption}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              /> */}
            </TouchableOpacity>
          </View>
          <AppText
            color={BLACK}
            weight={SEMI_BOLD}
            type={TWENTY}
            style={{ marginVertical: 20 }}
          >
            Withdraw
          </AppText>
          <View style={[styles.nameView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
             <View style={{borderRadius: 50, overflow: "hidden"}}>
                    <FastImage
                      source={{ uri: BASE_URL + item?.icon_path }}
                      style={{ width: 40, height: 40 }}
                      resizeMode="cover"
                    />
                    </View>
              <AppText weight={SEMI_BOLD} type={SIXTEEN}>
                {item?.short_name}
              </AppText>
              <AppText>{item?.name}</AppText>
            </View>
            {/* <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{
                width: 15,
                height: 15,
                transform: [{ rotateX: "180deg" }, { rotateZ: "1.5rad" }],
              }}
              tintColor={colors.black}
            /> */}
          </View>
          <View style={[styles.networkView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
                <AppText type={SIXTEEN} weight={SEMI_BOLD}>
                  Select network
                </AppText>
                <FlatList
                  data={item?.chain}
                  keyExtractor={(item, index) => index.toString()}
                  numColumns={4}
                  columnWrapperStyle={{
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    marginTop: 8,
                    gap: 5,
                    alignItems: "center",
                  }}
                  // contentContainerStyle={styles.chainView}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.chainView,
                        {
                          borderColor: network === item ? theme !== "Dark" ?  "#F3BB2B" : colors.buttonDarkBg : theme !== "Dark" ? "#D4D4D4" : "#595959",
                        },
                      ]}
                      onPress={() => setNetwork(item)}
                    >
                      {network === item && (
                        <FastImage
                          source={moonIcon}
                          style={{
                            height: 20,
                            width: 20,
                            position: "absolute",
                            right: -2,
                            top: -1,
                          }}
                          resizeMode="contain"
                          tintColor={theme !== "Dark" ? colors.buttonBg : colors.buttonDarkBg}
                        />
                      )}
                      <AppText
                        weight={SEMI_BOLD}
                        color={network === item ? YELLOW : BLACK}
                      >
                        {item}
                      </AppText>
                    </TouchableOpacity>
                  )}
                />
                
              </View>
         <AppText style={{marginVertical: 20}} type={EIGHTEEN} weight={SEMI_BOLD}>Withdraw To</AppText>
         {/* <Input placeholder="BEP20"> */}
         <View style={{height: 55, width: "100%", backgroundColor: colors.inputBackground, justifyContent: "center", borderRadius: 8, paddingHorizontal: 20}}>
          <AppText style={{color: theme === "Dark" ? colors.white : "#5E6272", fontSize: 14}}>{network ? network: 'Select Network'}</AppText>
         </View>
         <View
              style={{
                marginVertical: 10,
                flexDirection: "row",
                backgroundColor: theme !== "Dark" ? "#D7D7D7" : "#18191D",
                borderRadius: 5,
                padding: 15,
                alignItems: "center",
                gap: 10
              }}
            >
              <FastImage
                source={disclaimerIcon}
                style={{ width: 20, height: 20 }}
                resizeMode="contain"
              />
              {/* <AppText color={DISCLAIMTEXT} style={{ textAlign: "center" }} type={EIGHT}>
                Make Sure you also selected the same <AppText weight={SEMI_BOLD} type={EIGHT} style={{color: "#DE7520"}}>USDT-TRC20</AppText> network on the
                platform where you are withdrawing funds for this deposit
                Otherwise you ‘II Iose your assets.
              </AppText> */}
              <View  style={{ paddingHorizontal: 10}} >
              <AppText weight={SEMI_BOLD} type={NINE} style={{color: "#DE7520"}}>Please enter valid wallet address for the selected network!</AppText>
              <AppText  color={DISCLAIMTEXT} type={NINE} style={{ marginRight: 10, color: theme === "Dark" && "#B1B1B1" }}>The network you selected is <AppText style={{ color: "#DE7520" }} type={NINE}>{network}</AppText>, please ensure that the withdrawal address supports the BEP20 network. You will potentially lose your assets if the chosen plateform does not support refunds of wrongfully deposited assets.</AppText>
              </View>
              
            </View>
            <Input placeholder="Enter Wallet Address" value={withdrawAddress} onChangeText={(value) => handleWithdrawalAddress(value)}/>
            {!isValidWalletAddress &&  <AppText weight={SEMI_BOLD} type={TEN} style={{color: "#DE7520", marginTop: 5}}>Invalid wallet address for the selected network!</AppText>}
            {!emailId && <AppText weight={SEMI_BOLD} type={TEN} style={{color: "#DE7520", marginTop: 5}} onPress={() => NavigationService.navigate(SETTING_SCREEN_New)}>Please Update Email ID first &gt;</AppText>}
            <Button children="Next" containerStyle={{marginVertical: 15}} 
            disabled={!network || !withdrawAddress || !isValidWalletAddress || !emailId}
             onPress={() => NavigationService.navigate(WITHDRAW_SCREEN, {walletDetail: {
              walletDetail: item,
              chain: network,
              address: withdrawAddress
             }})}/>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default WithdrawWallet;

const styles = StyleSheet.create({
  headerView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  searchView: {
    flexDirection: "row",
    // justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00000033",
    width: "100%",
    borderRadius: 10,
    height: 58,
    marginRight:10
  },
  networkView: {
    borderWidth: 1,
    // borderColor: "#D4D4D4",
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
  },
  chainView: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    overflow: "hidden"
  },
  addressView: {
    borderWidth: 1,
    borderColor: "#D4D4D4",
    padding: 12,
    borderRadius: 10,
    marginTop: 10
  },
  nameView: {
    borderWidth: 1,
    // borderColor: "#D4D4D4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // padding: 20,
    padding: 15,
    borderRadius: 10,
    // gap: 10
  },
});
