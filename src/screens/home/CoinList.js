/* eslint-disable react-native/no-inline-styles */
import React, { useMemo, useState } from "react";
import { View, StyleSheet } from "react-native";
import { colors } from "../../theme/colors";
import {
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
} from "../../theme/dimens";
import HomeCoinTabs from "./HomeCoinTabs";
import { useAppSelector } from "../../store/hooks";
import Favourites from "../other/Favourites";
import MarketList from "../other/MarketList";
import HomeCoinList from "./HomeCoinList";
import NavigationService from "../../navigation/NavigationService";
import { WALLET_SCREEN } from "../../navigation/routes";

const CoinList = () => {
  const coinPairs = useAppSelector((state) => state.home.coinPairs);
  const [activeTabList, setActiveTabList] = useState(0);

  const handleTabChange = (tab) => {
    setActiveTabList(tab);
  };

  // ✅ Always derive filtered data based on tab + socket data
  const filterData = useMemo(() => {
    if (!coinPairs || coinPairs.length === 0) return [];

    if (activeTabList === 2) {
      return [...coinPairs]
        .sort((a, b) => b.change_percentage - a.change_percentage)
        .slice(0, 6);
    } else if (activeTabList === 3) {
      return [...coinPairs]
        .sort((a, b) => a.change_percentage - b.change_percentage)
        .slice(0, 6);
    } else {
      return [...coinPairs];
    }
  }, [coinPairs, activeTabList]);

  const handleNavigate = (item) => {
    NavigationService.navigate(WALLET_SCREEN, { coinDetail: item });
  };

  return (
    <View style={[styles.container, { marginBottom: 50 }]}>
      {/* Tab buttons */}
      <HomeCoinTabs activeTab={activeTabList} setActiveTab={handleTabChange} />

      <View style={styles.marketTabContainer} />

      <View style={styles.marketCoinContainer}>
        {/* Show Favourites on tab 0, otherwise MarketList */}
        {activeTabList === 0 ? (
          <Favourites
            coinPairs={filterData}
            onPress={handleNavigate}
            from={"home"}
          />
        ) : (
          <MarketList
            filterData={filterData?.slice(0, 4) || []}
            style={{ height: 260, width: "100%", padding: 0 }}
            onPress={handleNavigate}
          />
        )}

        {/* Full coin list */}
        <HomeCoinList activeTabList={activeTabList} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: universalPaddingHorizontalHigh,
    paddingVertical: universalPaddingHorizontal,
  },
  marketTabContainer: { marginVertical: 10 },
  marketCoinContainer: {},
});

export default CoinList;
