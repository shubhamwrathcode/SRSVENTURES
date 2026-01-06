import React, {useEffect, useRef, useState} from 'react';
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  Input,
  PictureModal,
  SECOND,
  SEMI_BOLD,
  SIXTEEN,
  TEN,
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
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {errorText, placeHolderText, titleText} from '../../helper/Constants';
import TouchableOpacityView from '../../common/TouchableOpacityView';
import FastImage from 'react-native-fast-image';
import {appBg, back_ic, doneIcon, HomeBg, uploadIcon} from '../../helper/ImageAssets';
import ImageCropPicker from 'react-native-image-crop-picker';
import {showError} from '../../helper/logger';
import {checkValidPanCardNumber, checkValue} from '../../helper/utility';
import {setKycData} from '../../slices/accountSlice';
import NavigationService from '../../navigation/NavigationService';
import {KYC_STEP_FIVE_SCREEN, KYC_STEP_FOUR_SCREEN} from '../../navigation/routes';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { authStyles } from '../auth/authStyles';

const KycStepThree = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const languages = useAppSelector(state => {
    return state.account.languages;
  });
  const kycData = useAppSelector(state => {
    return state.account.kycData;
  })
  const [pan, setPan] = useState('');
  const [confirmPan, setConfirmPan] = useState('');
  const [panImage, setPanImage] = useState();
  const confirmPanInput = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setPan(kycData?.pancard_number ?? '');
    setConfirmPan(kycData?.confirm_pancard_number ?? '');
    setPanImage(kycData?.pancard_image ?? '');
  }, []);

  const onPressCamera = () => {
    ImageCropPicker.openCamera({
      multiple: false,
      mediaType: 'photo',
      cropping: true,
      compressImageQuality: 1
    })
      .then(image => {
        if(image?.size < 5000000 && (image?.mime === "image/png" || image?.mime === "image/jpeg" || image?.mime === "image/jpg")) {
          let mime = image?.mime?.split('/');
          let tempphoto = {
            uri: image.path,
            name: 'pan_image' + image.modificationDate + '.' + mime[1],
            type: image.mime,
          };
          setPanImage(tempphoto);
        } else {
          setPanImage('');
          showError("Only JPEG, PNG & JPG formats and file size upto 5MB are supported");
          return;
        }
      })

      .catch(error => {
        console.log(error);
      });
  };
  const onPressGallery = () => {
    ImageCropPicker.openPicker({
      multiple: false,
      mediaType: 'photo',
      cropping: true,
      compressImageQuality: 1
    })
      .then(image => {
        if(image?.size < 5000000 && (image?.mime === "image/png" || image?.mime === "image/jpeg" || image?.mime === "image/jpg")) {
          let mime = image?.mime?.split('/');
          let tempphoto = {
            uri: image.path,
            name: 'pan_image' + image.modificationDate + '.' + mime[1],
            type: image.mime,
          };
          setPanImage(tempphoto);
        } else {
          setPanImage('');
          showError("Only JPEG, PNG & JPG formats and file size upto 5MB are supported")
        }
      })
      .catch(error => {
        console.log(error);
      });
  };
  const onNext = () => {
    if(kycData?.country != "India") {
      if(!pan) {
        showError("Please Enter Other Document No.");
        return;
      }
      if(!confirmPan) {
        showError("Please Enter Confrim Other Document No.");
        return;
      } 
      if (!panImage) {
        showError("Please Upload Document Image");
        return;
      }
      if(pan !== confirmPan) {
        showError("Other Document No. and Confrim other Document No. are not matched");
        return;
      }
    }else {
      if (!checkValidPanCardNumber(pan)) {
        showError(errorText.pan);
        return;
      }
      if (!confirmPan) {
        showError(errorText.confirmPan);
        return;
      }
      if (!panImage) {
        showError(errorText.panImage);
        return;
      }
      if(pan !== confirmPan) {
        showError("PAN Number and Confirm Pan Number are not matched");
        return;
      }
    }
   
    dispatch(setKycData({key: 'pancard_number', value: pan}));
    dispatch(setKycData({key: 'confirm_pancard_number', value: confirmPan}));
    dispatch(setKycData({key: 'pancard_image', value: panImage}));
    NavigationService.navigate(KYC_STEP_FOUR_SCREEN);
  };
  console.log(kycData?.country, "kycData");
  return (
    <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor: theme === "Dark" && "#0A0A0A"}}>
      <KeyBoardAware>
        {/* <AppText type={SIXTEEN} weight={SEMI_BOLD} style={styles.title}>
          {kycData?.country != "India" ? "Other Document":checkValue(languages?.kyc_seven)}
        </AppText> */}
        <View style={{flexDirection: "row", justifyContent: "space-between", width: "60%", marginTop: 20, marginHorizontal: 10}}>
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage source={back_ic} resizeMode="contain" style={{width: 20, height: 20}} tintColor={theme !== "Dark" ? colors.black : colors.white}/>
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>KYC Verification</AppText>
        </View>
        {/* <View style={styles.divider} /> */}
        <View style={[theme !== "Dark" ? authStyles.card : styles.cardDark, {margin: 20}]}>
          <Input
            title={kycData?.country != "India" ? "Other Document" : checkValue(languages?.title_pan)}
            placeholder={checkValue(languages?.place_common)}
            value={pan}
            onChangeText={text => setPan(text?.toUpperCase())}
            autoCapitalize="characters"
            returnKeyType="next"
            onSubmitEditing={() => confirmPanInput?.current?.focus()}
            maxLength={kycData?.country != "India" ? 20 : 10}
          />
          <Input
            title={kycData?.country != "India" ? "Confirm Other Document" : checkValue(languages?.title_confirmPan)}
            placeholder={checkValue(languages?.place_common)}
            value={confirmPan}
            onChangeText={text => setConfirmPan(text?.toUpperCase())}
            autoCapitalize="characters"
            assignRef={input => {
              confirmPanInput.current = input;
            }}
            returnKeyType="done"
            onSubmitEditing={() => onNext()}
            maxLength={kycData?.country != "India" ? 20 : 10}
          />
          <AppText style={styles.gender}>
            {checkValue(languages?.kyc_twelve)}
          </AppText>
          <AppText color={SECOND} type={TEN}>
            {checkValue(languages?.kyc_nine)}
          </AppText>
          <TouchableOpacityView
            onPress={() => setIsVisible(true)}
            style={styles.fileContainer}>
            <FastImage
              source={panImage ? doneIcon : uploadIcon}
              style={styles.uploadIcon}
              resizeMode="contain"
            />
            <AppText color={BLACK}>
              {panImage
                ? checkValue(languages?.kyc_ten)
                : checkValue(languages?.kyc_eleven)}
            </AppText>
          </TouchableOpacityView>
          <Button
        children={checkValue(languages?.kyc_three)}
        onPress={() => onNext()}
        containerStyle={styles.button}
      />
        </View>
        
      </KeyBoardAware>
      
      <PictureModal
        isVisible={isVisible}
        onBackButtonPress={() => setIsVisible(false)}
        onPressGallery={() => {
          onPressGallery();
        }}
        onPressCamera={() => {
          onPressCamera();
        }}
      />
    </AppSafeAreaView>
  );
};

export default KycStepThree;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: universalPaddingHorizontal,
    borderWidth: borderWidth,
    borderColor: '#D4D4D4',
    borderRadius: 10,
    marginTop: 20
  },
  title: {
    marginTop: universalPaddingTop,
  },
  divider: {
    height: borderWidth,
    backgroundColor: colors.inputBorder,
    marginVertical: 15,
  },
  fileContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 150,
    borderWidth: borderWidth,
    borderColor: colors.buttonBg,
    borderStyle: 'dashed',
    borderRadius: 10,
    marginTop: 20,
  },
  uploadIcon: {
    height: 50,
    width: 50,
  },
  gender: {
    marginTop: 15,
  },
  button: {
    marginTop: Platform.OS === "ios" ? 180  :130,
    marginHorizontal: 10
    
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
