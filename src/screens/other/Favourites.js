import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import FastImage from "react-native-fast-image";
import { useDispatch } from "react-redux";

import { AppText, BLACK, Button } from "../../common";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import { coinActive, coinInActive } from "../../helper/ImageAssets";
import { BASE_URL } from "../../helper/Constants";
import { addToFavorites } from "../../actions/homeActions";
import { useAppSelector } from "../../store/hooks";
import MarketList from "./MarketList";
import { WALLET_SCREEN } from "../../navigation/routes";
import NavigationService from "../../navigation/NavigationService";
import { colors } from "../../theme/colors";

const Favourites = ({ coinPairs, style, from }) => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const favoriteArray = useAppSelector((state) => state.home.favoriteArray);
// console.log(favoriteArray,"favoriteArray");
// console.log(coinPairs?.length,"coinPairs");
// console.log(coinPairs.filter((item) => favoriteArray.includes(item._id)),"coinPairs.filter((item) => favoriteArray.includes(item._id))||[]");

  // ✅ derive favourites (no local useState + useEffect needed)
  const [favouriteCoins,setFavouriteCoins] = React.useState((!favoriteArray || favoriteArray?.length === 0) ? coinPairs.slice(0, 6).map((item) => item._id): favoriteArray);
  
const handleUnselectCoin = (coinId) => {
  if(favouriteCoins.includes(coinId)) {
  
  let filteredItem = favouriteCoins.filter((id) => id !== coinId);
  setFavouriteCoins(filteredItem);
  }else{  
    setFavouriteCoins([...favouriteCoins, coinId]);
  }
};


  const handleNavigate = (item) => {
    NavigationService.navigate(WALLET_SCREEN, { coinDetail: item });
  };

  return (
    <View style={style}>
      {(!favoriteArray || favoriteArray?.length === 0) ? (
        <>
          <FlatList
            data={coinPairs?.slice(0, 6)}
            keyExtractor={(item) => item._id}
            numColumns={2}
            columnWrapperStyle={styles.rawContainer}
            renderItem={({ item }) => (
              <TouchableOpacityView
                style={theme !== "Dark" ? styles.container : styles.containerDark}
                onPress={() => handleUnselectCoin( item._id)}
              >
                <View style={styles.coinInfo}>
                  <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <FastImage
                      source={{ uri: BASE_URL + item.icon_path }}
                      resizeMode="contain"
                      style={{ width: 30, height: 30 }}
                    />
                  </View>
                  <AppText color={BLACK}>
                    {item.base_currency}/{item.quote_currency}
                  </AppText>
                </View>
                <FastImage
                  source={
                    favouriteCoins.includes(item._id)
                      ? coinActive
                      : coinInActive
                  }
                  resizeMode="contain"
                  style={styles.icon}
                  // tintColor={ favouriteCoins.includes(item?._id) ? colors.buttonBg : ""}
                />
              </TouchableOpacityView>
            )}
          />
          <Button
            children="+ Add to Favourites"
            containerStyle={{ marginVertical: 12 }}
            disabled={favouriteCoins.length === 0}
            onPress={() => {
              favouriteCoins.forEach((id) => {
                dispatch(addToFavorites({ pair_id: id }));
              });
            }}
          />
        </>
      ) : (
        <MarketList
          filterData={from === "home" ? (coinPairs.filter((item) => favoriteArray.includes(item._id))||[])?.slice(0, 4) : (coinPairs.filter((item) => favoriteArray.includes(item._id))||[])}
          style={{ height: 260, width: "100%", padding: from === "home" && 0 }}
          onPress={handleNavigate}
        />
      )}
    </View>
  );
};

export default Favourites;

const styles = StyleSheet.create({
  rawContainer: {
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  container: {
    backgroundColor: "#EFEFEF",
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    height: 40,
    borderRadius: 5,
    justifyContent: "space-between",
    marginBottom: 10,
  },
  containerDark: {
    backgroundColor: "#1F1F1F",
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    height: 40,
    borderRadius: 5,
    justifyContent: "space-between",
    marginBottom: 10,
  },
  coinInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 15,
    gap: 10,
  },
  icon: {
    width: 18,
    height: 18,
    marginRight: 15,
  },
});
