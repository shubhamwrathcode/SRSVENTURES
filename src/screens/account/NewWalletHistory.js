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
import { getWalletHistory } from "../../actions/walletActions";
import { useDispatch } from "react-redux";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import moment from "moment";
import { shortenAddress } from "../../helper/utility";

const NewWalletHistory = ({
  investments = [],
  totalSelfInvestment = 0,
  totalDownlineInvestment = 0,
  totalAllInvestment = 0,
}) => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const walletHistory = useAppSelector((state) => state.wallet.walletHistory);

  let skip = 0;
  let limit = 200;

  useEffect(() => {
    dispatch(getWalletHistory(skip, limit));
  }, []);

  const headers = [
    "Sr no.",
    "Date/Time",
    "Transaction Type",
    "Currency",
    "Chain",
    "Fee",
    "Amount",
    "Tx Hash",
    "Description",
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
        title={"Deposit/Withdrawal history"}
        style={{ width: "75%", backgroundColor: "transparent" }}
      />
      {/* Table Section */}
      {walletHistory?.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.tableWrapper}>
            <ScrollView stickyHeaderIndices={[0]}>
              {/* Table Header */}
              {walletHistory.length > 0 && (
                <ScrollView style={[styles.row, styles.headerRow]} horizontal>
                  {headers.map((h, idx) => (
                    <AppText key={idx} style={[styles.cell, styles.headerCell]}>
                      {h}
                    </AppText>
                  ))}
                </ScrollView>
              )}

              {/* Table Body */}
              {walletHistory.length > 0 ? (
                walletHistory.map((inv, idx) => (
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
                      {inv?.transaction_type}
                    </AppText>
                    <AppText style={styles.cell}>{inv?.short_name}</AppText>
                    <AppText style={styles.cell}>
                      {inv?.chain || "------"}
                    </AppText>
                    <AppText style={styles.cell}>{inv?.fee || "0"}</AppText>
                    <AppText style={styles.cell}>{inv?.amount}</AppText>
                    <AppText style={styles.cell}>
                      {shortenAddress(inv?.transaction_hash) || "---"}
                    </AppText>
                    {/* <AppText style={styles.cell}>{inv.currency}</AppText> */}
                    <AppText style={styles.cell}>
                      {inv?.description || "---"}
                    </AppText>
                    <AppText
                      style={[
                        styles.cell,
                        inv.status === "SUCCESS"
                          ? { color: "green", fontWeight: "bold" }
                          : inv.status === "COMPLETED"
                          ? { color: "orange", fontWeight: "bold" }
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
        </ScrollView>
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

export default NewWalletHistory;
