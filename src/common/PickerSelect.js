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
import { AppText, SEMI_BOLD, THIRTEEN, WHITE } from './AppText';
import { fontFamilySemiBold } from '../theme/typography';

const PickerSelect = ({ data = [], onSelect, selected, placeholder, style, label, theme }) => {
  const [visible, setVisible] = useState(false);

  const handleSelect = (item) => {
    onSelect(item);
    setVisible(false);
  };

  return (
    <View >
      {label && <AppText style={styles.title} weight={SEMI_BOLD} type={THIRTEEN}>{label}</AppText>}
      <TouchableOpacity
        style={[styles.dropdown, style, {backgroundColor:  theme === "Dark" && "#18191D"}]}
        onPress={() => setVisible(true)}
      >
        <AppText>{selected?.toUpperCase() || placeholder}</AppText>
      </TouchableOpacity>

      <Modal transparent visible={visible} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={data}
              keyExtractor={(item) => item?.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect(item?.value)}
                  style={styles.option}
                >
                  <AppText color={WHITE}>{item?.value}</AppText>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default PickerSelect;

const styles = StyleSheet.create({
    dropdown: {
      borderWidth: 1,
      borderColor: '#ccc',
      padding: 12,
      height: 45,
      borderRadius: 8,
      // backgroundColor: colors.inputBackground,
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
    title: {
      marginTop: 15,
      // fontWeight: fontFamilySemiBold
    },
  });
  
