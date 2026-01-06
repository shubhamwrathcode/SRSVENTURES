import FastImage from "react-native-fast-image";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import {
  back_ic,
  bell_ic,
  bitcoin_ic,
  coinActive,
  coinInActive,
  kyc_due,
} from "../../helper/ImageAssets";
import {
  AppText,
  BLACK,
  Button,
  DISCLAIMTEXT,
  FOURTEEN,
  SEMI_BOLD,
  SIXTEEN,
  THIRTEEN,
  YELLOW,
} from "../../common";
import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import { useState } from "react";
import NavigationService from "../../navigation/NavigationService";
import {
  kyc_Details,
  KYC_STATUS_SCREEN,
  KYC_STEP_ONE_SCREEN,
  KYC_STEP_THREE_SCREEN,
  KYC_STEP_TWO_SCREEN,
  MARKET_SCREEN,
  NOTIFICATION_SCREEN,
} from "../../navigation/routes";
import { FlatList } from "react-native-gesture-handler";
import { BASE_URL } from "../../helper/Constants";
import { useAppSelector } from "../../store/hooks";
import moment from "moment";
import { commonStyles } from "../../theme/commonStyles";
import { checkValue } from "../../helper/utility";

const ListEmptyComponent = () => {
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  return (
    <View style={commonStyles.center}>
      <AppText color={BLACK} weight={SEMI_BOLD}>
        {"No New Notifications"}
      </AppText>
    </View>
  );
};

