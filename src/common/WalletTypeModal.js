import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import { colors } from '../theme/colors';
import { AppText } from './AppText';

const WalletTypeModal = ({ visible, data, onSelect, onClose, theme }) => {
    console.log(visible, "visible")
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
      <View style={styles.overlay} >
        <TouchableWithoutFeedback onPress={() => {}}>
        <View style={[styles.modalContent, {backgroundColor: theme === "Dark" ? "#18191D" : colors.white}]}>
          <AppText style={styles.title}>Select Wallet Type</AppText>
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => onSelect(item)}
              >
                <AppText style={styles.itemText}>{item?.toUpperCase()}</AppText>
              </TouchableOpacity>
            )}
          />
          {/* <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Close</Text>
          </TouchableOpacity> */}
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    // backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    maxHeight: '70%',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    // color: "black"
  },
  item: {
    paddingVertical: 12,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
    //  color: "black"
  },
  closeBtn: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
  closeBtnText: {
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default WalletTypeModal;
