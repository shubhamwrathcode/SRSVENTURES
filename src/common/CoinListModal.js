import React, { useState, useMemo, useEffect } from "react";
import {
  Modal,
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
  TextInput,
} from "react-native";
import { BASE_URL } from "../helper/Constants";
import { AppText, BLACK, DISCLAIMTEXT, SEMI_BOLD } from "./AppText";
import FastImage from "react-native-fast-image";
import { toFixedFive } from "../helper/utility";

const CoinListModal = ({ visible, data, onSelect, theme, onClose }) => {
  const [searchText, setSearchText] = useState("");

  // clear search when modal closes
  useEffect(() => {
    if (!visible) {
      setSearchText("");
    }
  }, [visible]);

  // filter list based on search text
  const filteredData = useMemo(() => {
    if (!searchText) return data;
    return data.filter(
      (item) =>
        item?.short_name?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.currency?.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText, data]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View
              style={[
                styles.modalContent,
                {
                  backgroundColor: theme === "Dark" ? "#18191D" : "white",
                },
              ]}
            >
              <AppText style={styles.title} color={BLACK}>
                Select Currency
              </AppText>

              {/* Search Bar */}
              <TextInput
                placeholder="Search..."
                placeholderTextColor="#999"
                value={searchText}
                onChangeText={setSearchText}
                style={[
                  styles.searchInput,
                  {
                    backgroundColor: theme === "Dark" ? "#222" : "#f2f2f2",
                    color: theme === "Dark" ? "#fff" : "#000",
                  },
                ]}
              />

              {filteredData.length === 0 ? (
                <View style={styles.noResultContainer}>
                  <AppText color={DISCLAIMTEXT}>No results found</AppText>
                </View>
              ) : (
                <FlatList
                  data={filteredData}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: 20,
                        alignItems: "center",
                      }}
                      onPress={() => onSelect(item)}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          width: "30%",
                          gap: 3,
                        }}
                      >
                        <View style={{ borderRadius: 50, overflow: "hidden" }}>
                          <FastImage
                            source={{ uri: BASE_URL + item?.icon_path }}
                            style={{ width: 25, height: 25 }}
                            resizeMode="cover"
                          />
                        </View>
                        <AppText
                          color={BLACK}
                          style={{ marginLeft: 5 }}
                          weight={SEMI_BOLD}
                        >
                          {item?.short_name}
                        </AppText>
                        <AppText color={DISCLAIMTEXT}>{item?.currency}</AppText>
                      </View>
                      <AppText color={BLACK} style={{ marginRight: 10 }}>
                        {toFixedFive(item?.balance)}
                      </AppText>
                    </TouchableOpacity>
                  )}
                />
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    borderRadius: 10,
    padding: 20,
    maxHeight: "70%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  searchInput: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 14,
  },
  noResultContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  item: {
    paddingVertical: 12,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
    color: "black",
  },
  closeBtn: {
    marginTop: 15,
    padding: 12,
    backgroundColor: "#ddd",
    borderRadius: 8,
  },
  closeBtnText: {
    textAlign: "center",
    fontWeight: "500",
  },
});

export default CoinListModal;
