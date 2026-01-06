import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {tick} from '../helper/ImageAssets';
import FastImage from 'react-native-fast-image';
import {colors} from '../theme/colors';

const Checkbox = ({
  onPress,
  value,
  disabled,
  type,
  style,
  innerStyle,
  theme,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[{height: 22, width: 22}, containerStyle]}>
      <View style={[styles.linearGradientWrapper, style]}>
        {value ? (
          <View style={[styles.selectedUIFilter(type, colors), innerStyle]}>
            <FastImage
              source={tick}
              resizeMode={'contain'}
              tintColor={colors.white}
              style={[styles.checkboxTick(type, colors)]}
            />
          </View>
        ) : (
          <View style={styles.unchecked(colors)} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default Checkbox;

const styles = StyleSheet.create({
  selectedUIFilter: type => ({
    // justifyContent: 'center',
    // alignItems: 'center',
    // borderRadius: 4,
    height: 25,
    width: 25,
    backgroundColor: '#D9D9D900',
  }),

  checkboxTick: (type, colors) => ({
    width: '60%',
    height: '85%',
    alignSelf: 'center',
  }),
  unchecked: colors => ({
    // borderRadius: 4,
    height: 22,
    width: 22,
    // borderColor: 'rgba(83, 137, 196, 1)',
  }),

  linearGradientWrapper: {
    // borderRadius: 4,
    borderColor: '#D3D3D3',
    borderWidth: 2,
    height: 25,
    width: 25,
    alignItems: 'center',
    justifyContent:"center"
  },
});
