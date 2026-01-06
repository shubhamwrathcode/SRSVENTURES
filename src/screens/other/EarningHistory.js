import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  ELEVEN,
  FOURTEEN,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
  TWENTY,
  WHITE,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { useAppSelector } from "../../store/hooks";
import { BACK_ICON, folder } from "../../helper/ImageAssets";
import FastImage from "react-native-fast-image";
import { useState } from "react";
import { colors } from "../../theme/colors";
import NavigationService from "../../navigation/NavigationService";
import moment from "moment";
import { toFixedFive, twoFixedTwo } from "../../helper/utility";

const EarningHistory = () => {
  const theme = useAppSelector((state) => state.auth.theme);
  const subscribedActivePackages = useAppSelector(
    (state) => state.wallet.subscribedActivePackages
  );
  const subscribedCompletePackages = useAppSelector(
    (state) => state.wallet.subscribedCompletePackages
  );
  const subscribedCancelPackages = useAppSelector(
    (state) => state.wallet.subscribedCancelPackages
  );

  const [activeTab, setActiveTab] = useState("Active");

  let data =
    activeTab === "Active"
      ? subscribedActivePackages
      : activeTab === "Completed"
      ? subscribedCompletePackages
      : subscribedCancelPackages;

  return (
    <AppSafeAreaView style={{ backgroundColor: "#000000" }}>
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        {/* <View
          style={{
            borderWidth: 1,
            borderColor: "#595959",
            marginTop: 50,
            borderRadius: 12,
            margin: 10,
          }}
        > */}
        <View style={{flexDirection: "row", alignItems: "center", gap: 20}}>
        <TouchableOpacity
          style={{ marginVertical: 20 }}
          onPress={() => NavigationService.goBack()}
        >
          <FastImage
            source={BACK_ICON}
            style={{ width: 20, height: 20 }}
            resizeMode="contain"
            tintColor={colors.white}
          />
        </TouchableOpacity>
        <AppText style={{ margin: 10 }} weight={SEMI_BOLD} type={TWENTY}>
          Recent Plans{" "}
        </AppText>
        </View>
        
        
        <View style={styles.mainTabView}>
          <TouchableOpacity
            style={[
              styles.tabView,
              // { borderBottomColor: activeTab === "Active" ? colors.buttonBg :colors.white},
            ]}
            onPress={() => setActiveTab("Active")}
          >
            <AppText
              color={activeTab === "Active" ? YELLOW : BLACK}
              weight={SEMI_BOLD}
              type={SIXTEEN}
            >
              Active
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabView,
              // {
              //    borderBottomColor: activeTab === "Completed" ? colors.buttonBg :colors.white
              // },
            ]}
            onPress={() => setActiveTab("Completed")}
          >
            <AppText
              color={activeTab === "Completed" ? YELLOW : BLACK}
              weight={SEMI_BOLD}
              type={SIXTEEN}
            >
              Completed
            </AppText>
          </TouchableOpacity>
        </View>
        {data?.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ padding: 10 }}>
              <View style={{ minWidth: 500, minHeight: 300 }}>
                <View
                  style={{
                    flexDirection: "row",
                    paddingVertical: 10,
                    borderBottomWidth: 1,
                    borderColor: colors.buttonBg,
                  }}
                >
                  <View style={{ width: 50 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "start" }}>
                      S.No
                    </AppText>
                  </View>
                  
                  <View style={{ flex: 1, width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                      Currency
                    </AppText>
                  </View>
                  <View style={{ width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                     {activeTab === "Active" ? 'Deducted From ' : "Received In"}
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 150 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                      Durations
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 150 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                      Start Date
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 150 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                      Mature Date
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                    Subscription Amount
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                    Bonus Amount	
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                    {activeTab === "Active" ? 'Receivable Amount' : "Received Amount"}
                    </AppText>
                  </View>
                  <View style={{ flex: 1, width: 100 }}>
                    <AppText style={{ fontWeight: "700", textAlign: "center" }}>
                      Status
                    </AppText>
                  </View>
                </View>

                {data?.length > 0 ? (
                  data?.map((item, index) => (
                    <View
                      key={index}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        paddingVertical: 15,
                        // borderBottomWidth: 1,
                        // borderColor: "#eee",
                      }}
                    >
                      <View style={{ width: 50, alignItems: "start" }}>
                        <AppText
                          type={TEN}
                          style={{ width: 50, alignItems: "center" }}
                        >
                          {index + 1}
                        </AppText>
                      </View>

                     

                      <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN}>{item?.currency}</AppText>
                      </View>
                       <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN} color={YELLOW}>{activeTab === "Active" ? item?.wallet_type?.toUpperCase() : item?.credited_wallet_type?.toUpperCase()} Wallet</AppText>
                      </View>
                      <View style={{ width: 150, alignItems: "center" }}>
                        <AppText type={TEN}>{item?.duration_days}Days</AppText>
                      </View>
                      <View style={{ width: 150, alignItems: "center" }}>
                        <AppText type={TEN}>
                          {moment(item.start_date).format("YYYY-MM-DD")}
                        </AppText>
                      </View>
                      <View style={{ width: 150, alignItems: "center" }}>
                        <AppText type={TEN}>
                          {moment(item.end_date).format("YYYY-MM-DD")}
                        </AppText>
                      </View>
                      <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN}>
                          {Number(item.invested_amount.$numberDecimal || 0)}
                        </AppText>
                      </View>
                      <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN} color={YELLOW}>
                        +{toFixedFive(Number(item.expected_return.$numberDecimal - item.invested_amount.$numberDecimal))} 
                        </AppText>
                      </View>
                      <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN}>
                        {Number(item.expected_return.$numberDecimal || 0)}
                        </AppText>
                      </View>
                     
                      <View style={{ width: 100, alignItems: "center" }}>
                        <AppText type={TEN} style={{ color: "#F3BB2B" }}>
                          {item?.status}
                        </AppText>
                      </View>
                    </View>
                  ))
                ) : (
                  <View style={{ marginTop: 50, marginLeft: 50 }}>
                    <FastImage
                      source={folder}
                      resizeMode="contain"
                      style={{ width: 60, height: 60 }}
                    />
                    <AppText>No Data</AppText>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
        ) : (
          <View
            style={{
              minHeight: 400,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <FastImage
              source={folder}
              resizeMode="contain"
              style={{ width: 60, height: 60 }}
            />
            <AppText>No Data</AppText>
          </View>
        )}

        {/* </View> */}
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default EarningHistory;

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
    // paddingHorizontal: 8,
    marginVertical: 10,
    gap: 12,
    // marginHorizontal: 11,
  },

  tabView: {
    // backgroundColor: "#EBEBEB",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    // borderBottomWidth: 1,
    // borderBottomColor: "#D9D9D9",
  },
});
