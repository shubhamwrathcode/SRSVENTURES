import {
  ScrollView,
  StyleSheet,
  Text,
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
  EIGHT,
  EIGHTEEN,
  ELEVEN,
  FOURTEEN,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  TWELVE,
  TWENTY,
  TWENTY_FOUR,
  WHITE,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import FastImage from "react-native-fast-image";
import {
  loginDarkBg,
  folder,
  satIcon,
  searchIcon,
  eye_close_icon,
  eye_open_icon,
  earningAsset1,
  earnAsset2,
  upIcon,
  downIcon,
  back_ic,
  BACK_ICON,
} from "../../helper/ImageAssets";
import { useEffect, useState } from "react";
import EarningMain from "./EarningMain";
import EarningDashboard from "./EarningDashboard";
import EarningBalance from "./EarningBalance";
import LinearGradient from "react-native-linear-gradient";
import {
  getEarningPortfolio,
  getPackageList,
  getSubscribedPackageList,
  getUserPayList,
  getUserPortfolio,
} from "../../actions/walletActions";
import { setPackageList } from "../../slices/walletSlice";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../../store/hooks";
import EarningModal from "../../common/BuyPackageModal";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { colors } from "../../theme/colors";
import moment from "moment";
import { BASE_URL } from "../../helper/Constants";
import Accordion from "react-native-collapsible/Accordion";
import NavigationService from "../../navigation/NavigationService";
import Carousel from "react-native-reanimated-carousel";
import { Screen } from "../../theme/dimens";
import CustomDots from "../home/CustomDots";

const baseOptions = {
  vertical: false,
  width: Screen.Width - 60,
  height: 400,
};

const Earning = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const packageList = useAppSelector((state) => state.wallet.packageList);
  // const earningPortfolio = useAppSelector(
  //   (state) => state.wallet.earningPortfolio
  // );
  const subscribedActivePackages = useAppSelector(
    (state) => state.wallet.subscribedActivePackages
  );
  const subscribedCompletePackages = useAppSelector(
    (state) => state.wallet.subscribedCompletePackages
  );
  const subscribedCancelPackages = useAppSelector(
    (state) => state.wallet.subscribedCancelPackages
  );
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  // const [active, setActive] = useState(1);

  const [activeSections, setActiveSections] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [list, setList] = useState([]);
  const [value, setValue] = useState("");


  useEffect(() => {
    dispatch(getPackageList());
    dispatch(getUserPayList());
    dispatch(getEarningPortfolio());
    dispatch(getSubscribedPackageList());
  }, []);

  useEffect(() => {
    getData();
  }, [value, packageList]);

  const getData = () => {
    if (value === "") {
      setList(packageList);
    } else {
      let filterData = packageList?.filter((data) => {
        return (
          data?.currency?.toLowerCase().indexOf(value?.toLowerCase()) >
            -1
        );
      });
      setList(filterData);
    }
  };



  const _updateSections = (_activeSections) => {
    setActiveSections(_activeSections);
  };

  const renderItem = ({ item, index }) => {
    return (
      <View
        style={{
          borderWidth: 1,
          borderColor: "#302F2F",
          width: "100%",
          height: 350,
          marginVertical: 30,
          borderRadius: 18,
        }}
      >
        <View
          style={{
            borderRadius: 50,
            overflow: "hidden",
            alignSelf: "center",
            marginTop: 20,
          }}
        >
          <FastImage
            source={{ uri: BASE_URL + item?.icon_path }}
            style={{ width: 60, height: 60 }}
            resizeMode="contain"
          />
        </View>
        <View
          style={{
            alignSelf: "center",
            marginTop: 20,
            alignItems: "center",
          }}
        >
          <AppText weight={SEMI_BOLD} type={TWENTY} color={BLACK}>
            {item?.currency}
          </AppText>
          <AppText weight={SEMI_BOLD} type={TWENTY} color={DISCLAIMTEXT}>
            ({item?.currency_fullname})
          </AppText>
        </View>
        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 30,
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <View>
            <AppText type={TWELVE} color={DISCLAIMTEXT}>
              APR
            </AppText>
            <AppText type={EIGHTEEN} color={BLACK} weight={SEMI_BOLD}>
              {item?.max_return_percentage} %
            </AppText>
          </View>
          <View>
            <AppText type={TWELVE} color={DISCLAIMTEXT}>
              Duration
            </AppText>
            <AppText type={EIGHTEEN} color={BLACK} weight={SEMI_BOLD}>
              {item?.max_duration_days} Days
            </AppText>
          </View>
        </View>
        <Button
          children="Subscribe"
          containerStyle={{ marginTop: 40, marginHorizontal: 20 }}
          onPress={() =>
            NavigationService.navigate("BuyPackage", {
              data: item,
            })
          }
        />
      </View>
    );
  };

  const _renderHeader = (section, index, isActive) => {
    return (
      <View
        style={{
          backgroundColor: "#121212",
          padding: 20,
          borderRadius: 10,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <FastImage
            source={{ uri: BASE_URL + section?.icon_path }}
            style={{ width: 30, height: 30 }}
            resizeMode="contain"
          />
          <AppText type={SIXTEEN} color={BLACK} weight={SEMI_BOLD}>
            {section?.currency}
          </AppText>
        </View>
        <FastImage
          source={back_ic}
          resizeMode="contain"
          style={{
            width: 20,
            height: 20,
            transform: `rotateX(${isActive ? 45 : 180}deg) rotateZ(${
              isActive ? 1.5 : 1.5
            }rad)`,
          }}
          tintColor={"#616161"}
        />
      </View>
    );
  };
  const _renderContent = (section, index, isActive) => {
    return (
      <TouchableOpacity
        style={{
          backgroundColor: "#1A1A1A",
          paddingHorizontal: 20,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
        onPress={() =>
          NavigationService.navigate("BuyPackage", {
            data: section,
          })
        }
      >
        <View
          style={{
            marginVertical: 20,
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <View>
            <AppText type={TWELVE} color={DISCLAIMTEXT}>
              APR
            </AppText>
            <AppText type={EIGHTEEN} color={BLACK} weight={SEMI_BOLD}>
              {section?.max_return_percentage} %
            </AppText>
          </View>
          <View>
            <AppText type={TWELVE} color={DISCLAIMTEXT}>
              Duration
            </AppText>
            <AppText type={EIGHTEEN} color={BLACK} weight={SEMI_BOLD}>
              {section?.max_duration_days} Days
            </AppText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // let data =
  //   activeTab === "Active"
  //     ? subscribedActivePackages
  //     : activeTab === "Completed"
  //     ? subscribedCompletePackages
  //     : subscribedCancelPackages;

  return (
    <AppSafeAreaView style={{ backgroundColor: "#000000", paddingBottom: 20 }}>
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        {/* <View
          style={[
            styles.mainView,
            { borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959" },
          ]}
        > */}
        {/* <View
            style={[
              styles.tabMainView,
              { borderColor: theme !== "Dark" ? '#F3BB2B' : "#F3BB2B" },
            ]}
          >
            <View
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabScrollContainer}
            >
              <TouchableOpacity
                style={{ marginRight: 6 }}
                onPress={() => setActive(1)}
              >
                <AppText
                  type={TWELVE}
                  style={
                    active == 1
                      ? {
                          borderBottomColor:
                            theme !== "Dark" ? '#F3BB2B' : "#F3BB2B",
                          borderBottomWidth: 1,
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: theme !== "Dark" ? '#F3BB2B' : "#F3BB2B",
                        }
                      : {
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: theme === "Dark" && "#5A5A5A",
                        }
                  }
                >
                  Plans
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginRight: 6 }}
                onPress={() => setActive(2)}
              >
                <AppText
                  type={TWELVE}
                  style={
                    active == 2
                      ? {
                          borderBottomColor:
                            theme !== "Dark" ? '#F3BB2B' : "#F3BB2B",
                          borderBottomWidth: 1,
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: theme !== "Dark" ? '#F3BB2B' : "#F3BB2B",
                        }
                      : {
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: theme === "Dark" && "#5A5A5A",
                        }
                  }
                >
                  Payout History
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity style={{}} onPress={() => setActive(4)}>
                <AppText
                  type={TWELVE}
                  style={
                    active == 4
                      ? {
                          borderBottomColor: colors.buttonBg,
                          borderBottomWidth: 1,
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: colors.buttonBg,
                        }
                      : {
                          paddingBottom: 5,
                          fontWeight: "700",
                          color: theme === "Dark" && "#5A5A5A",
                        }
                  }
                >
                  Earning Dashboard
                </AppText>
              </TouchableOpacity>
            </View>
          </View> */}
        {/* {active == 1 ? (
            <EarningMain packageList={packageList} theme={theme} />
          ) : active == 2 ? (
            <EarningBalance theme={theme} />
          ) : active == 3 ? (
            <>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={{ padding: 10 }}>
                  <View style={{ minWidth: 400 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        paddingVertical: 10,
                        borderBottomWidth: 1,
                        borderColor: "#ccc",
                      }}
                    >
                      <View style={{ width: 150 }}>
                        <AppText
                          style={{ fontWeight: "700", textAlign: "start" }}
                        >
                          CURRENCY
                        </AppText>
                      </View>
                      <View style={{ width: 150 }}>
                        <AppText
                          style={{ fontWeight: "700", textAlign: "start" }}
                        >
                          BALANCE
                        </AppText>
                      </View>
                      <View style={{ flex: 1, width: 100 }}>
                        <AppText
                          style={{ fontWeight: "700", textAlign: "start" }}
                        >
                          ACTION
                        </AppText>
                      </View>
                    </View>

                    {[1, 2, 3, 4, 5].map((_, index) => (
                      <View
                        key={index}
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          paddingVertical: 15,
                          borderBottomWidth: 1,
                          borderColor: "#eee",
                        }}
                      >
                        <View style={{ width: 150, alignItems: "start" }}>
                          <View
                            style={{
                              flexDirection: "row",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            <FastImage
                              source={satIcon}
                              style={{ width: 17, height: 17 }}
                              resizeMode="contain"
                            />
                            <AppText type={ELEVEN} weight={SEMI_BOLD}>
                              1000SATS
                            </AppText>
                          </View>
                          <AppText type={TEN}>1000*SATS (Ordinals)</AppText>
                        </View>

                        <View style={{ width: 150, alignItems: "start" }}>
                          <AppText type={ELEVEN}>0.00000000</AppText>
                          <AppText type={TEN}>≈ ₹ 0.00000000</AppText>
                        </View>

                        <View
                          style={{ flexDirection: "row", gap: 10, flex: 1 }}
                        >
                          <LinearGradient
                            colors={[
                              "#E90526",
                              "#E90526",
                              "#F52534",
                              "#FC393D",
                              "#FF4040",
                            ]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{
                              borderRadius: 10,
                              paddingHorizontal: 10,
                              paddingVertical: 6,
                            }}
                          >
                            <AppText type={TEN} color={WHITE}>
                              Withdraw
                            </AppText>
                          </LinearGradient>
                          <LinearGradient
                            colors={[
                              "#FFE10B",
                              "#FFE631",
                              "#FFEA51",
                              "#FFEC65",
                              "#FFED6C",
                            ]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{
                              backgroundColor: "#FFE631",
                              borderRadius: 10,
                              paddingHorizontal: 10,
                              paddingVertical: 6,
                            }}
                          >
                            <AppText type={EIGHT}>Wallet Transfer</AppText>
                          </LinearGradient>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              </ScrollView>
            </>
          ) : (
            <EarningDashboard
              theme={theme}
              earningPortfolio={earningPortfolio}
            />
          )} */}
        {/* </View> */}

        <View>
          <View
            style={{
              marginTop: 20,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <AppText type={SIXTEEN} weight={SEMI_BOLD} color={BLACK} style={{paddingLeft: 10}}>
                Staking Plans
              </AppText>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
            >
              <TouchableOpacity
                onPress={() => NavigationService.navigate("EarningPortfolio")}
              >
                <FastImage
                  source={earningAsset1}
                  resizeMode="contain"
                  style={{ width: 25, height: 25 }}
                  tintColor={colors.white}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => NavigationService.navigate("EarningHistory")}
              >
                <FastImage
                  source={earnAsset2}
                  resizeMode="contain"
                  style={{ width: 22, height: 22 }}
                  tintColor={colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* <AppText
            type={TWENTY_FOUR}
            color={BLACK}
            style={{ marginVertical: 10 }}
          >
            {showBalance ? `0.00` : "******"}
          </AppText> */}

          {/* <View
            style={{ justifyContent: "space-between", flexDirection: "row" }}
          >
            <View style={{ justifyContent: "center" }}>
              <AppText color={DISCLAIMTEXT}>Total Interest Earned</AppText>
              <AppText type={FOURTEEN}>$00</AppText>
            </View>
            <View style={{ justifyContent: "center" }}>
              <AppText color={DISCLAIMTEXT}>Remaining Bonus</AppText>
              <AppText type={FOURTEEN}>$00</AppText>
            </View>
          </View> */}

          <Carousel
            {...baseOptions}
            data={packageList}
            renderItem={renderItem}
            onSnapToItem={(index) => setActiveIndex(index)}
            autoPlay={true}
            pagingEnabled={true}
            autoPlayInterval={2500}
          />

          <View style={styles.dotContainer}>
            {packageList?.map((data, index) => {
              return (
                <CustomDots
                  key={data?._id}
                  index={index}
                  activeIndex={activeIndex}
                />
              );
            })}
          </View>

          <View>
            {/* <AppText color={YELLOW} style={{ textDecorationLine: "underline" }}>
              All
            </AppText> */}
            <View
              style={{
                marginVertical: 20,
                backgroundColor: "#1A1A1A",
                borderWidth: 0.5,
                borderColor: "#FFFFFF33",
                height: 40,
                borderRadius: 50,
                alignItems: "center",
                paddingHorizontal: 20,
                flexDirection: "row",
                gap: 20,
              }}
            >
              <FastImage
                source={searchIcon}
                resizeMode="contain"
                style={{ width: 15, height: 15 }}
                tintColor={"#595757"}
              />
              <TextInput
                value={value}
                onChangeText={(val) => setValue(val)}
                placeholder="Search Coin"
                onSubmitEditing={getData}
                placeholderTextColor={"#787878"}
                style={{ height: 40, color: colors.white }}
              />
            </View>

            <Accordion
              sections={list}
              activeSections={activeSections}
              renderHeader={_renderHeader}
              renderContent={_renderContent}
              onChange={_updateSections}
              underlayColor={colors.transparent}
              containerStyle={{ gap: 10 }}
            />
          </View>
        </View>
      </KeyBoardAware>
      <SpinnerSecond loading={isLoading} />
    </AppSafeAreaView>
  );
};

export default Earning;

const styles = StyleSheet.create({
  mainView: {
    borderWidth: 1,
    margin: 10,
    borderRadius: 18,
    padding: 10,
    paddingHorizontal: 14,
    // backgroundColor: "red"
    // height: "50%"
  },
  tabMainView: {
    borderWidth: 1,
    // borderColor: "white",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    padding: 5,
    borderRadius: 4,
    alignItems: "center",
    paddingHorizontal: 10,
  },
  searchView: {
    flexDirection: "row",
    // justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00000033",
    width: "34%",
    borderRadius: 30,
    height: 35,
    padding: 0,
  },
  tabScrollContainer: {
    flexDirection: "row",
    // backgroundColor: "red",
    width: "100%",
    // alignItems: "center",
    gap: 10,
    justifyContent: "space-evenly",
    // gap:10
  },
  mainTabView: {
    flexDirection: "row",
    // justifyContent: "space-around",
    alignItems: "center",
    width: "80%",
    // paddingLeft: 10,
    paddingHorizontal: 8,
    marginVertical: 10,
    gap: 12,
    marginHorizontal: 11,
  },

  tabView: {
    // backgroundColor: "#EBEBEB",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  dotContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
});
