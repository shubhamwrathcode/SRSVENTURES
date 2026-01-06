import { useEffect, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { AppSafeAreaView, AppText, BLACK, Button, DISCLAIMTEXT, FOURTEEN, MEDIUM, SEMI_BOLD, SIXTEEN, TEN, TWENTY, WHITE } from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import FastImage from "react-native-fast-image";
import { back_ic, BACK_ICON, bitcoin_ic, moreOption, printIcon, sideIcon } from "../../helper/ImageAssets";
import NavigationService from "../../navigation/NavigationService";
import { colors } from "../../theme/colors";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { getParticularCoinBalance, getUserMainWallet, getWalletType, handleTranferCoin } from "../../actions/walletActions";
import WalletTypeModal from "../../common/WalletTypeModal";
import CoinListModal from "../../common/CoinListModal";
import { BASE_URL } from "../../helper/Constants";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { DEPOSIT_COIN_SCREEN, DEPOSIT_SCREEN, DEPOSIT_WALLET_SCREEN } from "../../navigation/routes";
import DepositWallet from "./DepositWallet";
import TransferModal from "../../common/TransferModal";

const Height = Dimensions.get('window').height;
const Transfer = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const WalletTypes = useAppSelector(state => state.wallet.walletTypes);
  const isLoading = useAppSelector(state => state.auth.isLoading);
  const userWallet = useAppSelector(state => state.wallet.userMainWallet);
  const [coin, setCoin] = useState(userWallet[0]);
  const particularCoinBalance = useAppSelector(state => state.wallet.particularCoinBalance);
  const [fromWallet, setFromWallet] = useState(WalletTypes[0]);
  const [toWallet, setToWallet] = useState(WalletTypes[1]);
  const [modalVisible, setModalVisible] = useState(false);
  const [coinModal, setCoinModal] = useState(false);
  const [visible, setVisible] = useState(false);
 
  const [type, setType] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
      dispatch(getUserMainWallet(fromWallet?.toLowerCase()));
   }, [fromWallet]);

   useEffect(() => {
    let data = {
      fromWallet: fromWallet,
      toWallet: toWallet,
      currencyId: coin?.currency_id
    }
    if (Object.keys(coin)?.length > 0 && fromWallet && fromWallet !== "" && toWallet && toWallet !== ""){
      dispatch(getParticularCoinBalance(data));
    }
   
   }, [coin, fromWallet, toWallet, visible]);

  const handleSelect = (item) => {
    type === "from" ? setFromWallet(item) : setToWallet(item);
    setModalVisible(false);
  };

  const handleSelectCoin = (item) => {
    setCoin(item);
    setCoinModal(false);
  };

  const handleTransfer = () => {
    let data = {
      fromWallet: fromWallet,
      toWallet: toWallet,
      amount: amount,
      currencyId: coin?.currency_id
    }
    dispatch(handleTranferCoin(data, setVisible, setAmount));
  }

  const openModal = (type) => {
    setType(type);
    setModalVisible(true);
  };

  useEffect(() => {
    dispatch(getWalletType());
  }, []);

  const handlePopup = (theme) => {
    setVisible(false);
  };

  console.log(particularCoinBalance, "particularCoinBalance");
  return (
    <AppSafeAreaView style={{backgroundColor: theme !== "Dark" ? '#F3BB2B' : colors.black}}  isfrom>
      <KeyBoardAware  style={{flex:1,marginBottom:"5%"}}>
        {/* <View></View> */}
        <View style={{ paddingHorizontal: 20, backgroundColor: theme !== "Dark" ? '#F3BB2B' : colors.buttonDarkBg, height: Height*0.2}}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={BACK_ICON}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
            </TouchableOpacity>
            
            <TouchableOpacity style={{flexDirection: "row", alignItems: "center", gap: 10}} onPress={() => NavigationService.navigate('Interanl_Trade_History')}>
              <FastImage
                source={printIcon}
                resizeMode="contain"
                style={{ width: 24, height: 20 }}
              />
              {/* <FastImage
                source={moreOption}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              /> */}
            </TouchableOpacity>
          </View>
          <AppText color={theme !== "Dark" ? BLACK : WHITE} weight={SEMI_BOLD} type={TWENTY} style={{marginVertical: 20}}>Transfer</AppText>
          
        </View>
        <View style={{flexDirection: "row", alignItems: "center", position: "relative", top: -50, marginTop: 20, backgroundColor: theme !== "Dark" ? "#EEE8D5" : "#18191D", width: "90%", marginHorizontal: 20, borderRadius: 10, padding: 10, zIndex: 999}}>
            <FastImage source={sideIcon} resizeMode="contain" style={{width: 50, height: 80}}/>
            <View style={{gap: 20}}>
            <TouchableOpacity style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "90%"}} onPress={() => openModal('from')}>
                <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>From</AppText>
                <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>{fromWallet?.toUpperCase()}</AppText>
                
                <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                        width: 15,
                        height: 15,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black  : colors.white}
                  />
               
                
            </TouchableOpacity>
            <TouchableOpacity style={{flexDirection: "row", justifyContent: "space-between",alignItems: "center", width: "90%"}} onPress={() => openModal('to')}>
                <AppText color={BLACK}  weight={MEDIUM} type={FOURTEEN}>To </AppText>
                <AppText color={BLACK}  weight={MEDIUM} type={FOURTEEN}>{toWallet?.toUpperCase()}</AppText>
                
                <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                        width: 15,
                        height: 15,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black  : colors.white}
                  />
                
            </TouchableOpacity>
            </View>
            
            
          </View>
          <TouchableOpacity style={{flexDirection: "row", justifyContent: "space-between", marginHorizontal: 20, borderBottomColor: "#A2A2A2", borderBottomWidth: 0.5, paddingBottom: 15, alignItems: "center"}} onPress={() => setCoinModal(true)}>
            <View  style={{flexDirection: "row", alignItems: "center", gap: 10}}>
              <View style={{borderRadius: 50, overflow: "hidden"}}>
              <FastImage
                source={{uri: BASE_URL+coin?.icon_path}}
                resizeMode="contain"
                style={{ width: 30, height: 30 }}
              />
              </View>
            
              <AppText  color={BLACK} weight={SEMI_BOLD} type={SIXTEEN}>{coin?.short_name}</AppText>
            </View>
           
            <FastImage
                    source={back_ic}
                    resizeMode="contain"
                    style={{
                        width: 15,
                        height: 15,
                      transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                    }}
                    tintColor={theme !== "Dark" ? colors.black  : colors.white}
                  />
                 
          </TouchableOpacity>
          <View style={{marginHorizontal: 20}}>
          <AppText color={BLACK} weight={SEMI_BOLD} type={SIXTEEN} style={{marginVertical: 20}}>Transfer Amount</AppText>
          </View>
          <View style={styles.inputContainer}>
            <TextInput placeholder="Enter the amount" placeholderTextColor={theme !== "Dark" ? '#5E6272' :"#FFFFFF80"} style={{marginLeft: 20,width:'55%', color: theme === "Dark" && "#fff" }} value={amount} onChangeText={(value) => setAmount(value)} keyboardType="numeric" />
            <View style={{flexDirection: "row", gap: 25, alignItems: "center", paddingHorizontal: 20}}>
            <AppText style={{color:theme !== "Dark" ? '#5E6272' :"#FFFFFF80"}} type={FOURTEEN}>{coin?.short_name}</AppText>
            <AppText style={{color: theme !== "Dark" ? '#F3BB2B' : '#F3BB2B'}} type={FOURTEEN} onPress={() => setAmount(String(particularCoinBalance?.fromWallet?.balance) || 0)}>MAX</AppText>
            </View>
           
          </View>
          <View style={{flexDirection: "row", justifyContent: "space-between", margin: 20}}>
            <AppText color={DISCLAIMTEXT}> Available Balance</AppText>
            <AppText color={DISCLAIMTEXT} > {particularCoinBalance?.fromWallet?.balance} {coin?.short_name}</AppText>
          </View>
          {/* <TouchableOpacity style={styles.disView} onPress={() => NavigationService.navigate(DEPOSIT_WALLET_SCREEN)}>
            <AppText style={{color: theme !== "Dark" ? "#5E6272" : colors.disclaimDarText,width:"85%",fontSize:11}} >You do not have any BTC in your Spot Wallet, Please
            deposit first</AppText>
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{
                  width: 15,
                  height: 15,
                transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
              }}
              tintColor={"#5E6272"} />
          </TouchableOpacity> */}
         
      </KeyBoardAware>
          <Button children="Confirm" containerStyle={{margin: 20}} disabled={!fromWallet || !toWallet || !amount || !coin} onPress={handleTransfer}/>
          <WalletTypeModal visible={modalVisible}  onClose={()=> setModalVisible(false)} data={WalletTypes} onSelect={handleSelect} theme={theme}/>
          <CoinListModal visible={coinModal} onClose={()=> setCoinModal(false)} data={userWallet} onSelect={handleSelectCoin} theme={theme}/>
            <TransferModal visible={visible} handleVisiblity={handlePopup} type={'transfer'}/>
            <SpinnerSecond loading={isLoading}/>
    </AppSafeAreaView>
  );
};

export default Transfer;

const styles = StyleSheet.create({
  headerView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20
  },
  inputContainer: {
    backgroundColor:"#CFCFCF33",
    flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 10,
    height: 50,
    justifyContent: "space-between",
    alignItems: "center"
  },
  disView: {
    backgroundColor:"#CFCFCF33",
    flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 10,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical:14
  }
});
