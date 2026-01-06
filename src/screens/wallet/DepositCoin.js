import { StyleSheet, View, TouchableOpacity, FlatList } from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  DISCLAIMTEXT,
  EIGHT,
  FOURTEEN,
  Input,
  NINE,
  PictureModal,
  SECOND,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  TWELVE,
  TWENTY,
  WHITESHADOW,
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
  doneIcon,
  graphIcon,
  moonIcon,
  moreOption,
  printIcon,
  qrCodeIcon,
  rectangleIcon,
  uploadIcon,
} from "../../helper/ImageAssets";
import NavigationService from "../../navigation/NavigationService";
import FastImage from "react-native-fast-image";
import ImageCropPicker from "react-native-image-crop-picker";
import { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";
import { BASE_URL } from "../../helper/Constants";
import { useDispatch, useSelector } from "react-redux";
import {
  depositInr,
  generateAddress,
  verifyDeposit,
} from "../../actions/walletActions";
import { useAppSelector } from "../../store/hooks";
import QRCode from "react-native-qrcode-svg";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { setLoading } from "../../slices/authSlice";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import { showError } from "../../helper/logger";
import { borderWidth } from "../../theme/dimens";
import { colors } from "../../theme/colors";
import MoreInfoModal from "../../common/MoreInfoModal";
import { setWalletAddress } from "../../slices/walletSlice";
import { copyText, shortenAddress } from "../../helper/utility";

const DepositCoin = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  let item = route?.params?.data;
  const theme = useAppSelector(state => state.auth.theme);
  const walletAddress = useAppSelector((state) => {
    return state.wallet.walletAddress;
  });
  const [network, setNetwork] = useState("");
  const [amount, setAmount] = useState("");
  const [transNumber, setTransNumber] = useState("");
  const [transImage, setTransImage] = useState();
  const [isVisible, setIsVisible] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  console.log(item, "item");

  // useEffect()

  const handleGenerateAddress = () => {
    let data = {
      generate: true,
      chain: network,
    };
    dispatch(generateAddress(data));
  };

  const handleDepositFiatCoin = () => {
    var formData = new FormData();
    formData.append("amount", amount);
    formData.append("deposit_slip", transImage);
    formData.append("transaction_number", transNumber);
    formData.append("currency_id", item?._id);
    dispatch(depositInr(formData));
  };

  const completeDeposit = async () => {
    dispatch(setLoading(true));
    await new Promise((resolve) => {
      setTimeout(() => {
        let data = {
          status: "checkPayment",
          chain: network,
          currency_id: item?._id,
        };
        dispatch(verifyDeposit(data));
        resolve();
      }, 10000);
    });
    dispatch(setLoading(false));
  };

  const onPressCamera = () => {
    ImageCropPicker.openCamera({
      multiple: false,
      mediaType: "photo",
      cropping: true,
      compressImageQuality: 1,
    })
      .then((image) => {
        if (
          image?.size < 2000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "trans_image" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setTransImage(tempphoto);
        } else {
          setTransImage("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 2MB are supported"
          );
          return;
        }
      })

      .catch((error) => {
        console.log(error);
      });
  };
  const onPressGallery = () => {
    ImageCropPicker.openPicker({
      multiple: false,
      mediaType: "photo",
      cropping: true,
      compressImageQuality: 1,
    })
      .then((image) => {
        if (
          image?.size < 2000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "pan_image" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setTransImage(tempphoto);
        } else {
          setTransImage("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 2MB are supported"
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleNetwork = (item) => {
    setNetwork(item);
    let data = {
      generate: false,
      chain: item,
    };
    dispatch(generateAddress(data));
  };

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
            Deposit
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
          {item?.currency_type === "fiat" ? (
            <View style={[styles.networkView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
              <AppText type={SIXTEEN} weight={SEMI_BOLD}>
                Account Details:
              </AppText>
              <View style={[styles.networkView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    // alignItems: "center",
                    marginTop: 10,
                    width: "100%"
                  }}
                >
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD} type={TWELVE}>
                      Holder Name :{" "}
                    </AppText>
                  </View>
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD} type={TWELVE}>
                    {item?.bank_details?.account_holder_name}{" "}
                    </AppText>
                  </View>
                  {/* <AppText weight={SEMI_BOLD} style={{ width: 115 }}>
                    {item?.bank_details?.account_holder_name}{" "}
                  </AppText> */}
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    width: "100%",
                  }}
                >
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD} type={TWELVE}>
                      Account Number :{" "}
                    </AppText>
                  </View>
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD}>
                      {item?.bank_details?.account_number}{" "}
                    </AppText>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    width: "100%",
                  }}
                >
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD} type={TWELVE}>
                      Bank Name :{" "}
                    </AppText>
                  </View>
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD}>
                      {item?.bank_details?.bank_name}{" "}
                    </AppText>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    width: "100%",
                  }}
                >
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD} type={TWELVE}>
                      Country :{" "}
                    </AppText>
                  </View>
                  <View style={{ width: "50%" }}>
                    <AppText weight={SEMI_BOLD}>
                      {item?.bank_details?.country}{" "}
                    </AppText>
                  </View>
                </View>

                {item?.bank_details?.ifsc_code && (
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                      width: "100%",
                    }}
                  >
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                        IFSC Code :{" "}
                      </AppText>
                    </View>
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD}>
                        {item?.bank_details?.ifsc_code}{" "}
                      </AppText>
                    </View>
                  </View>
                )}
                {item?.bank_details?.iban && (
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                      width: "100%",
                    }}
                  >
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                        IBAN :{" "}
                      </AppText>
                    </View>
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                        {item?.bank_details?.iban}{" "}
                      </AppText>
                    </View>

                    {/* <AppText weight={SEMI_BOLD} type={TWELVE}>
                      IBAN :{" "}
                    </AppText> */}
                    {/* <AppText weight={SEMI_BOLD}>
                      {item?.bank_details?.iban}{" "}
                    </AppText> */}
                  </View>
                )}
                {item?.bank_details?.swift_code && (
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                      width: "100%",
                    }}
                  >
                     <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                      SWIFT Code :{" "}
                      </AppText>
                    </View>
                   
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                      {item?.bank_details?.swift_code}{" "}
                      </AppText>
                    </View>
                    {/* <AppText weight={SEMI_BOLD}>
                      {item?.bank_details?.swift_code}{" "}
                    </AppText> */}
                  </View>
                )}
                {item?.bank_details?.aba_routing_number && (
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                      width: "100%",
                    }}
                  >
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                      ABA Routing Number :{" "}
                      </AppText>
                    </View>
                    <View style={{ width: "50%" }}>
                      <AppText weight={SEMI_BOLD} type={TWELVE}>
                      {item?.bank_details?.aba_routing_number}{" "}
                      </AppText>
                    </View>
                   
                  </View>
                )}
              </View>

              <View>
                <Input
                  placeholder="Enter Amount"
                  keyboardType="numeric"
                  value={amount}
                  onChangeText={(value) => setAmount(value)}
                />
                <Input
                  placeholder="Enter Transaction Number"
                  // keyboardType="numeric"
                  value={transNumber}
                  onChangeText={(value) => setTransNumber(value)}
                />
                <TouchableOpacityView
                  onPress={() => setIsVisible(true)}
                  style={styles.fileContainer}
                >
                  <FastImage
                    source={transImage ? doneIcon : uploadIcon}
                    style={styles.uploadIcon}
                    resizeMode="contain"
                  />
                  <AppText color={BLACK}>
                    {transImage ? "File uploaded" : "Upload Item File*"}
                  </AppText>
                </TouchableOpacityView>
                <Button
                  children="Deposit"
                  containerStyle={{ marginVertical: 10 }}
                  disabled={!amount || !transImage || !transNumber}
                  onPress={handleDepositFiatCoin}
                />
                <AppText
                  style={{ marginVertical: 10, color: '#F3BB2B' }}
                  type={TEN}
                >
                  {
                    "*Deposit Confirmation will take minimum 2 hours after you submit the data "
                  }
                </AppText>
              </View>
            </View>
          ) : (
            <>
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
                      onPress={() => handleNetwork(item)}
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
                        color={network === item ? YELLOW : theme !== "Dark" ? BLACK : WHITESHADOW}
                      >
                        {item}
                      </AppText>
                    </TouchableOpacity>
                  )}
                />
                {network && (
                  <View
                    style={{
                      backgroundColor: theme !== "Dark" ? "#D7D7D7" : "#18191D",
                      flexDirection: "row",
                      padding: 10,
                      borderRadius: 5,
                      gap: 5,
                      marginTop: 10,
                      alignItems: "center",
                    }}
                  >
                    <FastImage
                      source={disclaimerIcon}
                      style={{ width: 20, height: 20 }}
                      resizeMode="contain"
                    />
                    <AppText type={NINE} style={{ marginRight: 10, color: theme === "Dark" && "#B1B1B1" }}>
                      Make Sure you also selected the same{" "}
                      <AppText style={{ color: "#DE7520" }} type={NINE}>
                        {item?.short_name}-{network}
                      </AppText>{" "}
                      network on the platform where you are withdrawing funds
                      for this deposit Otherwise you ‘II Iose your assets.
                    </AppText>
                  </View>
                )}
              </View>
              {!network ? (
                <AppText
                  style={{ marginVertical: 10, color: '#F3BB2B' }}
                  type={TEN}
                  weight={SEMI_BOLD}
                >
                  {"*Please select network to get Deposit Address"}
                </AppText>
              ) : !walletAddress ? (
                <Button
                  children="Generate Address"
                  onPress={handleGenerateAddress}
                  containerStyle={{
                    width: "80%",
                    marginTop: 20,
                    alignSelf: "center",
                  }}
                />
              ) : (
                <View style={[styles.addressView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
                  <AppText type={SIXTEEN} weight={SEMI_BOLD}>
                    Deposit Address
                  </AppText>
                  <View
                    style={{
                      marginVertical: 10,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <QRCode
                      value={walletAddress}
                      size={50}
                      logoBackgroundColor="white"
                    />
                    {/* <FastImage
                  source={qrCodeIcon}
                  style={{ width: 60, height: 60 }}
                  resizeMode="contain"
                /> */}
                    <View style={{ gap: 10 }}>
                      <AppText>Address</AppText>
                      <TouchableOpacity
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 10,
                        }}
                        onPress={() => copyText(walletAddress)}
                      >
                        <AppText style={{ color: theme !== "Dark" ? "#575555" : "#FFFFFF80" }} type={TEN}>
                          {shortenAddress(walletAddress)}
                        </AppText>
                        <FastImage
                          source={copyIcon}
                          style={{ width: 10, height: 10 }}
                          resizeMode="contain"
                          tintColor={theme !== "Dark" ? "#575555" : "#FFFFFF80"}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <AppText
                    style={{ marginVertical: 10 }}
                    onPress={() => setShowInfo(true)}
                  >
                    {"More Details >"}
                  </AppText>
                  <Button
                    children="Transfer Completed"
                    containerStyle={{ width: "50%" }}
                    titleStyle={{ fontSize: 12 }}
                    onPress={completeDeposit}
                  />
                  <AppText
                    style={{ marginVertical: 10, color:  theme !== "Dark" ? '#F3BB2B' : '#F3BB2B' }}
                    type={TEN}
                  >
                    {
                      "Click here once you have completed the payment on your end"
                    }
                  </AppText>
                </View>
              )}
            </>
          )}
        </View>
        <PictureModal
          isVisible={isVisible}
          onBackButtonPress={() => setIsVisible(false)}
          onPressGallery={() => {
            onPressGallery();
          }}
          onPressCamera={() => {
            onPressCamera();
          }}
        />
        <MoreInfoModal
          visible={showInfo}
          onClose={() => setShowInfo(false)}
          item={item}
          theme={theme}
          network={network}
        />
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default DepositCoin;

const styles = StyleSheet.create({
  headerView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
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
  networkView: {
    borderWidth: 1,
    // borderColor: "#D4D4D4",
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  chainView: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    overflow: "hidden",
  },
  addressView: {
    borderWidth: 1,
    // borderColor: "#D4D4D4",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  fileContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 150,
    borderWidth: borderWidth,
    borderColor: colors.buttonBg,
    borderStyle: "dashed",
    borderRadius: 10,
    marginTop: 20,
  },
  uploadIcon: {
    height: 50,
    width: 50,
  },
});
