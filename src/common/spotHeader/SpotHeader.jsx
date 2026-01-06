import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import FastImage from 'react-native-fast-image'
import { barsIcon, download, menu, printIcon, Star } from '../../helper/ImageAssets'
import TradingDataModal from '../TradingDataModal/TradingDataModal'
import { colors } from '../../theme/colors'
import { AppText } from '../AppText'
import { toFixedThree } from '../../helper/utility'
import NavigationService from '../../navigation/NavigationService'

const SpotHeader = ({title, setCurrency, theme, change}) => {
  const [modalVisible,setModalVisible] = useState(false)
  return (
    <>
    <View style={styles.container}>
      <TouchableOpacity  style={[styles.miniContainer, { backgroundColor: theme !== "Dark" ? "#F5F5F5" :"#111114"}]} onPress={()=>setModalVisible(true)} activeOpacity={0.7}>
        <FastImage source={menu} style={styles.menu} resizeMode='contain' tintColor={ theme !== "Dark" ? colors.black : colors.white}/>
        <AppText style={[styles.title, {color:theme !== "Dark" ? "#222" : "#fff"}]}>{title}</AppText>
        <AppText style={{ color: change < 0 ? colors.red : colors.green }}>{toFixedThree(change)}%</AppText>
      </TouchableOpacity>
      <TouchableOpacity  style={[styles.miniContainer, { backgroundColor: theme !== "Dark" ? "#F5F5F5" :"#111114"}]} onPress={() => NavigationService.navigate('Trade_History')}>
        {/* <FastImage source={Star} style={styles.strr} resizeMode='contain'/>
        <FastImage source={barsIcon} style={styles.strr} resizeMode='contain' tintColor={ theme !== "Dark" ? colors.black : colors.white}/> */}
        <FastImage source={printIcon} style={styles.strr} resizeMode='contain' tintColor={ theme !== "Dark" ? colors.black : colors.white}/>
      </TouchableOpacity>
    </View>
    <TradingDataModal visible={modalVisible} onClose={()=>setModalVisible(false)} setCurrency={setCurrency} />
    </>
  )
}

export default SpotHeader

const styles = StyleSheet.create({
    container:{
        // backgroundColor:"#F5F5F5",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        paddingTop:20,
        paddingHorizontal:15
    },
    miniContainer:{
        flexDirection:"row",
        alignItems:"center"
    },
    strr:{
        height:20,
        width:20,
        marginRight:5
    },
    menu:{
        height:30,
        width:30
    },
    title:{
        fontSize:25,
        fontWeight:"600",
        
        marginHorizontal:10
    },
    percent:{
        // color:"#E86161"
    }
})