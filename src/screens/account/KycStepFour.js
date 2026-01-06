import React, { useEffect, useState } from "react";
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
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import {
  borderWidth,
  universalPaddingHorizontal,
  universalPaddingHorizontalHigh,
  universalPaddingTop,
} from "../../theme/dimens";
import PickerSelect from "../../common/PickerSelect";
import { documentType, documentType2 } from "../../helper/dummydata";
import { errorText, placeHolderText, titleText } from "../../helper/Constants";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import FastImage from "react-native-fast-image";
import {
  appBg,
  back_ic,
  doneIcon,
  HomeBg,
  uploadIcon,
} from "../../helper/ImageAssets";
import ImageCropPicker from "react-native-image-crop-picker";
import { showError } from "../../helper/logger";
import {
  checkValidAdharCardNumber,
  checkValidDrivingLicenseNumber,
  checkValue,
  setAadharNumber,
} from "../../helper/utility";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setKycData } from "../../slices/accountSlice";
import NavigationService from "../../navigation/NavigationService";
import {
  KYC_STEP_FIVE_SCREEN,
  KYC_STEP_THREE_SCREEN,
} from "../../navigation/routes";
import { TouchableOpacity } from "react-native-gesture-handler";
import { authStyles } from "../auth/authStyles";

const KycStepFour = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(state => state.auth.theme);
  const languages = useAppSelector((state) => {
    return state.account.languages;
  });
  const kycData = useAppSelector((state) => {
    return state.account.kycData;
  });
  const [docType, setDocType] = useState(
    kycData?.country != "India" ? "Document No." : "Aadhaar"
  );
  const [docNumber, setDocNumber] = useState("");
  const [_docNumber, _setDocNumber] = useState("");
  const [docFront, setDocFront] = useState();
  const [docBack, setDocBack] = useState();
  const [isVisible, setIsVisible] = useState(false);
  const [isFront, setIsFront] = useState(true);

  useEffect(() => {
    setDocNumber(kycData?.document_number);
    _setDocNumber(kycData?.document_number);
    setDocFront(kycData?.document_front_image);
    setDocBack(kycData?.document_back_image);
  }, []);

  const onPressCamera = () => {
    ImageCropPicker.openCamera({
      multiple: false,
      mediaType: "photo",
      cropping: true,
      compressImageQuality: 1,
    })
      .then((image) => {
        if (
          image?.size < 5000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "doc_front" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          isFront ? setDocFront(tempphoto) : setDocBack(tempphoto);
        } else {
          isFront ? setDocFront("") : setDocBack("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 5MB are supported"
          );
          return;
        }
      })

      .catch((error) => {
        console.log(error);
      });
  };
  const onPressGallery = () => {
    ImageCropPicker.openPicker({
      multiple: false,
      mediaType: "photo",
      cropping: true,
      compressImageQuality: 1,
    })
      .then((image) => {
        if (
          image?.size < 5000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "doc_front" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          isFront ? setDocFront(tempphoto) : setDocBack(tempphoto);
        } else {
          isFront ? setDocFront("") : setDocBack("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 5MB are supported"
          );
          return;
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const onNext = () => {
    if (!docType) {
      showError(errorText.docType);
      return;
    }

    if (!checkValidAdharCardNumber(docNumber) && docType === "Aadhaar") {
      showError(errorText.aadhar);
      return;
    }
    if (
      !checkValidDrivingLicenseNumber(docNumber) &&
      docType === "Driving License"
    ) {
      showError(errorText.license);
      return;
    }
    if (!docNumber) {
      showError(errorText.docNumber);
      return;
    }
    if (!docFront) {
      showError(errorText.docFront);
      return;
    }
    if (!docBack) {
      showError(errorText.docBack);
      return;
    }
    dispatch(setKycData({ key: "document_type", value: docType }));
    dispatch(setKycData({ key: "document_number", value: _docNumber }));
    dispatch(setKycData({ key: "document_front_image", value: docFront }));
    dispatch(setKycData({ key: "document_back_image", value: docBack }));
    NavigationService.navigate(KYC_STEP_FIVE_SCREEN);
  };
  return (
    <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor: theme === "Dark" && "#0A0A0A"}}>
      <KeyBoardAware >
        {/* <AppText type={SIXTEEN} weight={SEMI_BOLD} style={styles.title}>
          {checkValue(languages?.kyc_thirteen)}
        </AppText>
        <View style={styles.divider} /> */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "60%",
            marginTop: 20,
            marginHorizontal: 10,
          }}
        >
          <TouchableOpacity onPress={() => NavigationService.goBack()}>
            <FastImage
              source={back_ic}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </TouchableOpacity>
          <AppText weight={SEMI_BOLD} type={SIXTEEN}>
            KYC Verification
          </AppText>
        </View>
        <View style={[theme !== "Dark" ? authStyles.card : styles.cardDark, {margin: 20}]}>
          <PickerSelect
            data={kycData?.country != "India" ? documentType2 : documentType}
            selected={docType}
            onSelect={setDocType}
            style={{ marginTop: 10 }}
            placeholder={checkValue(languages?.place_docType)}
            label={titleText.docType}
          />
          <Input
            title={`${docType}*`}
            keyboardType={docType === "Aadhaar" ? "numeric" : "default"}
            placeholder={checkValue(languages?.place_common)}
            value={docNumber}
            onChangeText={(text) => {
              if (docType === "Aadhaar") {
                setDocNumber(setAadharNumber(text));
                _setDocNumber(text?.replace(/\s+/g, ""));
              } else {
                setDocNumber(text)?.toUpperCase();
                _setDocNumber(text?.trim());
              }
            }}
            autoCapitalize="none"
            returnKeyType="done"
          />
          <AppText style={styles.gender}>
            {checkValue(languages?.kyc_fourteen)}
          </AppText>
          <AppText color={SECOND} type={TEN}>
            {checkValue(languages?.kyc_nine)}
          </AppText>
          <TouchableOpacityView
            onPress={() => {
              setIsVisible(true);
              setIsFront(true);
            }}
            style={styles.fileContainer}
          >
            <FastImage
              source={docFront ? doneIcon : uploadIcon}
              style={styles.uploadIcon}
              resizeMode="contain"
            />
            <AppText color={BLACK}>
              {docFront
                ? checkValue(languages?.kyc_ten)
                : checkValue(languages?.kyc_eleven)}
            </AppText>
          </TouchableOpacityView>
          <AppText style={styles.gender}>
            {checkValue(languages?.kyc_fifteen)}
          </AppText>
          <AppText color={BLACK} type={TEN}>
            {checkValue(languages?.kyc_nine)}
          </AppText>
          <TouchableOpacityView
            onPress={() => {
              setIsVisible(true);
              setIsFront(false);
            }}
            style={styles.fileContainer}
          >
            <FastImage
              source={docBack ? doneIcon : uploadIcon}
              style={styles.uploadIcon}
              resizeMode="contain"
            />
            <AppText color={BLACK}>
              {docBack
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

export default KycStepFour;
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: universalPaddingHorizontal,
    borderWidth: borderWidth,
    borderColor: "#D4D4D4",
    borderRadius: 10,
    marginTop: 20,
  },

  title: {
    marginTop: universalPaddingTop,
  },
  divider: {
    height: borderWidth,
    backgroundColor: colors.inputBorder,
    marginVertical: 15,
  },
  gender: {
    marginTop: 15,
  },
  fileContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 150,
    borderWidth: borderWidth,
    borderColor: colors.buttonBg,
    borderStyle: "dashed",
    borderRadius: 10,
    marginTop: 20,
  },
  uploadIcon: {
    height: 50,
    width: 50,
  },
  button: {
    marginVertical: universalPaddingHorizontalHigh,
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
