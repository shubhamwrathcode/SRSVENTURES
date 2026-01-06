import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  account_ic,
  appBg,
  back_ic,
  defaultPic,
  editIcon,
  editImageIcon,
  editTextIcon,
  loginDarkBg,
  mailIcon,
  nomineeIcon,
  phoneIcon,
  profile_placeholder_ic,
} from "../../helper/ImageAssets";

import ImageCropPicker from "react-native-image-crop-picker";

import KycHeader from "../../common/kycHeader/KycHeader";
import {
  AppSafeAreaView,
  AppText,
  DISCLAIMTEXT,
  FOURTEEN,
  PictureModal,
  SEMI_BOLD,
  SIXTEEN,
} from "../../common";
import KeyBoardAware from "../../common/KeyboardAware";
import NavigationService from "../../navigation/NavigationService";
import { colors } from "../../theme/colors";
import FastImage from "react-native-fast-image";
import { authStyles } from "../auth/authStyles";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { editUserAvatar, getUserProfile } from "../../actions/accountActions";
import { BASE_URL, IMAGE_BASE_URL } from "../../helper/Constants";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import RBSheet from "react-native-raw-bottom-sheet";
import ChangeEmail from "../../common/ChangeEmail";
import ChangePhone from "../../common/ChangePhone";
import NomineeDetails from "../../common/NomineeDetails";
import NameDetails from "../../common/NameDetails";

