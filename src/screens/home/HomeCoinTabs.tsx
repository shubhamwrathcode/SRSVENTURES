import React from 'react';
import {View, StyleSheet} from 'react-native';
import TouchableOpacityView from '../../common/TouchableOpacityView';
import {AppText, BLACK, EIGHT, FOURTEEN, NINE, SECOND, TWELVE, WHITE, YELLOW} from '../../common';
import {colors} from '../../theme/colors';
import {useAppSelector} from '../../store/hooks';
import {checkValue} from '../../helper/utility';
import FastImage from 'react-native-fast-image';
import { gainerIcon, spotTabIcon, starIcon } from '../../helper/ImageAssets';
import { borderWidth } from '../../theme/dimens';

interface HomeCoinTabsProps {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  isGuest?: boolean;
}

const HomeCoinTabs = ({
  isGuest = false,
  activeTab,
  setActiveTab,
}: HomeCoinTabsProps) => {
  const theme = useAppSelector(state => state.auth.theme);
  const languages = useAppSelector(state => {
    return state.account.languages;
  });
  return (
    <View style={styles.container}>
      <TouchableOpacityView
        style={[styles.tabContainer]}
        onPress={() => setActiveTab(0)}>
         <View style={{flexDirection: "row", alignItems: "center", gap: 6}}>
            <FastImage source={starIcon} resizeMode="contain" style={{width: 11, height: 11}} tintColor={activeTab !== 0 ? colors.disclaimDarText : colors.white}/>
          <AppText
          // type={NINE}
          
          // color={ activeTab === 0 ? theme ==="Dark" ? WHITE : BLACK: theme ==="Dark" ? BLACK : WHITE}
          style={[styles.tabName, {color: activeTab === 0 ? "#fff" :  colors.disclaimDarText}]}>
          {checkValue(languages?.favorite)}
        </AppText></View>
        {/* {activeTab === 0 && <View style={styles.bottomView} />} */}
      </TouchableOpacityView>
      <TouchableOpacityView
        style={[styles.tabContainer]}
        onPress={() => setActiveTab(1)}>
          <View style={{flexDirection: "row", alignItems: "center", gap: 6}}>
            <FastImage source={spotTabIcon} resizeMode="contain" style={{width: 11, height: 11}} tintColor={activeTab !== 1 ? colors.disclaimDarText : colors.white}/>
          <AppText
          // type={NINE}
          // color={ activeTab === 1 ? theme ==="Dark" ? WHITE : BLACK: theme ==="Dark" ? BLACK : WHITE}
          style={[styles.tabName, {color: activeTab === 1 ? "#fff" :  colors.disclaimDarText}]}>
          {checkValue(languages?.spot)}
        </AppText></View>
       
        {/* {activeTab === 0 && <View style={styles.bottomView} />} */}
      </TouchableOpacityView>
      <TouchableOpacityView
       style={[styles.tabContainer]}
        onPress={() => setActiveTab(2)}>
          <View style={{flexDirection: "row", alignItems: "center", gap: 6,}}>
            <FastImage source={gainerIcon} resizeMode="cover" style={{width: 14, height: 20}} tintColor={activeTab !== 2 ? colors.disclaimDarText : colors.white}/>
          <AppText
          // type={NINE}
          // color={ activeTab === 2 ? theme ==="Dark" ? WHITE : BLACK: theme ==="Dark" ? BLACK : WHITE}
          style={[styles.tabName, {color: activeTab === 2 ? "#fff" :  colors.disclaimDarText}]}>
          {checkValue(languages?.gainer)}
        </AppText></View>
       
        {/* {activeTab === 0 && <View style={styles.bottomView} />} */}
      </TouchableOpacityView>
      <TouchableOpacityView
        style={[styles.tabContainer]}
        onPress={() => setActiveTab(3)}>
          <View style={{flexDirection: "row", alignItems: "center", gap: 6}}>
          <FastImage source={gainerIcon} resizeMode="cover" style={{width: 14, height: 20, transform: [{rotateX: '45deg'}, {rotateZ: '1rad'}] }} tintColor={activeTab !== 3 ? colors.disclaimDarText : colors.white}/>
          <AppText
          // type={NINE}
          // color={ activeTab === 3 ? theme ==="Dark" ? WHITE : BLACK: theme ==="Dark" ? BLACK : WHITE}
          style={[styles.tabName, {color: activeTab === 3 ? "#fff" :  colors.disclaimDarText}]}>
          {checkValue(languages?.loser)}
        </AppText></View>
       
        {/* {activeTab === 0 && <View style={styles.bottomView} />} */}
      </TouchableOpacityView>
      {/* {!isGuest && (
        <TouchableOpacityView
          style={styles.tabContainer}
          onPress={() => setActiveTab(1)}>
          <AppText
            type={FOURTEEN}
            color={activeTab === 1 ? YELLOW : SECOND}
            style={styles.tabName}>
            {checkValue(languages?.favorite)}
          </AppText>
          {activeTab === 1 && <View style={styles.bottomView} />}
        </TouchableOpacityView>
      )} */}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 10,
    width: "100%",
    // justifyContent: "space-between",
  },
  tabContainer: {
    marginRight: 10,
    height: 28,
    width: "23%",
    justifyContent: "center",
    alignItems: "center",
    // paddingHorizontal: 10,
    // paddingRight:4,
    // paddingVertical: 3,
    borderRadius: 6
    // backgroundColor: colors.activeTab,
  },
  tabName: {
    fontSize:13,
    // color: "#292929"
  },
  // bottomView: {
  //   height: 2,
  //   width: '120%',
  //   marginTop: 3,
  //   borderRadius: 3,
  //   backgroundColor: colors.buttonBg,
  //   alignSelf: 'center',
  // },
});
export default HomeCoinTabs;
