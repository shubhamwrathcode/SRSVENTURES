import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import {
  AppSafeAreaView,
  AppText,
  BLACK,
  Button,
  ELEVEN,
  Input,
  PictureModal,
  SEMI_BOLD,
  SIXTEEN,
  WHITE,
} from "../../common";
import { useAppSelector } from "../../store/hooks";
import KeyBoardAware from "../../common/KeyboardAware";
import { colors } from "../../theme/colors";
import {
  back_ic,
  doneIcon,
  folder,
  uploadIcon,
} from "../../helper/ImageAssets";
import NavigationService from "../../navigation/NavigationService";
import FastImage from "react-native-fast-image";
import { useDispatch } from "react-redux";
import { getUserTickets, submitTicket } from "../../actions/accountActions";
import { validateEmail } from "../../helper/utility";
import { showError } from "../../helper/logger";
import TouchableOpacityView from "../../common/TouchableOpacityView";
import { borderWidth } from "../../theme/dimens";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import ImageCropPicker from "react-native-image-crop-picker";

const TicketTable = ({ theme, userTickets, onSupportChat }) => {
  const columns = [
    { title: "Sr No.", width: 60 },
    { title: "Ticket ID", width: 120 },
    { title: "Subject", width: 150 },
    { title: "Status", width: 100 },
    { title: "Action", width: 100 },
  ];

  const renderHeader = () => (
    <View style={styles.headerRow}>
      {columns.map((col, i) => (
        <View key={i} style={[styles.cell, { width: col.width }]}>
          <AppText
            style={[
              styles.headerText,
              { color: theme !== "Dark" ? "#222" : "#fff" },
            ]}
          >
            {col.title}
          </AppText>
        </View>
      ))}
    </View>
  );

  const renderRow = ({ item, index }) => (
    <View style={styles.dataRow}>
      <View style={[styles.cell, { width: columns[0].width }]}>
        <AppText style={styles.cellText} color={BLACK}>
          {index + 1}
        </AppText>
      </View>
      <View style={[styles.cell, { width: columns[1].width }]}>
        <AppText style={styles.cellText} color={BLACK}>
          {item.ticketId}
        </AppText>
      </View>
      <View style={[styles.cell, { width: columns[2].width }]}>
        <AppText style={styles.cellText} color={BLACK}>
          {item.subject}
        </AppText>
      </View>
      <View style={[styles.cell, { width: columns[3].width, flexDirection: "row", alignItems: "center", gap: 5 }]}>
        <AppText style={styles.cellText} color={BLACK}>
          {item.status}
        </AppText>
        <View
          style={{
            backgroundColor: item.status === "Open" ? colors.green : colors.red,
            width: 10,
            height: 10,
            borderRadius: 50,
          }}
        ></View>
      </View>
      <View style={[styles.cell, { width: columns[4].width }]}>
        <TouchableOpacity style={styles.viewBtn} onPress={() => onSupportChat(item)}>
          <AppText style={styles.viewText}>View</AppText>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.noDataRow}>
      <FastImage
        source={folder}
        resizeMode="contain"
        style={{ width: 80, height: 80 }}
      />
      <AppText style={styles.noDataText}>No data</AppText>
    </View>
  );

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme !== "Dark" ? "#fff" : "#18191D" },
      ]}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {renderHeader()}
          <FlatList
            data={userTickets}
            renderItem={renderRow}
            keyExtractor={(item) => item.id?.toString()}
            ListEmptyComponent={renderEmpty}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const Support = () => {
  const dispatch = useDispatch();
  const theme = useAppSelector((state) => state.auth.theme);
  const userTickets = useAppSelector((state) => state.home.userTickets);
  const [activeTab, setActiveTab] = useState("issue");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [orderId, setOrderId] = useState("");
  const [desc, setDesc] = useState("");
  const [issuePic, setIssuePic] = useState();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    dispatch(getUserTickets());
  }, []);

  const handleResetInput = () => {
    setEmail("");
    setSubject("");
    setDesc("");
    setOrderId("");
    setIssuePic("");
  };

  const handleSubmit = () => {
    if (!validateEmail(email)) {
      showError("Please Enter Valid Email");
    }
    var formData = new FormData();
    formData.append("emailId", email);
    formData.append("subject", subject);
    formData.append("description", desc);
    formData.append("order_id", orderId);
    formData.append("issue-image", issuePic);
    dispatch(submitTicket(formData, handleResetInput));
  };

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
            name: "issuePic_image" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setIssuePic(tempphoto);
        } else {
          setIssuePic("");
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
            name: "issuePic_image" + image.modificationDate + "." + mime[1],
            type: image.mime,
          };
          setIssuePic(tempphoto);
        } else {
          setIssuePic("");
          showError(
            "Only JPEG, PNG & JPG formats and file size upto 2MB are supported"
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const renderSubmitTicketForm = () => (
    <View
      style={[
        styles.formCard,
        { backgroundColor: theme !== "Dark" ? "#fff" : colors.white_fifteen },
      ]}
    >
      <Input
        title={"Enter Id*"}
        placeholder={"Enter email id"}
        value={email}
        onChangeText={(text) => setEmail(text)}
        autoCapitalize="none"
        returnKeyType="next"
        containerStyle={{ borderWidth: 1, borderColor: colors.grey }}
      />
      <Input
        title={"Subject*"}
        placeholder={"Enter subject"}
        value={subject}
        onChangeText={(text) => setSubject(text)}
        autoCapitalize="none"
        returnKeyType="next"
        containerStyle={{ borderWidth: 1, borderColor: colors.grey }}
      />
      <Input
        title={"Order Id"}
        placeholder={"Enter order idt"}
        value={orderId}
        onChangeText={(text) => setOrderId(text)}
        autoCapitalize="none"
        returnKeyType="next"
        containerStyle={{ borderWidth: 1, borderColor: colors.grey }}
      />
      <Input
        title={"Description*"}
        placeholder={"Enter description"}
        value={desc}
        onChangeText={(text) => setDesc(text)}
        autoCapitalize="none"
        returnKeyType="next"
        multiline={true}
        containerStyle={{ borderWidth: 1, borderColor: colors.grey }}
      />
      <TouchableOpacityView
        onPress={() => setIsVisible(true)}
        style={styles.fileContainer}
      >
        <FastImage
          source={issuePic ? doneIcon : uploadIcon}
          style={styles.uploadIcon}
          resizeMode="contain"
        />
        <AppText color={BLACK}>
          {issuePic ? "File uploaded" : "Upload Item File*"}
        </AppText>
      </TouchableOpacityView>
      {/* <Text style={styles.label}>Subject*</Text> */}
      {/* <TextInput style={styles.input} placeholder="Enter subject" placeholderTextColor="#999" /> */}

      {/* <Text style={styles.label}>Order Id</Text> */}
      {/* <TextInput style={[styles.input, { borderColor: '#027BFF', borderWidth: 1 }]} placeholder="Enter order id" placeholderTextColor="#999" /> */}

      {/* <Text style={styles.label}>Description*</Text> */}
      {/* <TextInput
        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
        placeholder="Enter description"
        placeholderTextColor="#999"
        multiline
      /> */}
      <Button
        children="Submit"
        containerStyle={{ marginTop: 20 }}
        disabled={!email || !subject || !desc}
        onPress={handleSubmit}
      />
      {/* <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitBtnText}>Submit</Text>
      </TouchableOpacity> */}
    </View>
  );

  const handleSupportChat = (chat) => {
    NavigationService.navigate('Ticket_Screen', {data: chat});
  };

  return (
    <AppSafeAreaView
      style={{ backgroundColor: theme === "Dark" ? "#0A0A0A" : "#FAF9F6" }}
    >
      <KeyBoardAware>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "65%",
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
            Help Center
          </AppText>
        </View>
        <View style={styles.container}>
          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabView,
                {
                  backgroundColor:
                    activeTab === "issue"
                      ? theme !== "Dark"
                        ? '#F3BB2B'
                        : "#F3BB2B"
                      : theme !== "Dark"
                      ? "#EBEBEB"
                      : "#18191DB2",
                },
              ]}
              onPress={() => setActiveTab("issue")}
            >
              <AppText
                color={activeTab === "issue" ? WHITE : BLACK}
                weight={SEMI_BOLD}
                type={ELEVEN}
              >
                Issue List
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabView,
                {
                  backgroundColor:
                    activeTab === "ticket"
                      ? theme !== "Dark"
                        ? '#F3BB2B'
                        : "#F3BB2B"
                      : theme !== "Dark"
                      ? "#EBEBEB"
                      : "#18191DB2",
                },
              ]}
              onPress={() => setActiveTab("ticket")}
            >
              <AppText
                color={activeTab === "ticket" ? WHITE : BLACK}
                weight={SEMI_BOLD}
                type={ELEVEN}
              >
                Submit Ticket
              </AppText>
            </TouchableOpacity>
          </View>

          {/* Dynamic Content */}
          {activeTab === "issue" ? (
            <View
              style={[
                styles.card,
                { backgroundColor: theme !== "Dark" ? "#fff" : "#18191D" },
              ]}
            >
              <TicketTable theme={theme} userTickets={userTickets} onSupportChat={handleSupportChat}/>
            </View>
          ) : (
            renderSubmitTicketForm()
          )}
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
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default Support;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#FCFBF7',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  tabContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  tabBtn: {
    backgroundColor: "#F0F0F0",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: "#F3BB2B",
  },
  tabText: {
    color: "#000",
    fontWeight: "500",
  },
  activeTabText: {
    fontWeight: "700",
    color: "#000",
  },
  card: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  tableRowHeader: {
    marginBottom: 12,
  },
  tableRow: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingBottom: 6,
    marginBottom: 6,
  },
  dataRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  cell: {
    justifyContent: "center",
    paddingHorizontal: 5,
    alignItems: "center",
  },
  headerText: {
    fontWeight: "600",
    fontSize: 14,
  },
  cellText: {
    fontSize: 14,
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
  viewBtn: {
    backgroundColor: colors.buttonBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    // alignSelf: "flex-start",
  },
  viewText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000",
  },
  formCard: {
    borderRadius: 12,
    padding: 16,
    elevation: 4,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D8D8D8",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#000",
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  submitBtn: {
    backgroundColor: "#F3BB2B",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  tabView: {
    // backgroundColor: "#EBEBEB",
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  noDataRow: { justifyContent: "center", margin: 120, width: "50%" },
  noDataText: { color: "#888", fontStyle: "italic", marginLeft: 20 },  
});
