import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import FastImage from 'react-native-fast-image';
import { AppText, BLACK, FIFTEEN, FOURTEEN, GREEN, MEDIUM, RED, SEMI_BOLD, TEN, TWELVE } from '../../common';
import { bitcoin_ic,  rectangleIcon } from '../../helper/ImageAssets';
import { colors } from '../../theme/colors';
import TouchableOpacityView from '../../common/TouchableOpacityView';
import { commonStyles } from '../../theme/commonStyles';
import NavigationService from '../../navigation/NavigationService';
import { SPOT_MARKET_SCREEN, WALLET_SCREEN } from '../../navigation/routes';
import { BASE_URL } from '../../helper/Constants';
import { useAppSelector } from '../../store/hooks';

const WIDTH = Dimensions.get('window').width;

const CoinCard = ({ data }) => {
  const theme = useAppSelector(state => state.auth.theme);
  // console.log(data, "data");
  // const isBTC = currency === 'BTC';

  return (
    <TouchableOpacityView style={[theme !== "Dark" ? styles.container :styles.containerDark]} activeOpacity={0.7} onPress={()=> NavigationService.navigate(WALLET_SCREEN, { coinDetail: data })}>
     <View style={styles.containerSecond}>
        <View style={{borderRadius: 15, overflow: "hidden"}}>
        <FastImage
          resizeMode="contain"
          style={styles.coinLogo}
          source={{ uri: BASE_URL + data?.icon_path}}
        />
        
        </View>
        
        <FastImage
          resizeMode="contain"
          style={styles.graph}
          source={rectangleIcon}
          // tintColor={colors.buttonDarkBg}
        />
      </View>
      
      <View style={styles.containerThird}>
        <View style={commonStyles.flexRow}>
        <AppText type={FIFTEEN} color={BLACK} style={{marginVertical: 6}}>
            {/* {languageValidation(item.base_currency)}{' '} */}
            {data?.base_currency_fullname} <AppText type={TEN} style={{color: "#FFFFFFB2"}}>{data?.quote_currency}</AppText>
          </AppText>
          <AppText type={TEN} weight={MEDIUM} color={BLACK}>
            {/* {languageValidation(item.base_currency)}{' '} */}
            {data?.buy_price}
          </AppText>
          <AppText type={FOURTEEN} weight={SEMI_BOLD} color={data?.change_percentage < 0 ? RED : GREEN} style={{marginVertical: 6}}>
            {/* {languageValidation(item.base_currency)}{' '} */}
            {data?.change_percentage}%
          </AppText>
        </View>
        {/* <View style={commonStyles.rowCenter}>
          <FastImage
            resizeMode="contain"
            style={styles.arrow}
            source={getArrowIcon()}
          />
          <AppText
            style={[
              styles.pChange,
              item.change < 0 && {
                color: colors.red,
              },
            ]}>
            {toFixedThree(item?.change)}
          </AppText>
        </View> */}
      </View>
      <View style={{width: "100%", borderRadius: 45, alignItems: "center", height: 22, backgroundColor: "#292929", alignSelf: "center"}}>
        <AppText color={BLACK}>Trade</AppText>
      </View>
    </TouchableOpacityView>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: colors.offWhite,
    padding: 12,
    borderRadius: 16,
    width: WIDTH * 0.42,
    // marginHorizontal: 5,
    borderColor: '#302F2F',
    borderWidth: 0.5,
    height: 160,
    justifyContent: 'space-between',
    overflow: "hidden"
  },
  containerDark: {
    // backgroundColor: '#18191DB2',
    padding: 12,
    borderRadius: 16,
    width: WIDTH * 0.42,
    // marginHorizontal: 5,
    borderColor: '#302F2F',
    borderWidth: 0.5,
    height: 160,
    justifyContent: 'space-between',
    overflow: "hidden"
  },
   coinLogo: {
    height: 30,
    width: 30,
  },
  graph: {
    position: "absolute",
    right: -31,
    top: -12,
    height: 100,
    width: 100,
    borderRadius: 20,
    // zIndex: 999,
  },
  // coinName: {},
  coinType: {
    marginLeft: 2,
  },
  pChange: {
    color: colors.green,
    fontSize: 8,
    marginLeft: 5,
  },
  containerSecond: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  containerThird: {flexDirection: 'row', justifyContent: 'space-between'},
  arrow: {
    height: 6,
    width: 6,
  },
});

export default CoinCard;


