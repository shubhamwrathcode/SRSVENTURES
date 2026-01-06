import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  AppText,
  BLACK,
  DISCLAIMTEXT,
  EIGHT,
  ELEVEN,
  FOURTEEN,
  GREEN,
  MEDIUM,
  NORMAL,
  RED,
  SEMI_BOLD,
  TEN,
  TWELVE,
} from "../../common";
import FastImage from "react-native-fast-image";
import { bitcoin_ic, starFillIcon, starIcon } from "../../helper/ImageAssets";
import { useAppSelector } from "../../store/hooks";
import { BASE_URL } from "../../helper/Constants";
import { toFixedFive, toFixedFour, toFixedThree } from "../../helper/utility";
import { useState } from "react";
import { colors } from "../../theme/colors";
import { addToFavorites } from "../../actions/homeActions";
import { useDispatch } from "react-redux";

const MarketList = ({ filterData, style, onPress }) => {
  const dispatch = useDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const favoriteArray = useAppSelector((state) => state.home.favoriteArray);

  const handleAddFav = (id) => {
    const data = {
      pair_id: id,
    };
    dispatch(addToFavorites(data));
  };
  return (
    <View style={[styles.modal, style]}>
      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, { flex: 1.5 }]}>Pairs/Vol</Text>
        <Text style={[styles.tableHeaderText]}>
          Price / 24h Change
        </Text>
      </View>

      {filterData.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.row, {borderColor: theme !== "Dark" ? "#eee" : "#595959"}]}
          onPress={() => onPress(item)}
        >
          <View style={{ width: "50%" }}>
            <View style={{flexDirection: "row", alignItems: "center", gap: 4}}>
              <TouchableOpacity style={{width: 15, height: 15, justifyContent: "center"}} onPress={() => handleAddFav(item?._id)}>
              <FastImage source={favoriteArray?.includes(item?._id) ? starFillIcon : starIcon} resizeMode="contain" style={{width: 15, height: 15}} tintColor={favoriteArray?.includes(item?._id) ? theme !== 'Dark'?  colors.buttonBg : colors.buttonDarkBg :  theme !== 'Dark'? colors.black: colors.white}/>
              </TouchableOpacity>
            
            <AppText style={[theme !== 'Dark'? styles.cell : styles.cellDark, {}]}>
              {item?.base_currency}
              <Text style={{ fontWeight: "400", color: "#9D9D9D" }}>
                /{item?.quote_currency}
              </Text>
            </AppText>
            </View>
          
            <Text style={[styles.vol, {}]}>{toFixedThree(item?.volume)}</Text>
          </View>

          <View style={{ flex: 1, width: "50%", alignItems: "flex-end" }}>
            <Text style={[theme !== 'Dark'? styles.cell : styles.cellDark, { fontSize: 14, fontWeight: "bold" }]}>
              {toFixedFive(item.buy_price)}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: item?.change_percentage < 0 ? colors.red : colors.green,
              }}
            >
          {item?.change_percentage > 0 && '+'}{toFixedFive(item?.change_percentage)}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>

    //     <View style={{ flex: 1, paddingHorizontal: 20, marginBottom: "5%" }}>
    //   {/* Table Header */}
    //   <View style={{ flexDirection: "row", marginTop: 10 }}>
    //     <View style={{ width: "40%" }}>
    //       <AppText color={BLACK} type={ELEVEN} weight={MEDIUM}>
    //         Trading Pairs
    //       </AppText>
    //     </View>
    //     <View style={{ width: "30%" }}>
    //       <AppText color={BLACK} type={ELEVEN} weight={MEDIUM}>
    //         Price
    //       </AppText>
    //     </View>
    //     <View style={{ width: "30%" }}>
    //       <AppText color={BLACK} type={ELEVEN} weight={MEDIUM}>
    //         Change
    //       </AppText>
    //     </View>
    //   </View>

    //   {/* Table Rows */}
    //   <FlatList
    //     data={filterData}
    //     keyExtractor={(item, index) => index.toString()}
    //     renderItem={({ item }) => (
    //       <View style={{ flexDirection: "row", marginTop: 20 }}>
    //         {/* Column 1: Trading Pair */}
    //         <View style={{ flexDirection: "row", alignItems: "center", width: "40%" }}>
    //           <FastImage
    //             source={{ uri: BASE_URL + item?.icon_path }}
    //             resizeMode="contain"
    //             style={{ width: 20, height: 20 }}
    //           />
    //           <AppText
    //             color={BLACK}
    //             style={{ marginLeft: 5, fontWeight: "700" }}
    //             type={ELEVEN}
    //           >
    //             {item?.base_currency}
    //           </AppText>
    //           <AppText color={DISCLAIMTEXT} type={ELEVEN}>
    //             /{item?.quote_currency}
    //           </AppText>
    //         </View>

    //         {/* Column 2: Buy Price */}
    //         <View style={{ width: "30%", justifyContent: "center" }}>
    //           <AppText color={BLACK} type={TWELVE} weight={SEMI_BOLD}>
    //             {toFixedThree(item?.buy_price)}
    //           </AppText>
    //         </View>

    //         {/* Column 3: Change */}
    //         <View style={{ width: "30%", justifyContent: "center" }}>
    //           <AppText color={item?.change < 0 ? RED : GREEN} type={ELEVEN}>
    //             {toFixedFive(item?.change)}
    //           </AppText>
    //         </View>
    //       </View>
    //     )}
    //     ListEmptyComponent={() => (
    //       <View style={{ alignItems: "center", marginTop: 50 }}>
    //         <AppText weight={SEMI_BOLD} type={FOURTEEN}>
    //           No data available
    //         </AppText>
    //       </View>
    //     )}
    //   />
    // </View>
  );
};

export default MarketList;

const styles = StyleSheet.create({
  tableHeader: {
    flexDirection: "row",
    // borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingBottom: 6,
    marginBottom: 6,
  },
  tableHeaderText: {
    fontWeight: "bold",
    color: "#9D9D9D",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    
    justifyContent: "space-between",
    // alignItems:"center"
  },
  cell: {
    fontSize: 14,
    color: "#000",
    fontWeight: "700",
  },
  cellDark: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "700",
  },
  vol: {
    fontSize: 12,
    color: "#9D9D9D",
    marginLeft: 6
  },
  selectedTab: {
    // backgroundColor: '#FFD700', // or any highlighted color like yellow
    color: '#F3BB2B',
  },
  tabText: {
    fontSize: 14,
    color: "#000",
  },
  selectedTabText: {
    fontWeight: "bold",
    color: '#F3BB2B',
  },
  filterBtnSelected: {
    backgroundColor: "#fff",
    borderColor: "#FFA500",
    borderWidth: 1, // orange border
  },
  filterText: {
    fontSize: 13,
    color: "#000",
  },
  filterTextSelected: {
    color: '#F3BB2B',
    fontWeight: "bold",
  },
  modal: {
    width: "100%",
    height: "100%",
    padding: 16,
  },
});
