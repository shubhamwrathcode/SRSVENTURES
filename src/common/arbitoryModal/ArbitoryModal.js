import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import EarningDropdown from "../EarningDropdown";
import { useAppSelector } from "../../store/hooks";
import { getWalletBalance } from "../../actions/walletActions";
import { useDispatch } from "react-redux";
import { Button } from "../Button";
import { showError } from "../../helper/logger";
import { colors } from "../../theme/colors";
import { AppText } from "../AppText";

const BuyFipTradeModal = ({ visible, onClose, onBuy, data, theme }) => {
  const dispatch = useDispatch();
  const WalletTypes = useAppSelector((state) => state.wallet.walletTypes);
  const earnWalletBal = useAppSelector((state) => state.wallet.earnWalletBal);
  const [selectedWallet, setSelectedWallet] = useState("");

  useEffect(() => {
    if (selectedWallet && selectedWallet !== "") {
      dispatch(getWalletBalance(selectedWallet, data?.currency_id));
    }
  }, [selectedWallet]);

  const handleBuy = () => {
    if(!data?._id || !selectedWallet) {
      showError("Invalid subscription details, try again");
      return;
    }
    let data2 = {
      planId: data?._id,
      walletType: selectedWallet
    }
    onBuy(data2);
  }

  console.log(data?._id, "data");
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={[styles.container, {backgroundColor: theme !== "Dark" ? "#fff" : colors.white_fifteen,}]}>
              {/* Header */}
              <View style={styles.header}>
                <AppText style={styles.title}>
                  Buy Package »{" "}
                  <AppText style={styles.highlight}>{data?.name}</AppText>
                </AppText>
                <TouchableOpacity onPress={onClose}>
                  <AppText style={styles.close}>✕</AppText>
                </TouchableOpacity>
              </View>

              <View style={styles.rowContainer}>
                {/* Left Section */}
                <View style={styles.leftSection}>
                  <AppText style={styles.label}>Choose Wallet</AppText>
                  {/* <View style={styles.dropdown}>
                    <Text style={styles.dropdownText}>Main Wallet</Text>
                  </View> */}
                  <EarningDropdown
                    data={WalletTypes}
                    selected={selectedWallet}
                    onSelect={setSelectedWallet}
                  />

                  <AppText style={styles.textLabel}>Main Balance:</AppText>
                  <AppText style={styles.textValue}>₹{earnWalletBal || 0}</AppText>

                  <AppText style={styles.textLabel}>Subscription Amount:</AppText>
                  <AppText style={styles.textValue}>
                    ₹{+data?.price + +(data?.price * 0.18).toFixed(2)}
                  </AppText>
                  {data?.price > earnWalletBal && (
                    <AppText style={styles.textLabel}>Subscription Amount:</AppText>
                  )}
                  <AppText style={styles.info}>ⓘ Don't have enough balance?</AppText>
                  <TouchableOpacity>
                    <AppText style={styles.deposit}>Deposit Now</AppText>
                  </TouchableOpacity>
                </View>

                {/* Right Section */}
                <View style={styles.rightSection}>
                  <AppText style={styles.label}>Bot Validity:</AppText>
                  <AppText style={styles.highlight}>
                    {data?.validityDays || 0}
                  </AppText>

                  <AppText style={[styles.label, { marginTop: 16,  color: theme !== "Dark" ? "#f4c430" : colors.disclaimDarText, }]}>
                    Subscription Amount Details
                  </AppText>

                  <AppText style={styles.subDetail}>
                    → Base Price:{" "}
                    <Text style={styles.value}>₹{data?.price}</Text>
                  </AppText>
                  <AppText style={styles.subDetail}>
                    → GST 18%:{" "}
                    <AppText style={styles.value}>
                      ₹{(data?.price * 0.18).toFixed(2)}
                    </AppText>
                  </AppText>
                  {/* 
                  <TouchableOpacity style={styles.button} onPress={onBuy}>
                    <Text style={styles.buttonText}>Buy Package</Text>
                  </TouchableOpacity> */}
                  <Button
                  disabled={data?.price > earnWalletBal}
                    children={
                      data?.price > earnWalletBal
                        ? "Insufficient Balance"
                        : "Buy Package"
                    }
                    titleStyle={{fontSize: 12}}
                    containerStyle={{marginTop: 20}}
                    onPress={handleBuy}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default BuyFipTradeModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    padding: 16,
  },
  container: {
    
    borderRadius: 12,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    // color: "#000",
  },
  highlight: {
    color: "#f4c430",
  },
  close: {
    fontSize: 20,
    color: "#f4c430",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leftSection: {
    flex: 1,
    paddingRight: 8,
  },
  rightSection: {
    flex: 1,
    paddingLeft: 8,
  },
  label: {
   
    fontWeight: "600",
    marginBottom: 4,
  },
  dropdown: {
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  dropdownText: {
    color: "#fff",
  },
  textLabel: {
    // color: "#000",
    marginTop: 10,
  },
  textValue: {
    // color: "#000",
    fontWeight: "bold",
  },
  info: {
    marginTop: 12,
    fontSize: 12,
    // color: "#000",
  },
  deposit: {
    marginTop: 4,
    // color: "#000",
    textDecorationLine: "underline",
  },
  subDetail: {
    // color: "#000",
    marginTop: 10,
  },
  value: {
    // color: "#000",
    fontWeight: "bold",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#f4c430",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
  },
});
