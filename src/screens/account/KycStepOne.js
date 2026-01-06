import React, {useState} from 'react';
import {
  AppSafeAreaView,
  AppText,
  Button,
  SEMI_BOLD,
  SIXTEEN,
  Toolbar,
} from '../../common';
import KeyBoardAware from '../../common/KeyboardAware';
import {Platform, StyleSheet, View} from 'react-native';
import {colors} from '../../theme/colors';
import {
  borderWidth,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
  universalPaddingTop,
} from '../../theme/dimens';
import PickerSelect from '../../common/PickerSelect';
import {KycTypes, countryList} from '../../helper/dummydata';
import {titleText} from '../../helper/Constants';
import {showError} from '../../helper/logger';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {setKycData} from '../../slices/accountSlice';
import NavigationService from '../../navigation/NavigationService';
import {KYC_STEP_TWO_SCREEN} from '../../navigation/routes';
import {checkValue} from '../../helper/utility';
import { appBg, back_ic, HomeBg } from '../../helper/ImageAssets';
import { TouchableOpacity } from 'react-native-gesture-handler';
import FastImage from 'react-native-fast-image';
import { authStyles } from '../auth/authStyles';

const KycStepOne = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const languages = useAppSelector(state => {
    return state.account.languages;
  });
  const [country, setCountry] = useState('India');
  const [kycType, setKycType] = useState('Personal');

  const onNext = () => {
    if (!country) {
      showError(checkValue(languages?.error_country));
      return;
    }
    if (!kycType) {
      showError(checkValue(languages?.error_kycType));
      return;
    }
    dispatch(setKycData({key: 'country', value: country}));
    dispatch(setKycData({key: 'kyc_type', value: kycType}));
    NavigationService.navigate(KYC_STEP_TWO_SCREEN);
  };
  return (
    <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor: theme === "Dark" && "#0A0A0A"}}>
      <KeyBoardAware>
      <View style={{flexDirection: "row", justifyContent: "space-between", width: "60%", marginTop: 20, marginHorizontal: 10}}>
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage source={back_ic} resizeMode="contain" style={{width: 20, height: 20}} tintColor={theme !== "Dark" ? colors.black : colors.white}/>
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>KYC Status</AppText>
        </View>
        {/* <AppText type={SIXTEEN} weight={SEMI_BOLD} style={styles.title}>
          {checkValue(languages?.kyc_two)}
        </AppText> */}
        {/* <View style={styles.divider} /> */}
        <View style={[theme !== "Dark" ? authStyles.card : styles.cardDark, {margin: 20}]}>
          <PickerSelect
            data={countryList}
            selected={country}
            onSelect={setCountry}
            theme={theme}
            placeholder={checkValue(languages?.place_country)}
            style={{marginVertical: 20}}
            label={titleText.country}
          />
          <PickerSelect
            data={KycTypes}
            selected={kycType}
            theme={theme}
            onSelect={setKycType}
            placeholder={checkValue(languages?.place_kycType)}
            style={{marginVertical: 20}}
            label={titleText.kycType}
          />
          
          {/* <PickerSelect
            data={KycTypes}
            value={kycType}
            onChange={setKycType}
            placeholder={{
              label: checkValue(languages?.place_kycType),
              value: '',
            }}
            label={titleText.kycType}
          /> */}
          <Button
        children={checkValue(languages?.kyc_three)}
        onPress={() => onNext()}
        containerStyle={styles.button}
      />
        </View>
        
      </KeyBoardAware>
      
    </AppSafeAreaView>
  );
};

export default KycStepOne;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: universalPaddingHorizontal,
    borderWidth: borderWidth,
    borderColor: '#D4D4D4',
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 20
  },
  title: {
    marginVertical: universalPaddingTop,
  },
  divider: {
    height: borderWidth,
    backgroundColor: colors.inputBorder,
    marginVertical: 15,
  },
  button: {
    // marginTop: Platform.OS === "ios" ? 400 : 300,
    width: '80%',
    alignSelf: "center",
    marginTop: 20
  },
  cardDark: {
    padding: 12,
    marginTop: 20,
    borderRadius: 15,
    backgroundColor: "#18191D",
    borderWidth: 1,
    borderColor: "#595959",
  },
});
