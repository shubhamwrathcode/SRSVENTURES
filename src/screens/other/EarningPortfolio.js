import FastImage from "react-native-fast-image";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  EIGHT,
  FOURTEEN,
  NINE,
  SEMI_BOLD,
  SIXTEEN,
  TWELVE,
  TWENTY,
  YELLOW,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import {
  FlatList,
  ImageBackground,
  TouchableOpacity,
  View,
} from "react-native";
import { BACK_ICON, earningPortImage } from "../../helper/ImageAssets";
import { colors } from "../../theme/colors";
import NavigationService from "../../navigation/NavigationService";
import { useAppSelector } from "../../store/hooks";
import { BASE_URL } from "../../helper/Constants";
import { toFixedFive, twoFixedTwo } from "../../helper/utility";

const EarningPortfolio = () => {
  const earningPortfolio = useAppSelector(
    (state) => state.wallet.earningPortfolio
  );


  return (
    <AppSafeAreaView style={{ backgroundColor: "#000000" }}>
      <KeyBoardAware>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 20,
            gap: 20,
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={BACK_ICON}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
              tintColor={colors.white}
            />
          </TouchableOpacity>

          <AppText type={SIXTEEN} weight={SEMI_BOLD} color={BLACK}>
            My Earning Portfolio
          </AppText>
        </View>

        <FlatList
          data={earningPortfolio}
          extraData={(item) => item?._id}
          renderItem={({ item, index }) => {
            return (
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "#FFFFFF66",
                  width: "95%",
                  height: 160,
                  alignSelf: "center",
                  borderRadius: 10,
                  marginTop: 10,
                }}
              >
                <ImageBackground
                  source={earningPortImage}
                  style={{ width: "100%", height: 152 }}
                  resizeMode="contain"
                >
                  <View style={{ padding: 20 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <FastImage
                        source={{ uri: BASE_URL + item?.icon_path }}
                        style={{ width: 30, height: 30 }}
                        resizeMode="contain"
                      />
                      <AppText color={BLACK} type={FOURTEEN} weight={SEMI_BOLD}>
                        {item?.currency}
                      </AppText>
                      <AppText color={BLACK} type={FOURTEEN} weight={SEMI_BOLD}>
                        ({item?.currency_fullname})
                      </AppText>
                    </View>
                    <View
                      style={{
                        marginTop: 15,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View>
                        <AppText type={TWELVE} color={BLACK} weight={SEMI_BOLD}>
                          {toFixedFive(item?.invested_amount)} {item?.currency}
                        </AppText>
                        <AppText type={NINE} color={YELLOW}>
                          Total Subscription Amount
                        </AppText>
                      </View>
                      <View style={{ alignItems: "center" }}>
                        <AppText type={TWELVE} color={BLACK} weight={SEMI_BOLD}>
                          {toFixedFive(item?.running_investment)}{" "}
                          {item?.currency}
                        </AppText>
                        <AppText type={NINE} color={YELLOW}>
                          In-Order Balance
                        </AppText>
                      </View>
                    </View>
                    <View
                      style={{
                        marginTop: 15,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View>
                        <AppText type={TWELVE} color={BLACK} weight={SEMI_BOLD}>
                          {toFixedFive(item?.bonus_remaining)} {item?.currency}
                        </AppText>
                        <AppText type={NINE} color={YELLOW}>
                          Remaining Bonus
                        </AppText>
                      </View>
                      <View style={{ alignItems: "center" }}>
                        <AppText type={TWELVE} color={BLACK} weight={SEMI_BOLD}>
                          {toFixedFive(item?.bonus_given)} {item?.currency}
                        </AppText>
                        <AppText type={NINE} color={YELLOW}>
                          Earned Bonus
                        </AppText>
                      </View>
                    </View>
                  </View>
                </ImageBackground>
              </View>
            );
          }}
          style={{ paddingHorizontal: 10, marginTop: 20, flex: 1 }}
        />
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default EarningPortfolio;
