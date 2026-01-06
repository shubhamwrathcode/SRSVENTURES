import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TextStyle,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import {AppText} from '.';
import {buttonHeight} from '../theme/dimens';
import {BLACK, FIFTEEN, MEDIUM, SEMI_BOLD, SIXTEEN, WHITE} from './AppText';
import {colors} from '../theme/colors';
import TouchableOpacityView from './TouchableOpacityView';
import { useAppSelector } from '../store/hooks';

interface ButtonProps extends TouchableOpacityProps {
  children?: string;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  disabled?: boolean;
  isSecond?: boolean;
  loading?: boolean;
}

const Button = ({
  children,
  containerStyle,
  titleStyle,
  disabled,
  onPress,
  isSecond,
  loading,
  ...rest
}: ButtonProps) => {
  const theme = useAppSelector(state => state.auth.theme);
  return (
    <TouchableOpacityView
      style={[
        styles.buttonStyle(colors),
        containerStyle,
       disabled || loading ? {opacity: 0.3} : {},
      ]}
      // activeOpacity={1}
      onPress={
        disabled || loading ? undefined : onPress
      }
      {...rest}>
      {loading ? (
        <ActivityIndicator size={'small'} color={colors.buttonBg} />
      ) : (
        <AppText
          type={FIFTEEN}
          // color={theme === "Dark" ? BLACK : isSecond || disabled ? WHITE : BLACK}
          color={WHITE}
          weight={SEMI_BOLD}
          style={titleStyle}>
          {children}
        </AppText>
      )}
    </TouchableOpacityView>
  );
};
const styles = StyleSheet.create({
  buttonStyle: colors => ({
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: buttonHeight,
    borderRadius: 50,
    backgroundColor: colors.buttonBg,
  }),
});

export {Button};
