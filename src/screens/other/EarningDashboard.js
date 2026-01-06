import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { AppText, SEMI_BOLD, YELLOW } from "../../common";
import FastImage from "react-native-fast-image";
import { folder, searchIcon, trxIcon } from "../../helper/ImageAssets";
import { colors } from "../../theme/colors";
import moment from "moment";

const EarningDashboard = ({ theme, earningPortfolio }) => {

  console.log(earningPortfolio, 'earningPortfolio');

  const renderItem = ({item}) => {
    return (
<View style={[styles.myView, {borderColor: theme !== "Dark" ? "#D4D4D4" : "#595959"}]}>
        <AppText>{item?.currency}</AppText>
        <View style={{alignItems: "center", width: 100}}>
        <AppText>{item?._id}</AppText>
        <AppText color={YELLOW}>Plan Id</AppText>
        </View>
        
        <View style={{alignItems: "center", width: 100}}>
        <AppText>{item?.total_earned}</AppText>
        <AppText color={YELLOW}>Total earned</AppText>
        </View>
        <View style={{alignItems: "center", width: 100}}>
        <AppText>{item?.payout_count}</AppText>
        <AppText color={YELLOW}>Payout</AppText>
        </View>
        <View style={{alignItems: "center", width: 100}}>
        <AppText>{moment(item?.last_payout_date).format("lll")}</AppText>
        <AppText color={YELLOW}>Last Payout</AppText>
        </View>
      </View>
    )
  }
  return (
    <View>
      {/* <View
            style={{
              marginTop: 15,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding:0
              // backgroundColor:"orange"
            }}
          >
            <AppText>Earning Bonus</AppText>
            <View style={styles.searchView}>
              <FastImage
                source={searchIcon}
                tintColor={"#787878"}
                resizeMode="contain"
                style={{ width: 12, height: 12,width:"20%" }}
              />
              <TextInput
                placeholder="Search"
                placeholderTextColor={"#787878"}
                style={{ fontSize: 10, paddingRight:10,color:"#222",width:'80%', }}
              />
            </View>
        </View> */}

      {/* <Text style={styles.label}>Choose Currency</Text>
        <View style={styles.container}> */}
      {/* Left Section - Choose Currency */}
      {/* <View style={styles.section}>
        <View style={styles.rowAlign}>
          <FastImage
            source={trxIcon}
            style={styles.currencyIcon}
          />
          <View>
            <Text style={styles.currencyText}>USDT</Text>
            <Text style={styles.subText}>(TetherUS)</Text>
          </View> */}
      {/* <AntDesign name="down" size={14} color="#000" style={{ marginLeft: 5 }} /> */}
      {/* </View>
      </View> */}

      {/* Center Section - Subscription Amount */}
      <AppText style={{marginTop: 10}} weight={SEMI_BOLD}>Earning Bonus Portfolio</AppText>
      <FlatList data={earningPortfolio} extraData={(item) => item?._id} horizontal renderItem={renderItem} ListEmptyComponent={() => {
        return(
          <View style={{height: 80, marginLeft: 120, justifyContent: "center"}}><FastImage source={folder} resizeMode="contain" style={{width: 60, height: 60}} /><AppText >No Data</AppText></View>
        )
      }}/>
      
      {/* <View style={styles.section}>
        <Text style={styles.amount}>0.00000 USDT</Text>
        <Text style={styles.bonus}>+ 0.00000</Text>
        <Text style={styles.subText}>My Total Subscription Amount</Text>
      </View> */}

      {/* Right Section - Bonus Overview */}
      {/* <View style={styles.section}>
        <Text style={styles.rightLabel}>My Earning Bonus Overview</Text>
        <Text style={styles.totalText}>
          Total: <Text style={styles.amount}>0.00000 USDT</Text>
        </Text>
        <Text style={styles.bonus}>+ 0.00000</Text>

        <Text style={[styles.totalText, { marginTop: 8 }]}>
          Total: <Text style={styles.amount}>0.00000 USDT</Text>
        </Text>
        <Text style={styles.bonus}>+ 0.00000</Text>
      </View>
    </View> */}

      {/* <View style={{ borderWidth:0.4,borderColor:"#D4D4D4" ,paddingVertical:10,paddingHorizontal:10,marginVertical:20,borderRadius:10}}>
  <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10, color: theme !== "Dark" ?"#222" : colors.white }}>Earning Bonus Portfolio</Text>

  <View style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 0.4, borderColor: '#D4D4D4' }}>
    <Text style={{ flex: 1, fontWeight: 'bold',color:"#222" }}>S.No</Text>
    <Text style={{ flex: 1, fontWeight: 'bold',color:"#222" }}>Currency</Text>
    <Text style={{ flex: 1, fontWeight: 'bold',color:"#222" }}>Wallet</Text>
    <Text style={{ flex: 1, fontWeight: 'bold',color:"#222" }}>Durations</Text>
  </View>


  <View style={{ alignItems: 'center', paddingVertical: 40 ,justifyContent:"center"}}>
    <FastImage source={folder} style={{ width: 80, height: 80, marginBottom: 10 }} />
    <Text style={{color:"#222"}}>No Data</Text>
  </View>
</View> */}
    </View>
  );
};

export default EarningDashboard;

const styles = StyleSheet.create({
  searchView: {
    flexDirection: "row",
    // justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00000033",
    width: "34%",
    borderRadius: 30,
    height: 35,
    padding: 0,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    // padding: 16,
    // alignItems: 'center',
    // backgroundColor: '#fff',
    marginTop: 10,
  },
  section: {
    flex: 1,
    paddingHorizontal: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    color: "#222",
  },
  rowAlign: {
    flexDirection: "row",
    alignItems: "center",
  },
  currencyIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
  },
  currencyText: {
    fontWeight: "bold",
    fontSize: 10,
  },
  subText: {
    fontSize: 12,
    color: "#555",
  },
  amount: {
    fontSize: 10,
    fontWeight: "bold",
  },
  bonus: {
    fontSize: 10,
    color: "#222",
  },
  rightLabel: {
    fontSize: 8,
    fontWeight: "600",
    color: "#F4A300",
    marginBottom: 8,
  },
  totalText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#000",
  },
  myView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    padding: 10,
    marginTop: 20,
    borderRadius: 10,
    marginBottom: 100
  },
});
