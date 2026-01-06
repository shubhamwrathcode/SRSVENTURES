import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, ImageBackground, Platform, UIManager, LayoutAnimation, Linking } from 'react-native';
import React, { useEffect, useState } from 'react'
import { appBg, arbitragebot1, arbitragebot2, arbitragebot3, externalLinkIcon, folder, Robot } from '../../helper/ImageAssets'
import HeaderArbitory from '../../common/headerArbitory/HeaderArbitory'
import FastImage from 'react-native-fast-image';
import ArbitoryModal from '../../common/arbitoryModal/ArbitoryModal';
import { useDispatch } from 'react-redux';
import { butBotPackage, getBotActivePackages, getBotPackageList } from '../../actions/walletActions';
import { useAppSelector } from '../../store/hooks';
import { SpinnerSecond } from '../../common/SpinnerSecond';
import { AppSafeAreaView, AppText, YELLOW } from '../../common';
import KeyBoardAware from '../../common/KeyboardAware';
import { colors } from '../../theme/colors';

const ArbitoryBot = () => {
    const dispatch = useDispatch();
    const theme = useAppSelector(state => state.auth.theme);
    const botPackageList = useAppSelector(state => state.wallet.botPackageList);
    const [botPackage, setBotPackage] = useState('');
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
    const [activeIndex, setActiveIndex] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        dispatch(getBotPackageList());
    }, []);


    const handleBotPackage = (item) => {
        setBotPackage(item);
        setModalVisible(true);
    };

    useEffect(() => {
        dispatch(getBotActivePackages());
    }, []);


    const handleBuyPackage = (data) => {
        dispatch(butBotPackage(data));
    }

    console.log(botPackage, "botPackage");


   
    const plans = [
        {
            title: "Fipnxt Launch",
            range: "$100 - $300",
            income: "Monthly Return from your investment",
            yearly: "$100 / yearly",
            image: arbitragebot1 // 🛠 Replace with actual image paths
        },
        {
            title: "Fipnxt Cruise",
            range: "$300 - $5000",
            income: "Monthly Return from your investment",
            yearly: "$300 / yearly",
            image: arbitragebot2,
        },
        {
            title: "Fipnxt Turbo",
            range: "$500 - $10000",
            income: "Monthly Return from your investment",
            yearly: "$500 / yearly",
            image: arbitragebot3,
        },
        {
            title: "Fipnxt Turbo",
            range: "$500 - $10000",
            income: "Monthly Return from your investment",
            yearly: "$500 / yearly",
            image: arbitragebot3,
        },
    ];

    const toggleExpand = (index) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setActiveIndex(activeIndex === index ? null : index);
    };

    const PlanCard = ({i, item, theme}) => (
        <View style={[styles.card, {backgroundColor: theme === "Dark" && colors.white_fifteen}]}>
            <AppText style={[styles.title]}>{item?.name}</AppText>
            <Text style={[styles.yearly]}>{item?.price} {"INR + 18% GST"}</Text>
            {/* <Text style={[styles.range, {color: theme !== "Dark" ? "#222" : "#fff"}]}>{item?.range}</Text> */}
            {/* <Text style={[styles.range, { fontSize: 13, color: theme !== "Dark" ? "#222" : "#fff" }]}>{'Trade Capacity'}</Text> */}
            <Text style={styles.yearly}>{item?.validityDays} Days</Text>
            <Image source={i === 0 ? arbitragebot1 : i === 1 ? arbitragebot2 : i === 2 ? arbitragebot3 : arbitragebot1 } style={styles.image} resizeMode="contain" />
            <TouchableOpacity style={styles.button} onPress={()=>handleBotPackage(item)}>
                <Text style={styles.buttonText}>Buy</Text>
            </TouchableOpacity>
        </View>
    );
    return (
        <AppSafeAreaView source={theme !== "Dark" && appBg} style={{backgroundColor : theme === "Dark" && "#000000"}}>
            <KeyBoardAware>
            <HeaderArbitory title="Our Fiptrade BOT Subscriptions" theme={theme}/>
            <TouchableOpacity style={{flexDirection: "row", gap: 5, alignSelf: "center", alignItems: "center", marginVertical: 20}} onPress={() => Linking.openURL('https://gatbits.com/')}>
        <AppText color={YELLOW}>How it works</AppText>
        <FastImage
          source={externalLinkIcon}
          resizeMode="contain"
          style={{ width: 10, height: 10 }}
          tintColor={theme === "Dark" ? colors.buttonDarkBg : colors.black}
        />
      </TouchableOpacity>
            {/* <ScrollView contentContainerStyle={styles.scrollContent}> */}
                {botPackageList.map((plan, i) => {
                    console.log(i, "index");
                    return (
                        <PlanCard i={i} item={plan} theme={theme}/>
                    )
                   
})}
                {/* <View style={[{ paddingVertical: 10, marginVertical: 20, borderRadius: 10, marginHorizontal: 15, }]}>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10 }}>Recent Plans</Text>
                    <View style={{
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.2,
                        shadowRadius: 4,
                        elevation: 5,
                        backgroundColor: theme !== "Dark" ?  "#fff" : colors.white_fifteen,
                         borderRadius: 10, paddingHorizontal: 10
                    }}>
                        <View style={{ flexDirection: 'row', paddingVertical: 13, borderBottomWidth: 0.4, borderColor: '#D4D4D4', paddingHorizontal: 10, justifyContent: 'space-between' }}>
                            <Text style={{ flex: 1, fontWeight: 'bold' }}>Registration Time(UTC)</Text>
                            <Text style={{ flex: 1, fontWeight: 'bold' }}>UID</Text>
                            <Text style={{ flex: 1, fontWeight: 'bold' }}>Advance KYC Tim</Text>
                        </View>

                        <View style={{ alignItems: 'center', paddingVertical: 70, justifyContent: "center" }}>
                            <FastImage source={folder} style={{ width: 80, height: 80, marginBottom: 10 }} />
                            <Text>No Data</Text>
                        </View>
                    </View>
                </View> */}
                      
                {/* <View>
                    <View style={styles.faqContainer}>
                        <Text style={styles.faqHeading}>FAQ</Text>
                        {faqs.map((item, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.faqCard,
                                    activeIndex === index && styles.faqCardActive,
                                ]}
                            >
                                <TouchableOpacity onPress={() => toggleExpand(index)} style={styles.faqQuestionRow}>
                                    <Text style={styles.faqQuestion}>{item.question}</Text>
                                    <Text style={styles.faqArrow}>{activeIndex === index ? '▲' : '▼'}</Text>
                                </TouchableOpacity>
                                {activeIndex === index && (
                                    <Text style={styles.faqAnswer}>{item.answer}</Text>
                                )}
                            </View>
                        ))}
                    </View>

                </View> */}
                </KeyBoardAware>
            {/* </ScrollView> */}
            <ArbitoryModal visible={modalVisible} onClose={()=>setModalVisible(false)} data={botPackage} onBuy={handleBuyPackage} theme={theme}/>
                <SpinnerSecond />
        </AppSafeAreaView>
    )
}