// import React from 'react';
// import {StyleSheet, View,Dimensions} from 'react-native';
// import FastImage from 'react-native-fast-image';
// import {
//   bitcoin_ic,
//   downGraphIcon,
//   downIcon,
//   rectangleIcon,
//   upGraphIcon,
//   upIcon,
// } from '../../helper/ImageAssets';
// import {AppText, BLACK, BOLD, FIFTEEN, FOURTEEN, GREEN, MEDIUM, NORMAL, SECOND, SEMI_BOLD, TEN} from '../../common';
// import {toFixedEight, toFixedThree} from '../../helper/utility';
// import {colors} from '../../theme/colors';
// import {BASE_URL} from '../../helper/Constants';
// import {CoinCardProps} from '../../helper/types';
// import {commonStyles} from '../../theme/commonStyles';
// import {useAppSelector} from '../../store/hooks';
// import TouchableOpacityView from '../../common/TouchableOpacityView';
// import { useNavigation } from '@react-navigation/native';
// import { NAVIGATION_BOTTOM_TAB_STACK, NAVIGATION_TRADE_STACK, TRADE_SCREEN } from '../../navigation/routes';
// import useLanguage from '../../hooks/useLanguage';
// const Width = Dimensions.get('window').width;
// const CoinCard = ({item}: CoinCardProps) => {
//   const {languageValidation} = useLanguage();
//   const navigation = useNavigation();
//   // const currency = useAppSelector(state => state?.home?.currency);
//   const currency = "BTC";
//   const getGraphIcon = () => {
//     if (item.change < 0) {
//       return downGraphIcon;
//     } else {
//       return upGraphIcon;
//     }
//   };
//   const getArrowIcon = () => {
//     if (item.change < 0) {
//       return downIcon;
//     } else {
//       return upIcon;
//     }
//   };

//   return (
//     <TouchableOpacityView
//       // onPress={() =>
//       //   navigation.navigate(NAVIGATION_BOTTOM_TAB_STACK, {
//       //     screen: NAVIGATION_TRADE_STACK,
//       //     params: {
//       //       screen:TRADE_SCREEN,
//       //       params: {
//       //          coinDetail: item,
//       //          path: "Spot"
//       //       },
//       //     },
//       //   })
//       // }x
//       style={[styles.container]}>
//       <View style={styles.containerSecond}>
        
//         <FastImage
//           resizeMode="contain"
//           style={styles.coinLogo}
//           source={bitcoin_ic}
//         />
        
//         <FastImage
//           resizeMode="contain"
//           style={styles.graph}
//           source={rectangleIcon}
//         />
//       </View>
      
//       <View style={styles.containerThird}>
//         <View style={commonStyles.flexRow}>
//         <AppText type={FIFTEEN} color={BLACK} style={{marginVertical: 6}}>
//             {/* {languageValidation(item.base_currency)}{' '} */}
//             {'BITCOIN'}
//           </AppText>
//           <AppText type={TEN} weight={MEDIUM} color={BLACK}>
//             {/* {languageValidation(item.base_currency)}{' '} */}
//             {'$220,88.05 '}
//           </AppText>
//           <AppText type={FOURTEEN} weight={SEMI_BOLD} color={GREEN} style={{marginVertical: 6}}>
//             {/* {languageValidation(item.base_currency)}{' '} */}
//             {'$+22,2,88 '}
//           </AppText>
//         </View>
//         {/* <View style={commonStyles.rowCenter}>
//           <FastImage
//             resizeMode="contain"
//             style={styles.arrow}
//             source={getArrowIcon()}
//           />
//           <AppText
//             style={[
//               styles.pChange,
//               item.change < 0 && {
//                 color: colors.red,
//               },
//             ]}>
//             {toFixedThree(item?.change)}
//           </AppText>
//         </View> */}
//       </View>
//       <View style={{borderWidth: 0.5, borderColor: '#F3BB2B', width: "50%", borderRadius: 5, alignItems: "center", height: 22}}>
//         <AppText style={{color: '#F3BB2B'}}>Trade</AppText>
//       </View>
//       {/* <AppText type={TEN} color={BLACK}>
//         {currency} {toFixedEight(45)}
//       </AppText> */}
//     </TouchableOpacityView>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     height: 160,
//     backgroundColor: colors.offWhite,
//     padding: 12,
//     marginHorizontal: 1,
//     borderRadius: 15,
//     borderWidth: 1,
//     borderColor: '#E9E9E9',
//     width : Width*0.42,
//     // elevation: 5
//   },
//   coinLogo: {
//     height: 30,
//     width: 30,
//   },
//   graph: {
//     position: "absolute",
//     right: -30,
//     top: -12,
//     height: 100,
//     width: 100,
//     borderRadius: 35,
//     // zIndex: 999,
//   },
//   // coinName: {},
//   coinType: {
//     marginLeft: 2,
//   },
//   pChange: {
//     color: colors.green,
//     fontSize: 8,
//     marginLeft: 5,
//   },
//   containerSecond: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   containerThird: {flexDirection: 'row', justifyContent: 'space-between'},
//   arrow: {
//     height: 6,
//     width: 6,
//   },
// });
// export default CoinCard;
