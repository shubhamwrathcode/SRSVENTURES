import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import { colors } from '../theme/colors';
import { AppText, BLACK } from './AppText';

const EarningDropdown = ({ data = [], onSelect, selected, theme  }) => {
  const [visible, setVisible] = useState(false);

  const handleSelect = (item) => {
    onSelect(item);
    setVisible(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setVisible(true)}
      >
        <AppText>{selected?.toUpperCase() || 'Select Payment Wallet'}</AppText>
      </TouchableOpacity>

      <Modal transparent visible={visible} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={[styles.modalContent]}>
            <FlatList
              data={data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect(item)}
                  style={styles.option}
                >
                  <Text style={{color: theme === "Dark" && "#000"}}>{item?.toUpperCase()}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default EarningDropdown;

const styles = StyleSheet.create({
    dropdown: {
      borderWidth: 1,
      borderColor: '#23262F',
      padding: 12,
      height: 45,
      borderRadius: 8,
      backgroundColor: colors.black,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.3)',
      padding: 30,
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: 8,
      padding: 10,
      maxHeight: '50%',
    },
    option: {
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderBottomWidth: 0.5,
      borderBottomColor: '#ccc',
    },
  });
  