export default ArbitoryBot

const styles = StyleSheet.create({
    background: {
        flex: 1,
        marginTop: 8,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    card: {
        // backgroundColor: '#fff',
        marginHorizontal: 16,
        marginVertical: 10,
        borderRadius: 10,
        padding: 16,
        alignItems: 'center',
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.2,
        // shadowRadius: 4,
        // elevation: 1,
        borderWidth: 0.7,
        borderColor: '#EABE53'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
       color: "#222",
        marginBottom: 6,
        backgroundColor: "#EABE53",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10
    },
    income: {
        textAlign: 'center',
        fontSize: 14,
        
        fontWeight: "600"
    },
    range: {
        fontSize: 14,
        marginVertical: 2,
        // color: '#222',
        fontWeight: "600"
    },
    yearly: {
        fontWeight: '600',
        fontSize: 14,
        marginVertical: 6,
        color: '#EABE53',
    },
    image: {
        width: 120,
        height: 120,
        // resizeMode: 'ṣtretch',
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#EABE53',
        paddingVertical: 10,
        paddingHorizontal: 60,
        borderRadius: 6,
        position: "relative",
        marginTop: -10
    },
    buttonText: {
        fontWeight: 'bold',
        color: '#000',
    },
    faqContainer: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    faqHeading: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    faqCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    faqCardActive: {
        borderColor: '#D4D4D4',
    },
    faqQuestionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    faqQuestion: {
        fontSize: 15,
        fontWeight: '500',
        color: '#222',
        flex: 1,
        paddingRight: 8,
    },
    faqAnswer: {
        marginTop: 10,
        fontSize: 14,
        color: '#444',
        lineHeight: 20,
    },
    faqArrow: {
        fontSize: 18,
        color: '#666',
    },


})