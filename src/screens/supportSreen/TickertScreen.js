import { useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import FastImage from "react-native-fast-image";
import { back_ic, folder } from "../../helper/ImageAssets";
import { AppText, Button, Input, SEMI_BOLD, SIXTEEN } from "../../common";
import NavigationService from "../../navigation/NavigationService";
import { colors } from "../../theme/colors";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ticketMessages } from "../../actions/accountActions";
import moment from "moment";

const TicketScreen = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  const chat = route?.params?.data;
  const theme = useAppSelector((state) => state.auth.theme);
  const [message, setMessage] = useState("");
  // Example chat data (you can fetch from API instead)
  const messages = [
    {
      id: "1",
      sender: "Support Team",
      text: "Hello, how can I help you today?",
    },
    {
      id: "2",
      sender: "Lucky Sharma",
      text: "I am facing an issue with my account login.",
    },
    {
      id: "3",
      sender: "Support Team",
      text: "Okay, please provide your registered email.",
    },
    { id: "4", sender: "Lucky Sharma", text: "My email is lucky@example.com." },
  ];

  const renderMessage = ({ item }) => {
    const isUser = item.replyBy === 1;
    return (
      <View style={[styles.messageBox, isUser && styles.userMessage]}>
        <Text style={[styles.sender, isUser && styles.alignRight]}>
            {isUser ? 'You'  :'Support team' }:- {moment(item.createdAt).format("YYYY-MM-DD hh:mm A")}
          
        </Text>
        <Text style={styles.message}>{item.query}</Text>
      </View>
    );
  };

  const handleTicketMessages = () => {
    let data = {
        replyBy: 1,
        query: message,
        ticket_id: chat?._id,
    }
    dispatch(ticketMessages(data, setMessage))
  }

  console.log(chat, "chat");

  return (
    <View style={styles.container}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "90%",
          // marginTop: 10,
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
          {chat?.ticketId}
        </AppText>
      </View>
      {/* <Text style={styles.ticketId}>TICK:0TCAY7S</Text> */}

      {/* Chat List */}
      <FlatList
        data={chat?.ticket}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ paddingBottom: 100, marginTop: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => {
          return (
            <View style={styles.noDataRow}>
              <FastImage
                source={folder}
                resizeMode="contain"
                style={{ width: 80, height: 80 }}
              />
              <AppText style={styles.noDataText}>No message found</AppText>
            </View>
          );
        }}
      />

      {/* Footer */}
      {chat?.status === "Open" ? (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Input
            placeholder="Enter Message"
            mainContainer={{ width: "75%" }}
            value={message}
            onChangeText={(val) => setMessage(val)}
          />
          <Button
            containerStyle={{ width: 60, height: 50, marginTop: 10 }}
            titleStyle={{ fontSize: 12 }}
            disabled={!message}
            onPress={handleTicketMessages}
            children="Send"
          />
        </View>
      ) : (
        <View style={styles.footer}>
          <Text style={styles.resolvedText}>This ticket has been resolved</Text>
          <TouchableOpacity style={styles.closedButton}>
            <Text style={styles.closedButtonText}>Closed</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default TicketScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16,
  },
  ticketId: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 12,
  },
  messageBox: {
    backgroundColor: "#111",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#333",
    maxWidth: "85%",
  },
  sender: {
    // fontWeight: "bold",
    color: "#fff",
    marginBottom: 6,
    fontSize: 12
  },
  message: {
    color: "#ccc",
    fontSize: 14,
    lineHeight: 20,
    textAlign :"right"
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#111",
  },
  alignRight: {
    textAlign: "right",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#111",
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  resolvedText: {
    color: "#888",
    fontSize: 14,
  },
  closedButton: {
    backgroundColor: "#f5a302",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  closedButtonText: {
    color: "#000",
    fontWeight: "bold",
  },
  noDataRow: { justifyContent: "center", margin: 140, width: "30%" },
  noDataText: { color: "#888", fontStyle: "italic" },
});