const HomeCoinList = ({ filterData, activeTabList }) => {
  const theme = useAppSelector(state => state.auth.theme);
  const notificationList = useAppSelector(
    (state) => state.home.notificationList
  );
  // console.log(notificationList, "notificationList");

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacityView
        style={{
          flexDirection: "row",
          gap: 10,
          alignItems: "center",
          marginBottom: 15,
        }}
        onPress={() => NavigationService.navigate(NOTIFICATION_SCREEN)}
      >
        <View
          style={{
            backgroundColor: item?.isSeen ? colors.grey : colors.green,
            width: 10,
            height: 10,
            borderRadius: 50,
          }}
        ></View>
        <View>
          <AppText style={{ color: theme !== "Dark"? "#000000BF": '#F3BB2B'}}>
            {" "}
            {moment(item?.createdAt).format("lll")}{" "}
          </AppText>
          <AppText color={BLACK} weight={SEMI_BOLD}>
            {item?.title}
          </AppText>
        </View>
      </TouchableOpacityView>
    );
  };
  const handleNavigate = () => {
    let tab =
      activeTabList === 0
        ? "Favourite"
        : activeTabList == 1
        ? "Spots"
        : activeTabList == 2 || activeTabList == 3
        ? "Discover"
        : "";
    NavigationService.navigate(MARKET_SCREEN, { tab: tab });
  };
  return (
    <>
      {/* <View style={styles.rawContainer}>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(0)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
            source={ activeTab === 0 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(1)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
            source={ activeTab === 1 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
      </View>
      <View style={styles.rawContainer}>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(2)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
           source={ activeTab === 2 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(3)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
            source={ activeTab === 3 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
      </View>
      <View style={styles.rawContainer}>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(4)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
           source={ activeTab === 4 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
        <TouchableOpacityView
          style={[
            styles.container
          ]}
          onPress={() => setActiveTab(5)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 15,
              gap: 10,
            }}
          >
            <FastImage
              source={bitcoin_ic}
              resizeMode="contain"
              style={{ width: 30, height: 30 }}
            />
            <AppText color={BLACK}>BTC</AppText>
          </View>
          <FastImage
            source={ activeTab === 5 ? coinActive : coinInActive}
            resizeMode="contain"
            style={{ width: 18, height: 18, marginRight: 15 }}
          />
        </TouchableOpacityView>
      </View> */}
      {/* {activeTabList === 0 && <Button
      // onPress={()=>NavigationService.navigate(kyc_Details)}
        children="+ Add to Favourites"
        containerStyle={{ marginVertical: 12 }}
      />} */}

      <TouchableOpacityView
        style={{
          flexDirection: "row",
          alignSelf: "center",
          gap: 0,
          alignItems: "center",
          marginTop: activeTabList !== 0 ? 12 : 0,
          marginBottom: 25
        }}
        onPress={handleNavigate}
      >
        <AppText color={YELLOW} type={SIXTEEN}>
          {`View More`}{" "}
        </AppText>
        <FastImage
          source={back_ic}
          resizeMode="contain"
          style={{
            width: 10,
            height: 10,
            transform: [{ rotateX: "360deg" }, { rotateZ: "180deg" }],
          }}
          tintColor={theme !== "Dark" ? colors.buttonBg: colors.buttonDarkBg}
        />
      </TouchableOpacityView>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginVertical: 10,
         
        }}
      >
        <View style={{ flexDirection: "row", gap: 7, alignItems: "center" }}>
          <FastImage
            source={bell_ic}
            resizeMode="contain"
            style={{ width: 20, height: 20 }}
            tintColor={theme === "Dark"? colors.white :colors.black}
          />
          <AppText color={BLACK} weight={SEMI_BOLD} type={THIRTEEN}>
            Notifications
          </AppText>
        </View>

        <View
          style={{
            flexDirection: "row",
            gap: 0,
            alignItems: "center",
            marginBottom: 7,
          }}
        >
          <AppText
            color={YELLOW}
            type={FOURTEEN}
            onPress={() => NavigationService.navigate(NOTIFICATION_SCREEN)}
          >
            {`More`}{" "}
          </AppText>
          <FastImage
            source={back_ic}
            resizeMode="contain"
            style={{
              width: 8,
              height: 8,
              transform: [{ rotateX: "360deg" }, { rotateZ: "180deg" }],
            }}
            tintColor={theme !== "Dark" ? colors.buttonBg: colors.buttonDarkBg}
          />
        </View>
      </View>
      <View>
        <FlatList
          data={notificationList}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          ListEmptyComponent={ListEmptyComponent}
          contentContainerStyle={commonStyles.flexGrow}
        />
        {/* <View style={{ flexDirection: "row", gap: 10, alignItems: "center",marginBottom:4 }}>
          <View
            style={{
              backgroundColor: colors.grey,
              width: 10,
              height: 10,
              borderRadius: 50,
            }}
          ></View>
          <View>
            <AppText style={{ color: "#000000BF" }}>05-18 04:05</AppText>
            <AppText color={BLACK} weight={SEMI_BOLD}>
              Exclusive Soon Token Savings Promotions Launch
            </AppText>
          </View>
        </View> */}
        {/* <View style={{ flexDirection: "row", gap: 10, alignItems: "center", marginTop: 5,marginBottom:4 }}>
          <View
            style={{
              backgroundColor: colors.grey,
              width: 10,
              height: 10,
              borderRadius: 50,
            }}
          ></View>
          <View>
            <AppText style={{ color: "#000000BF" }}>05-18 04:05</AppText>
            <AppText color={BLACK} weight={SEMI_BOLD}>
              Exclusive Soon Token Savings Promotions Launch
            </AppText>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center", marginTop: 5,marginBottom:4 }}>
          <View
            style={{
              backgroundColor: colors.grey,
              width: 10,
              height: 10,
              borderRadius: 50,
            }}
          ></View>
          <View>
            <AppText style={{ color: "#000000BF" }}>05-18 04:05</AppText>
            <AppText color={BLACK} weight={SEMI_BOLD}>
              Exclusive Soon Token Savings Promotions Launch
            </AppText>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" , marginTop: 5}}>
          <View
            style={{
              backgroundColor: colors.grey,
              width: 10,
              height: 10,
              borderRadius: 50,
            }}
          ></View>
          <View>
            <AppText style={{ color: "#000000BF" }}>05-18 04:05</AppText>
            <AppText color={BLACK} weight={SEMI_BOLD}>
              Exclusive Soon Token Savings Promotions Launch
            </AppText>
          </View>
        </View> */}
      </View>
    </>
  );
};

export default HomeCoinList;

export const styles = StyleSheet.create({
  rawContainer: {
    // flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "47%",
    height: 40,
    borderRadius: 5,
    justifyContent: "space-between",
    backgroundColor: "#EFEFEF",
  },
});
