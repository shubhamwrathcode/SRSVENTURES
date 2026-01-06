import {
  Dimensions,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  DISCLAIMTEXT,
  FOURTEEN,
  MEDIUM,
  NINE,
  RED,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  TWENTY,
  WHITE,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import FastImage from "react-native-fast-image";
import {
  back_ic,
  BACK_ICON,
  bitcoin_ic,
  disclaimerIcon,
  moreOption,
  printIcon,
  sideIcon,
  swap,
  symbol,
  trxIcon,
  usdtIcon,
} from "../../helper/ImageAssets";
import NavigationService from "../../navigation/NavigationService";
import { colors } from "../../theme/colors";
import Checkbox from "../../common/Checkbox";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  getConversionRate,
  getSwapCurrencyList,
  swapCurrency,
} from "../../actions/walletActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import CoinListModal from "../../common/CoinListModal";
import { BASE_URL } from "../../helper/Constants";
import { toFixedEight } from "../../helper/utility";
import TransferModal from "../../common/TransferModal";

const Height = Dimensions.get("window").height;

const ConvertNew = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);

  const swapCurrencyList = useAppSelector(
    (state) => state.wallet.swapCurrencyList
  );
  const swapConversionRate = useAppSelector(
    (state) => state.wallet.swapConversionRate
  );
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  const [coinModal, setCoinModal] = useState(false);
  const [fromCoin, setFromCoin] = useState(null);
  const [toCoin, setToCoin] = useState(null);
  const [isCheck, setIsCheck] = useState(false);

  const [visible, setVisible] = useState(false);
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    dispatch(getSwapCurrencyList());
  }, []);

  useEffect(() => {
    if (swapCurrencyList && swapCurrencyList.length > 1) {
      if (fromCoin) {
        const data = swapCurrencyList?.filter((item)=>item?.currency === fromCoin?.currency)[0] || {}
        setFromCoin(data);
      } else {
        setFromCoin(swapCurrencyList[0]);
      }
     
      setToCoin(!toCoin ? swapCurrencyList[1] : toCoin);
    }
  }, [swapCurrencyList]);

  const openCoinModal = (type) => {
    setType(type);
    setCoinModal(true);
  };

  useEffect(() => {
    dispatch(getConversionRate(fromCoin?.short_name, toCoin?.short_name));
  }, [fromCoin, toCoin]);

  const handleSwap = () => {
    let data = {
      fromWallet: fromCoin?.currency_id,
      toWallet: toCoin?.currency_id,
      amount: +amount,
    };
    dispatch(swapCurrency(data, setVisible, setAmount));
  };

  const handleSelectCoin = (item) => {
    type === "from" ? setFromCoin(item) : setToCoin(item);
    setCoinModal(false);
  };

  const handlePopup = (theme) => {
    setVisible(false);
  };

  console.log(swapConversionRate, "swapConversionRate");
  // console.log(toCoin, "toCoin");

  return (
    <AppSafeAreaView
      style={{ backgroundColor: theme !== "Dark" ? '#F3BB2B' : colors.black }}
      isfrom
    >
      <KeyBoardAware style={{ flex: 1, marginBottom: "5%" }}>
        <View
          style={{
            paddingHorizontal: 20,
            backgroundColor: theme !== "Dark" ? '#F3BB2B' : colors.buttonDarkBg,
            height: Height * 0.2,
          }}
        >
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => NavigationService.goBack()}>
              <FastImage
                source={BACK_ICON}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              onPress={() => NavigationService.navigate("Swap_History")}
            >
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
          <AppText
            color={theme !== "Dark" ? BLACK : WHITE}
            weight={SEMI_BOLD}
            type={TWENTY}
            style={{ marginVertical: 20 }}
          >
            Convert
          </AppText>
        </View>
        {/* <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            position: "relative",
            top: -50,
            marginTop: 20,
            backgroundColor: theme !== "Dark" ? "#EEE8D5" : "#18191D",
            width: "90%",
            marginHorizontal: 20,
            borderRadius: 10,
            padding: 10,
            zIndex: 999,
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <FastImage
              source={sideIcon}
              resizeMode="contain"
              style={{ width: 40, height: 80 }}
            />
            <View
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                height: 60,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                From
                </AppText>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                  To
                </AppText>
              </View>
            </View>
            <View
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                height: 60,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={usdtIcon}
                  resizeMode="contain"
                  style={{
                    width: 22,
                    height: 22,
                  }}
                />
                <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                  TRX
                </AppText>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={bitcoin_ic}
                  resizeMode="contain"
                  style={{
                    width: 22,
                    height: 22,
                  }}
                />
                <AppText color={BLACK} weight={SEMI_BOLD} type={FOURTEEN}>
                  BTC
                </AppText>
              </View>
            </View>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <View
              style={{
                justifyContent: "space-between",
                alignItems: "center",
                height: 60,
              }}
            >
              <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{
                  width: 10,
                  height: 10,
                  transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                }}
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
              <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{
                  width: 10,
                  height: 10,
                  transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                }}
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </View>
            <FastImage
              source={symbol}
              resizeMode="contain"
              style={{ width: 25, height: 25 }}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </View>
        </View> */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            position: "relative",
            top: -50,
            marginTop: 20,
            backgroundColor: theme !== "Dark" ? "#EEE8D5" : "#18191D",
            width: "90%",
            marginHorizontal: 20,
            borderRadius: 10,
            padding: 10,
            zIndex: 999,
          }}
        >
          <FastImage
            source={sideIcon}
            resizeMode="contain"
            style={{ width: 50, height: 80 }}
          />
          <View style={{ gap: 20 }}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                width: "90%",
              }}
              onPress={() => openCoinModal("from")}
            >
              <View style={{ flexDirection: "row", gap: 20 }}>
                <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>
                  From
                </AppText>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
                >
                  <View style={{borderRadius: 50, overflow: "hidden"}}>
                  <FastImage
                    source={{ uri: BASE_URL + fromCoin?.icon_path }}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                  </View>
                  
                  <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>
                    {fromCoin?.short_name}
                  </AppText>
                </View>
              </View>

              <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{
                  width: 15,
                  height: 15,
                  transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                }}
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                width: "90%",
              }}
              onPress={() => openCoinModal("to")}
            >
              <View style={{ flexDirection: "row", gap: 20 }}>
                <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>
                  To
                </AppText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 5,
                    marginLeft: 16,
                  }}
                >
                  <View style={{borderRadius: 50, overflow: "hidden"}}>
                  <FastImage
                    source={{ uri: BASE_URL + toCoin?.icon_path }}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                  </View>
                  
                  <AppText color={BLACK} weight={MEDIUM} type={FOURTEEN}>
                    {toCoin?.short_name}
                  </AppText>
                </View>
              </View>

              <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{
                  width: 15,
                  height: 15,
                  transform: [{ rotateX: "180deg" }, { rotateZ: "3.2rad" }],
                }}
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ marginHorizontal: 20 }}>
          <AppText
            color={theme !== "Dark" ? DISCLAIMTEXT : BLACK}
            type={FOURTEEN}
            style={{ marginVertical: 10 }}
          >
            Enter the amount
          </AppText>
        </View>
        {/* <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter the amount"
            placeholderTextColor={theme !== "Dark" ? "#5E6272" : "#FFFFFF80"}
            style={{ marginLeft: 20 }}
          />
          <View
            style={{
              flexDirection: "row",
              gap: 40,
              alignItems: "center",
              paddingHorizontal: 20,
            }}
          >
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
              type={FOURTEEN}
            >
              {fromCoin?.short_name}
            </AppText>
            <AppText
              style={{ color: theme !== "Dark" ? '#F3BB2B' : "#F3BB2B" }}
              type={FOURTEEN}
            >
              MAX
            </AppText>
          </View>
        </View> */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter the amount"
            placeholderTextColor={theme !== "Dark" ? "#5E6272" : "#FFFFFF80"}
            style={{
              marginLeft: 20,
              width: "55%",
              color: theme === "Dark" && "#fff",
            }}
            value={amount}
            onChangeText={(value) => setAmount(value)}
            keyboardType="numeric"
          />
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              paddingHorizontal: 20,
            }}
          >
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
              type={FOURTEEN}
            >
              {fromCoin?.short_name}
            </AppText>
            <AppText
              style={{ color: theme !== "Dark" ? '#F3BB2B' : "#F3BB2B" }}
              type={FOURTEEN}
              onPress={() => setAmount(String(fromCoin?.balance) || 0)}
            >
              MAX
            </AppText>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            margin: 20,
          }}
        >
          <AppText color={theme !== "Dark" ? DISCLAIMTEXT : BLACK}>
            {" "}
            Available Balance
          </AppText>
          <AppText color={DISCLAIMTEXT}>
            {" "}
            {/* 0.0000000USDT */}
            {fromCoin?.balance} {fromCoin?.short_name}
          </AppText>
        </View>
        <View style={styles.disView}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText color={BLACK}>Conversion rate</AppText>
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
            >
              1 {swapConversionRate?.from}{" "}
              {toFixedEight(swapConversionRate?.rate || 0)} {toCoin?.short_name}
            </AppText>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText color={BLACK}>Will get</AppText>
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
            >
              {toFixedEight(amount * swapConversionRate?.rate || 0)}{" "}
              {toCoin?.short_name}
            </AppText>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText color={BLACK}>Maximun Amount</AppText>
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
            >
              {fromCoin?.maxSwapping} {fromCoin?.short_name}
            </AppText>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText color={BLACK}>Minimum Amount</AppText>
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
            >
              {fromCoin?.minSwapping} {fromCoin?.short_name}
            </AppText>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText color={BLACK}>Swapping fee</AppText>
            <AppText
              style={{ color: theme !== "Dark" ? "#5E6272" : "#FFFFFF80" }}
            >
              {fromCoin?.swappingFee} {fromCoin?.short_name}
            </AppText>
          </View>
        </View>
        {(swapConversionRate?.rate || 0) <= 0 && (
          <AppText color={RED} style={{ marginHorizontal: 20 }}>
            *Conversion rate not found for this pair
          </AppText>
        )}
        {/* <View style={{marginHorizontal: 20}}> */}
        <View
          style={{
            backgroundColor: theme !== "Dark" ? "#D7D7D7" : "#18191D",
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
            marginTop: 20,
            // width: "90%",
            marginHorizontal: 15,
            padding: 10,
            height: 70,
            borderRadius: 15,
          }}
        >
          <FastImage
            source={disclaimerIcon}
            style={{ width: 20, height: 20 }}
            resizeMode="contain"
          />
          <AppText
            type={NINE}
            style={{ color: theme === "Dark" && "#B1B1B1", width: "90%" }}
          >
            The final conversion amount will be calculated at the current
            available market rate at the time of execution. The actual value may
            differ slightly from the rate displayed here due to market
            fluctuations.
          </AppText>
        </View>
        {/* <View
          style={{
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
            marginTop: 20,
            width: "90%",
            paddingHorizontal: 15,
          }}
        >
          <FastImage source={disclaimerIcon}/>
          <Checkbox
            style={{ width: 20, height: 20, borderRadius: 7 }}
            theme={theme}
            value={isCheck}
            onPress={setIsCheck}
          />
          <AppText type={TEN}>
          The final conversion amount will be calculated at the current available market rate at the time of execution. The actual value may differ slightly from the rate displayed here due to market fluctuations.
          </AppText>
        </View> */}

        {/* </View> */}
      </KeyBoardAware>
      <Button
        children={
          amount > fromCoin?.balance ? "Insufficient Balance" : "Confirm"
        }
        containerStyle={{ margin: 20 }}
        disabled={
          amount > fromCoin?.balance ||
          amount * (swapConversionRate?.rate || 0) <= 0
        }
        onPress={handleSwap}
      />
      <CoinListModal
        visible={coinModal}
        onClose={() => setCoinModal(false)}
        data={swapCurrencyList}
        onSelect={handleSelectCoin}
        theme={theme}
      />
      <SpinnerSecond loading={isLoading} />
      <TransferModal
        visible={visible}
        handleVisiblity={handlePopup}
        type={"swap"}
      />
    </AppSafeAreaView>
  );
};

export default ConvertNew;

const styles = StyleSheet.create({
  headerView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  inputContainer: {
    backgroundColor: "#CFCFCF33",
    flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 10,
    height: 50,
    justifyContent: "space-between",
    alignItems: "center",
  },
  disView: {
    backgroundColor: "#CFCFCF33",
    // flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 10,
    gap: 20,
    // justifyContent: "space-between",
    // alignItems: "center",
    padding: 20,
  },
});
