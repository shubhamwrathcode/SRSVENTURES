import FastImage from "react-native-fast-image";
import {
  AppText,
  BLACK,
  ELEVEN,
  FIFTEEN,
  SEMI_BOLD,
} from "../../common";
import { listingIcon } from "../../helper/ImageAssets";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import CoinSlider from "../home/CoinSlider";
import { useMemo, useState } from "react";
import MarketList from "./MarketList";
import { useAppSelector } from "../../store/hooks";
import NavigationService from "../../navigation/NavigationService";
import { WALLET_SCREEN } from "../../navigation/routes";

const SpotMarket = ({ coinPairs }) => {
  const theme = useAppSelector((state) => state.auth.theme);
  const [activeTab, setActiveTab] = useState("ALL");

  // ✅ Derived data instead of setState
  const filterData = useMemo(() => {
    if (!coinPairs) return [];
    if (activeTab === "ALL") return coinPairs;
    return coinPairs.filter((item) => item.quote_currency === activeTab);
  }, [coinPairs, activeTab]);

  const handleNavigate = (item) => {
    NavigationService.navigate(WALLET_SCREEN, { coinDetail: item });
  };

  const getTabStyle = (tab) => ({
    backgroundColor:
      activeTab === tab
        ? "#F3BB2B"
        : theme !== "Dark"
        ? "#EBEBEB"
        : "#18191DB2",
  });

  // ✅ Unique quote currencies sorted alphabetically
  const uniqueQuoteCurrencies = [
    ...new Set(coinPairs.map((item) => item.quote_currency)),
  ].sort();

  return (
    <>
      {/* Header */}
      <View
        style={{
          marginVertical: 20,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          paddingLeft: 16,
        }}
      >
        <FastImage
          source={listingIcon}
          resizeMode="contain"
          style={{ width: 22, height: 22 }}
        />
        <AppText color={BLACK} type={FIFTEEN} weight={SEMI_BOLD}>
          New listed
        </AppText>
      </View>

      <CoinSlider hide={true} />

      {/* Tabs + List */}
      <View style={{ marginTop: 10 }}>
        <View style={styles.mainTabView}>
          {/* ALL tab (always first) */}
          <TouchableOpacity
            key="ALL"
            style={[styles.tabView, getTabStyle("ALL")]}
            onPress={() => setActiveTab("ALL")}
          >
            <AppText color={BLACK} weight={SEMI_BOLD} type={ELEVEN}>
              ALL
            </AppText>
          </TouchableOpacity>

          {/* Dynamic tabs (alphabetical) */}
          {uniqueQuoteCurrencies?.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabView, getTabStyle(tab)]}
              onPress={() => setActiveTab(tab)}
            >
              <AppText color={BLACK} weight={SEMI_BOLD} type={ELEVEN}>
                {tab}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>

        <MarketList filterData={filterData} onPress={handleNavigate} />
      </View>
    </>
  );
};

export default SpotMarket;

const styles = StyleSheet.create({
  mainTabView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 16,
    marginBottom: 10,
    gap: 12,
    flexWrap: "wrap", // ✅ handles overflow gracefully
  },
  tabView: {
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
