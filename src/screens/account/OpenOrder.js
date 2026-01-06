import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Header,
  Toolbar,
  WHITE,
  YELLOW,
} from "../../common";
import { colors } from "../../theme/colors";
import { useAppSelector } from "../../store/hooks";
import FastImage from "react-native-fast-image";
import { binIcon, folder } from "../../helper/ImageAssets";
import { useDispatch } from "react-redux";
import { getOpenOrders } from "../../actions/walletActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import moment from "moment";
import { toFixedSix } from "../../helper/utility";
import { cancelOrder } from "../../actions/homeActions";

const OpenOrder = ({
  investments = [],
  totalSelfInvestment = 0,
  totalDownlineInvestment = 0,
  totalAllInvestment = 0,
}) => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const openOrders = useAppSelector((state) => state.home.openOrders);

  let skip = 0;
  let limit = 200;

  useEffect(() => {
    dispatch(getOpenOrders(skip, limit));
  }, []);

  const headers = [
    "Sr no.",
    "Date/Time",
    "Currency Pair",
    "Side",
    "Price",
    "Quantity",
    "Filled",
    "Total",
    "Status",
    "Action",
  ];

  return (
    <AppSafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme === "Dark" && "#0A0A0A" },
      ]}
    >
      {/* Summary Section */}
      <Toolbar
        isSecond
        title={"All Open Orders"}
        style={{ width: "62%", backgroundColor: "transparent" }}
      />
      {/* Table Section */}
      {openOrders?.length > 0 ? <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.tableWrapper}>
          <ScrollView stickyHeaderIndices={[0]}>
            {/* Table Header */}

            {openOrders.length > 0 && (
              <ScrollView style={[styles.row, styles.headerRow]} horizontal>
                {headers.map((h, idx) => (
                  <AppText key={idx} style={[styles.cell, styles.headerCell]}>
                    {h}
                  </AppText>
                ))}
              </ScrollView>
            )}

            {/* Table Body */}
            {openOrders.length > 0 ? (
              openOrders.map((inv, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.row,
                    idx % 2 === 0 ? styles.evenRow : styles.oddRow,
                  ]}
                >
                  <AppText style={styles.cell}>{idx + 1}</AppText>
                  <AppText style={styles.cell}>
                    {moment(inv?.createdAt).format("lll")}
                  </AppText>
                  <AppText style={styles.cell}>
                    {inv.base_currency_short_name}/
                    {inv.quote_currency_short_name}
                  </AppText>
                  <AppText style={styles.cell}>{inv.side}</AppText>
                  <AppText style={styles.cell}>{toFixedSix(inv.price)}</AppText>
                  <AppText style={styles.cell}>
                    {toFixedSix(inv.quantity)}
                  </AppText>
                  <AppText style={styles.cell}>
                    {toFixedSix(inv.filled)}
                  </AppText>
                  <AppText style={styles.cell}>
                    {toFixedSix(inv?.price * inv?.quantity)}
                  </AppText>
                  <AppText style={styles.cell}>{inv.status}</AppText>
                  <TouchableOpacity
                    style={[styles.cell, { alignItems: "center" }]}
                    onPress={() =>
                      dispatch(cancelOrder({ order_id: inv?._id }))
                    }
                  >
                    <FastImage
                      source={binIcon}
                      resizeMode="contain"
                      style={{
                        width: 20,
                        height: 20,
                      }}
                      tintColor={colors.red}
                    />
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={styles.noDataRow}>
                <FastImage
                  source={folder}
                  resizeMode="contain"
                  style={{ width: 80, height: 80 }}
                />
                <AppText style={styles.noDataText}>No Data</AppText>
              </View>
            )}
          </ScrollView>
        </View>
      </ScrollView> : <View style={styles.noDataRow}>
                <FastImage
                  source={folder}
                  resizeMode="contain"
                  style={{ width: 80, height: 80 }}
                />
                <AppText style={styles.noDataText}>No Data</AppText>
              </View>}
      
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, flex: 1 },

  summaryCard: {
    // backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 8 },
  summaryList: { gap: 4 },
  summaryItem: { fontSize: 14 },
  summaryLabel: { fontWeight: "bold" },

  tableWrapper: {
    borderRadius: 10,
    overflow: "hidden",
    // backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  row: { flexDirection: "row" },
  headerRow: {
    // backgroundColor: "#FFD700",
    borderBottomWidth: 2,
    borderBottomColor: colors.buttonBg,
  },
  //   evenRow: { backgroundColor: "#fff" },
  //   oddRow: { backgroundColor: "#f9f9f9" },
  //
  cell: {
    width: 100,
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 12,
    textAlign: "center",
    // color:
  },
  headerCell: { fontWeight: "bold", fontSize: 13 },

  noDataRow: { justifyContent: "center", alignItems: "center", flex: 1 },
  noDataText: { color: "#888", fontStyle: "italic" },
});

export default OpenOrder;