const SettingsScreen = () => {
  const dispatch = useDispatch();
  const changeName = useRef();
  const changeEmail = useRef();
  const changePhone = useRef();
  const nominee = useRef();
  const theme = useAppSelector((state) => state.auth.theme);
  const userData = useAppSelector((state) => state.auth.userData);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [countryCode, setCountryCode] = useState(["91"]);
  const [country, setCountry] = useState("IN");
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeRel, setNomineeRel] = useState('Select Nominee Relationship');
  const [userPic, setUserPic] = useState(defaultPic);
  const [picUrl, setPicUrl] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  useEffect(() => {
    dispatch(getUserProfile());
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
          image?.size < 2000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "profilepicture" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setPicUrl(tempphoto);
          var formData = new FormData();
          formData.append("profilepicture", tempphoto);
          dispatch(editUserAvatar(formData));
        } else {
          setPicUrl("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 2MB are supported"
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
          image?.size < 2000000 &&
          (image?.mime === "image/png" ||
            image?.mime === "image/jpeg" ||
            image?.mime === "image/jpg")
        ) {
          let mime = image?.mime?.split("/");
          let tempphoto = {
            uri: image.path,
            name: "profilepicture" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setPicUrl(tempphoto);
          var formData = new FormData();
          formData.append("profilepicture", tempphoto);
          dispatch(editUserAvatar(formData));
        } else {
          setPicUrl("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 2MB are supported"
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleCloseEmail = () => {
    changeEmail?.current?.close();
  };

  const handleClosePhone = () => {
    changePhone?.current?.close();
  };

  const handleCloseNominee = () => {
    nominee?.current?.close();
  };

  const handleCloseName = () => {
    changeName?.current?.close();
  };

  return (
    <AppSafeAreaView style={{ backgroundColor: theme === "Dark" && "#000000" }}>
      <KeyBoardAware>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "55%",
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
            Settings{" "}
          </AppText>
        </View>
        <View style={[authStyles.card, { margin: 20 }]}>
          <TouchableOpacity
            style={{ alignSelf: "center" }}
            onPress={() => setIsVisible(true)}
          >
            <View
              style={{
                borderRadius: 50,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: colors.buttonBg,
              }}
            >
              <FastImage
                source={
                  userData?.profilepicture
                    ? { uri: IMAGE_BASE_URL + userData?.profilepicture }
                    : userPic
                }
                style={{ height: 80, width: 80 }}
                resizeMode="cover"
              />
            </View>

            <FastImage
              source={editImageIcon}
              style={{
                height: 10,
                width: 10,
                position: "absolute",
                bottom: 12,
                right: 4,
              }}
              resizeMode="contain"
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </TouchableOpacity>

          <View style={{ marginTop: 50 }}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => changeName?.current?.open()}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={account_ic}
                  resizeMode="contain"
                  style={{ width: 20, height: 20 }}
                />
                <View>
                  <AppText type={FOURTEEN}>Name</AppText>
                  <AppText color={DISCLAIMTEXT}>
                    {userData?.firstName} {userData?.lastName}
                  </AppText>
                </View>
              </View>
              <FastImage
                source={editTextIcon}
                style={{ height: 20, width: 20 }}
                resizeMode="contain"
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 20,
              }}
              onPress={() => changeEmail.current.open()}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={mailIcon}
                  resizeMode="contain"
                  style={{ width: 20, height: 20 }}
                  tintColor={theme !== "Dark" ? colors.black : colors.white}
                />
                <View>
                  <AppText type={FOURTEEN}>Email</AppText>
                  <AppText color={DISCLAIMTEXT}>
                    {userData?.emailId || "-----"}
                  </AppText>
                </View>
              </View>
              <FastImage
                source={editTextIcon}
                style={{ height: 20, width: 20 }}
                resizeMode="contain"
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 20,
              }}
              onPress={() => changePhone.current.open()}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={phoneIcon}
                  resizeMode="contain"
                  style={{ width: 20, height: 20 }}
                  tintColor={theme !== "Dark" ? colors.black : colors.white}
                />
                <View>
                  <AppText type={FOURTEEN}>Mobile number</AppText>
                  <AppText color={DISCLAIMTEXT}>
                    {userData?.mobileNumber || "-----"}
                  </AppText>
                </View>
              </View>
              <FastImage
                source={editTextIcon}
                style={{ height: 20, width: 20 }}
                resizeMode="contain"
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity>

            {/* <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 20,
              }}
              onPress={() => nominee?.current?.open()}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={nomineeIcon}
                  resizeMode="contain"
                  style={{ width: 20, height: 20 }}
                  tintColor={theme !== "Dark" ? colors.black : colors.white}
                />
                <View>
                  <AppText type={FOURTEEN}>Nominee Details</AppText>
                  <AppText color={DISCLAIMTEXT}>
                    {userData?.nomineeName || "-----"}
                  </AppText>
                  <AppText color={DISCLAIMTEXT}>
                    {userData?.nomineeRelation || "-----"}
                  </AppText>
                </View>
              </View>
              <FastImage
                source={editTextIcon}
                style={{ height: 20, width: 20 }}
                resizeMode="contain"
                tintColor={theme !== "Dark" ? colors.black : colors.white}
              />
            </TouchableOpacity> */}
          </View>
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
      <RBSheet
        ref={changeEmail}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={userData?.registeredBy === "phone" && userData?.emailId ? 450 : userData?.registeredBy === "phone" && !userData?.emailId ? 350: 250}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#1a1a1a",
            height: userData?.registeredBy === "phone" && userData?.emailId ? 450 : userData?.registeredBy === "phone" && !userData?.emailId ? 350: 250,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <ChangeEmail
          theme={theme}
          userData={userData}
          email={email}
          setEmail={setEmail}
          otp={otp}
          setOtp={setOtp}
          onCloseEmail={handleCloseEmail}
        />
      </RBSheet>
      <RBSheet
        ref={changePhone}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={userData?.registeredBy !== "phone" && userData?.mobileNumber ? 450 : userData?.registeredBy !== "phone" && !userData?.mobileNumber ? 350: 250}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#1a1a1a",
            height: userData?.registeredBy !== "phone" && userData?.mobileNumber ? 450 : userData?.registeredBy !== "phone" && !userData?.mobileNumber ? 350: 250,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <ChangePhone
          theme={theme}
          userData={userData}
          phone={phone}
          setPhone={setPhone}
          otp={otp}
          setOtp={setOtp}
          onClosePhone={handleClosePhone}
          countryCode={countryCode}
          country={country}
          setCountryCode={setCountryCode}
          setCountry={setCountry}
        />
      </RBSheet>
      <RBSheet
        ref={nominee}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={300}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#1a1a1a",
            height: 300,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <NomineeDetails
          theme={theme}
          userData={userData}
          onCloseNominee={handleCloseName}
          nomineeName={nomineeName}
          setNomineeName={setNomineeName}
          nomineeRel={nomineeRel}
          setNomineeRel={setNomineeRel}
        />
        
      </RBSheet>
      <RBSheet
        ref={changeName}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={320}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: theme !== "Dark" ? colors.white : "#1a1a1a",
            height: 320,
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        <NameDetails
          theme={theme}
          userData={userData}
          onCloseNominee={handleCloseName}
          firstName={firstName}
          setFirstName={setFirstName}
          lastName={lastName}
          setLastName={setLastName}
        />
        </RBSheet>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    width: "60%",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 16,
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginHorizontal: 16,
    paddingVertical: 8,
    paddingHorizontal: 8,
    // elevation: 2,
    borderWidth: 1,
    borderColor: "#D4D4D4",
  },
  otpInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 8,
    height: 44,
    marginBottom: 12,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 8,
    fontSize: 14,
    color: "#000",
  },
  getOtpBtn: {
    backgroundColor: "#f1c40f",
    paddingHorizontal: 12,
    borderRadius: 6,
    height: 44,
    justifyContent: "center",
  },
  getOtpText: {
    fontWeight: "600",
    color: "#000",
  },
  otpInlineBtn: {
    backgroundColor: "#f1c40f",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    marginTop: 6,
    color: "#222",
  },
});
