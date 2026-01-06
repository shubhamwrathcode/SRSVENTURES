import React, { useEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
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
import { folder } from "../../helper/ImageAssets";
import { getqbsHistory } from "../../actions/walletActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { useDispatch } from "react-redux";
import moment from "moment";
import { toFixedSix } from "../../helper/utility";

const NewSwapHistory = ({
  investments = [],
  totalSelfInvestment = 0,
  totalDownlineInvestment = 0,
  totalAllInvestment = 0,
}) => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const swapHistoryList = useAppSelector(
    (state) => state.wallet.swapHistoryList
  );

  let skip = 0;
  let limit = 200;

  useEffect(() => {
    dispatch(getqbsHistory(skip, limit));
  }, []);

  const headers = [
    "Sr no.",
    "Date/Time",
    "Paid Amount",
    "Received Amount",
    "Conversion Rate",
    "Fee",
    "Status",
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
        title={"Swap History"}
        style={{ width: "62%", backgroundColor: "transparent" }}
      />
      {/* Table Section */}
      {swapHistoryList.length > 0 ? <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.tableWrapper}>
          <ScrollView stickyHeaderIndices={[0]}>
            {/* Table Header */}
            {swapHistoryList.length > 0 && (
              <ScrollView style={[styles.row, styles.headerRow]} horizontal>
                {headers.map((h, idx) => (
                  <AppText key={idx} style={[styles.cell, styles.headerCell]}>
                    {h}
                  </AppText>
                ))}
              </ScrollView>
            )}

            {/* Table Body */}
            {swapHistoryList.length > 0 ? (
              swapHistoryList.map((inv, idx) => (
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
                    {toFixedSix(inv.pay_amount)} {inv?.from}
                  </AppText>
                  <AppText style={styles.cell}>
                    {toFixedSix(inv.get_amount)} {inv?.to}
                  </AppText>
                  <AppText style={styles.cell}>
                    1 {inv?.from} = {toFixedSix(inv.conversion_rate)} {inv?.to}
                  </AppText>
                  <AppText style={styles.cell}>
                    {toFixedSix(inv?.fee)} {inv?.from}
                  </AppText>
                  <AppText
                    style={[
                      styles.cell,
                      inv.status === "Completed"
                        ? { color: "green", fontWeight: "bold" }
                        : { color: "red", fontWeight: "bold" },
                    ]}
                  >
                    {inv.status}
                  </AppText>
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
    borderBottomColor: "#b8860b",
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

export default NewSwapHistory;
