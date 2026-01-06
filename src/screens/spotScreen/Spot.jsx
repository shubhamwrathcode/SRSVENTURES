import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import { useCallback, useContext, useEffect, useRef, useState } from "react";

import Ionicons from "react-native-vector-icons/Ionicons";
import WebView from "react-native-webview";
import SpotHeader from "../../common/spotHeader/SpotHeader";
import FastImage from "react-native-fast-image";
import {
  BarTrading,
  binIcon,
  checkIc,
  downIcon,
  folder,
  upDownIc,
  upIcon,
} from "../../helper/ImageAssets";
import { useAppSelector } from "../../store/hooks";
import {
  multiply,
  percentCalculation,
  toFixedEight,
  toFixedFive,
  toFixedSix,
  toFixedThree,
  twoFixedTwo,
} from "../../helper/utility";
import { colors } from "../../theme/colors";
import CustomDropdown from "../../common/CustomDropdown";
import RBSheet from "react-native-raw-bottom-sheet";
import { universalPaddingHorizontal } from "../../theme/dimens";
import {
  AppText,
  Button,
  CommonModal,
  Input,
  SEMI_BOLD,
  THIRTEEN,
} from "../../common";
import { BASE_URL, placeHolderText, titleText } from "../../helper/Constants";
import {
  setBuyOrders,
  setCoinData,
  setOpenOrders,
  setRandom,
  setSellOrders,
  setSocket,
} from "../../slices/homeSlice";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { connect } from "socket.io-client";
import { useDispatch } from "react-redux";
import LinearGradient from "react-native-linear-gradient";
import {
  DEPOSIT_WALLET_SCREEN,
  KYC_STATUS_SCREEN,
  TRANSFER_SCREEN,
  WITHDRAW_Coin_SCREEN,
} from "../../navigation/routes";
import { cancelOrder, placeOrder } from "../../actions/homeActions";
import NavigationService from "../../navigation/NavigationService";
import PopupModal from "../home/Model";
import { setLoading } from "../../slices/authSlice";
import moment from "moment";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import { SocketContext } from "../../SocketProvider";
import { ChartContext } from "../../ChartProvider";

const orderBookData = Array(5).fill({
  price: "105,248.47",
  size: "2.54K",
});
const Width = Dimensions.get("window").width;

// const socket = connect(BASE_URL, {
//   transports: ["websocket"],
//   forceNew: true,
//   autoConnect: true,
//   upgrade: false,
//   rejectUnauthorized: false,
//   reconnectionAttempts: 5,
// });

export const DataLimit = [
  {
    id: "0.1",
    name: "Limit",
  },
  {
    id: "0.1",
    name: "Market",
  },
];

export const Data = [
  {
    label: "0.1",
    value: "0.1",
  },
  {
    label: "0.01",
    value: "0.01",
  },
  {
    label: "0.001",
    value: "0.001",
  },
  {
    label: "0.0001",
    value: "0.0001",
  },
  {
    label: "0.00001",
    value: "0.00001",
  },
  {
    label: "0.000001",
    value: "0.000001",
  },
];

const Spot = () => {
  const route = useRoute();
  const { startEmit } = useContext(SocketContext);
  const dispatch = useDispatch();
  const webview = useRef(null);
  const wsRef = useRef(null);
  const currentSubscriptionRef = useRef(null);
  const reconnectIntervalRef = useRef(null);
  const rbSheetNumber = useRef();
  const rbSheetlimit = useRef();
  const theme = useAppSelector((state) => state.auth.theme);
  const coinData = useAppSelector((state) => state.home.coinData);
  const coinBalance = useAppSelector((state) => state.home.coinBalance);
  const userData = useAppSelector((state) => state.auth.userData);
  const socket = useAppSelector((state) => state.home.socket);
  const buyOrders = useAppSelector((state) => state.home.buyOrders);
  const sellOrders = useAppSelector((state) => state.home.sellOrders);
  const openOrders = useAppSelector((state) => state.home.spotOpenOrders);
  const [currency, setCurrency] = useState(null);
  const [currencyData, setCurrencyData] = useState(null);

  const _url = `https://gatbits.com/chart/${
    theme === "Dark" ? "dark" : "light"
  }/`;
  
  const [chartUri, setChartUri] = useState("");
  const [initialLoadDone, setInitialLoadDone] = useState(false);
  // console.log(coinBalance, "coinBalance");

  // // --- Aggressive preload chart URL when coinData is available ---
  // useEffect(() => {
  //   if (coinData?.[0] && !preloadedUrl) {
  //     const firstCoin = coinData[0];
  //     const preloadUrl = `https://gatbits.com/chart/${
  //       theme === "Dark" ? "dark" : "light"
  //     }/${firstCoin.base_currency}_${firstCoin.quote_currency}`;
  //     setPreloadedUrl(preloadUrl);

  //     // Ultra-aggressive preload with multiple strategies
  //     const preloadPromises = [
  //       fetch(preloadUrl, {
  //         method: "GET",
  //         cache: "force-cache",
  //         headers: {
  //           "Cache-Control": "max-age=3600",
  //           Pragma: "cache",
  //         },
  //       }),
  //       fetch(preloadUrl, {
  //         method: "HEAD",
  //         cache: "reload",
  //       }),
  //       // Preload with different cache strategy
  //       fetch(preloadUrl, {
  //         method: "GET",
  //         cache: "default",
  //       }),
  //     ];

  //     Promise.allSettled(preloadPromises).catch(() => {});
  //   }
  // }, [coinData, theme, preloadedUrl]);

  // --- Scenario 1: Direct visit → pick first coin ---
  useEffect(() => {
    if (!route?.params?.coinDetail && !currency && coinData?.[0]) {
      console.log(
        "🔵 Scenario 1: Direct entry → setting currency to coinData[0]",
        coinData[0]
      );
      setCurrency(coinData[0]);
      setAmount("");
      setPrice("");
      setActivePercentage("");
      
      if (webview.current && initialLoadDone) {
        changeSymbolChart(`${coinData[0].base_currency}_${coinData[0].quote_currency}`)
      }else{
        setChartUri(`${_url}${coinData[0].base_currency}_${coinData[0].quote_currency}`);

      }
      // 
    }
  }, [coinData, currency, route?.params?.coinDetail]);

  // --- Scenario 2: Navigation with coinDetail ---
  useEffect(() => {
    if (route?.params?.coinDetail) {
      console.log(
        "🟢 Scenario 2: Navigation → setting currency to route param",
        route.params.coinDetail
      );
      setCurrency(route.params.coinDetail);
      setAmount("");
      setPrice("");
      setActivePercentage("");
      const coinData = route.params.coinDetail
      if (webview.current && initialLoadDone) {
      changeSymbolChart(`${route?.params?.coinDetail.base_currency}_${route?.params?.coinDetail.quote_currency}`)
      }else{
        setChartUri(`${_url}${coinData.base_currency}_${coinData.quote_currency}`);

      }
    }
  }, [route?.params?.coinDetail]);

  // --- Scenario 3: Manual change ---
  const handleCurrencyChange = (coin) => {
    setCurrency(coin);
    if (webview.current) {
    changeSymbolChart(`${coin?.base_currency}_${coin?.quote_currency}`)
    }else{
      setChartUri(`${_url}${coin.base_currency}_${coin.quote_currency}`);

    }
    setAmount("");
    setPrice("");
    setActivePercentage("");
    // setChartLoading(true);
    // setShowPlaceholder(true);
    // setWebViewReady(false);

    // // Preload the new chart URL immediately with aggressive caching
    // const newUrl = `https://gatbits.com/chart/${
    //   theme === "Dark" ? "dark" : "light"
    // }/${coin.base_currency}_${coin.quote_currency}`;

    // // Multiple preload strategies
    // fetch(newUrl, {
    //   method: "GET",
    //   cache: "force-cache",
    //   headers: {
    //     "Cache-Control": "max-age=3600",
    //     Pragma: "cache",
    //   },
    // }).catch(() => {});

    // // Also try with different cache strategy
    // fetch(newUrl, {
    //   method: "HEAD",
    //   cache: "reload",
    // }).catch(() => {});
  };

  // --- Keep selected currency updated with socket ---
  useEffect(() => {
    if (!currency || !coinData) return;

    // Build symbol if not present (navigation / manual objects)
    const symbol =
      currency.symbol ?? `${currency.base_currency}${currency.quote_currency}`;

    const updated = coinData.find(
      (c) => c.base_currency === currency.base_currency
    );

    if (updated) {
      console.log("⚡ Socket update → updating currencyData for", symbol);
      setCurrencyData(updated);
    } else {
      console.log("❌ No match found in coinData for", symbol);
    }
  }, [coinData, currency]);

  // --- Save webview in redux for later use ---
  // useEffect(() => {
  //   if (webview.current) {
  //     dispatch(setSpotWebView(webview.current));
  //   }
  // }, []);

  // --- Safe destructuring ---
  const {
    base_currency,
    base_currency_id,
    quote_currency,
    quote_currency_id,
    change_percentage,
    _id,
    buy_price,
    high,
    low,
    volume,
  } = currencyData ?? {};
  const { skip_buy_sell, id, kycVerified } = userData ?? "";



  const [activeTab, setActiveTab] = useState(1);
  const [tab, setTab] = useState("Buy");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");
  const [isLimit, setIsLimit] = useState(true);
  const [isBuy, setIsBuy] = useState(true);
  const [total, setTotal] = useState("");
  // const [chartLoading, setChartLoading] = useState(true);
  // const [preloadedUrl, setPreloadedUrl] = useState(null);
  // const [showPlaceholder, setShowPlaceholder] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [webViewReady, setWebViewReady] = useState(false);
  const [numberSelectLimit, setNumberLimit] = useState("Limit");
  const [activePercentage, setActivePercentage] = useState("");
  const [balance, setBalance] = useState(0);
  const [_balance, _setBalance] = useState(0);
  const [numberSelect, setNumberSelect] = useState("0.0001");
  const [isConfirm, setIsConfirm] = useState(false);
  const [visible, setVisible] = useState(false);
  const lastSixObjects = sellOrders && sellOrders?.slice(-6);
  const lastTenObjects = sellOrders && sellOrders?.slice(-12);
  const startingSixObjects = buyOrders && buyOrders?.slice(0, 6);
  const startingTenObjects = buyOrders && buyOrders?.slice(0, 12);

  const binanceEndpoint = "wss://stream.binance.com:9443/ws";

  const headers = [
    "Sr no.",
    "Date/Time",
    "Currency Pair",
    "Side",
    "Price",
    "Quantity",
    "Filled",
    "Total",
    "Status",
    "Action",
  ];

  // console.log(wsRef,"wsRef");

  // focus/unfocus only switches between exchange and market
  useFocusEffect(
    useCallback(() => {
      console.log("📌 Spot Screen Focused");

      return () => {
        console.log("📌 Spot Screen Unfocused → back to 3s interval");
        startEmit(3000);
      };
    }, [startEmit])
  );

  // handle coinData readiness separately
  useEffect(() => {
    if (!userData?._id || !(currency || coinData[0])) return;

    const data = {
      message: "exchange",
      userId: userData?._id,
      base_currency_id:
        currency?.base_currency_id || coinData[0]?.base_currency_id,
      quote_currency_id:
        currency?.quote_currency_id || coinData[0]?.quote_currency_id,
    };

    console.log("📌 CoinData ready → start 1s exchange emit");
    startEmit(1000, data);
  }, [currency, startEmit]);

  useEffect(() => {
    if (Object.keys(coinBalance || {}).length === 0) return;
    setBalance(coinBalance?.quote_currency_balance || 0);
    _setBalance(coinBalance?.base_currency_balance || 0);
  }, [coinBalance]);

  const subscribeToPair = (pair) => {
    setSellOrders([]);
    setBuyOrders([]);
    // setRecentTrade([]);
    if (wsRef?.current?.readyState !== WebSocket.OPEN) {
      wsRef.current.onopen = () => subscribeToPair(pair);
      return;
    } else {
      const data = `${pair?.base_currency.toLowerCase()}${pair?.quote_currency.toLowerCase()}`;
      const stream = `${data}@depth20`;

      // Unsubscribe from the current stream if there's an active subscription
      if (currentSubscriptionRef.current) {
        const unsubscribeMsg = {
          method: "UNSUBSCRIBE",
          params: [currentSubscriptionRef.current],
          id: 1,
        };
        wsRef.current.send(JSON.stringify(unsubscribeMsg));
      }

      // Subscribe to the new pair
      const subscribeMsg = {
        method: "SUBSCRIBE",
        params: [stream],
        id: 1,
      };
      wsRef.current.send(JSON.stringify(subscribeMsg));
      currentSubscriptionRef.current = stream; // Update the current subscription
    }
  };

  const transformBid = (bid) => ({
    _id: new Date().getTime().toString(36), // Unique ID for the order
    side: "BUY",
    price: parseFloat(bid[0]),
    quantity: parseFloat(bid[1]),
    filled: 0,
    remaining: parseFloat(bid[1]),
    maker_fee: 0.1,
    taker_fee: 0.1,
    status: "PENDING",
    transaction_fee: 0.1,
    tds: 1,
    __v: 0,
  });

  const transformAsk = (ask) => ({
    _id: new Date().getTime().toString(36), // Unique ID for the order
    side: "SELL",
    price: parseFloat(ask[0]),
    quantity: parseFloat(ask[1]),
    filled: 0,
    remaining: parseFloat(ask[1]),
    maker_fee: 0.1,
    taker_fee: 0.1,
    status: "PENDING",
    transaction_fee: 0,
    tds: 0,
    order_by: "BOT",
    __v: 0,
  });

  const connectWebSocket = () => {
    const ws = new WebSocket(binanceEndpoint);
    console.log("📡 WebSocket", ws);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("📡 WebSocket connected");
      // console.log(currency,"currency");
      // console.log(coinData[0],"coinData[0]");
      if (currency || coinData[0]) {
        subscribeToPair(currency || coinData[0]);
      }
    };

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      if (message?.bids?.length > 0 && message?.asks?.length > 0) {
        const transformedBids = message.bids.map(transformBid);
        const transformedAsks = message.asks.map(transformAsk);
        // console.log(transformedBids,"transformedBids");
        // console.log(transformedAsks,"transformedAsks");

        dispatch(setBuyOrders(transformedBids));
        dispatch(setSellOrders(transformedAsks?.reverse()));

        const MIN_QTY = 0.0001;
        const fakeTrades = [];

        for (let i = 0; i < 5; i++) {
          const isBuy = Math.random() > 0.5;
          const orders = isBuy ? transformedBids : transformedAsks;
          const selected = orders[Math.floor(Math.random() * orders.length)];
          if (!selected) continue;

          const rawQty = Math.random() * selected.quantity;
          const qty = Math.max(rawQty, MIN_QTY);
          const quantity = parseFloat(qty.toFixed(4));

          const trade = {
            side: isBuy ? "BUY" : "SELL",
            price: selected.price,
            quantity,
            time: new Date().toLocaleTimeString("en-GB", { hour12: false }),
          };
          fakeTrades.push(trade);
        }

        // setRecentTrade((prev) => {
        //     const updated = [...fakeTrades, ...prev];
        //     return updated.slice(0, 50);
        // });
      }
    };

    ws.onerror = (e) => {
      console.warn("❌ WebSocket error:", e);
    };

    ws.onclose = () => {
      console.warn("🔌 WebSocket closed. Reconnecting...");
      reconnectIntervalRef.current = setTimeout(() => {
        connectWebSocket();
      }, 3000);
    };
  };

  useEffect(() => {
    if ((currency || coinData[0]) && wsRef.current !== null) {
      subscribeToPair(currency || coinData[0]);
    }
  }, [currency]);

  useEffect(() => {
    console.log("Websocket useeffect");
    if (wsRef.current === null) {
      console.log("Websocket inside");

      connectWebSocket();
    }

    return () => {
      console.log("Websocekt closed return");
      if (wsRef.current) {
        try {
          wsRef.current.close();
          console.log("Websocekt closed");
        } catch (e) {
          console.warn("Failed to close WebSocket on unmount");
        }
      }
      clearTimeout(reconnectIntervalRef.current);
    };
  }, [binanceEndpoint]);

  // const [selectedPercent, setSelectedPercent] = useState(null);

  // console.log(currency, "currency");

  // useEffect(() => {
  //   setPrice(toFixedEight(buy_price));
  // }, [buy_price, isLimit]);

  // console.log(coinData, "coinData");

  // useFocusEffect(
  //   useCallback(() => {
  //     if (!socket) return;

  //     let data = {
  //       message: "exchange",
  //       userId: id,
  //       base_currency_id,
  //       quote_currency_id,
  //     };

  //     if (id && base_currency_id && quote_currency_id) {
  //       socket.emit("message", data);
  //       console.log("📤 event exchange emitted:", data);
  //       setBalance(0);
  //       dispatch(setOpenOrders([]));
  //     }
  //   }, [socket, base_currency_id, quote_currency_id, id])
  // );

  // ✅ Listen for socket messages
  // useEffect(() => {
  //   if (!socket) return;

  //   const handleMessage = (res) => {
  //     // console.log("📩 Socket message received:", res);
  //     setBalance(res?.balance?.quote_currency_balance);
  //     _setBalance(res?.balance?.base_currency_balance);

  //     dispatch(setOpenOrders(res?.open_orders ?? []));
  //     // dispatch(setCoinData(res?.pairs ?? []));
  //   };

  //   socket.on("message", handleMessage);

  //   return () => {
  //     socket.off("message", handleMessage);
  //   };
  // }, [socket]);

  // ✅ Keep emitting every 500ms (exchange updates)
  // useEffect(() => {
  //   if (!socket) return;

  //   const interval = setInterval(() => {
  //     if (id && base_currency_id && quote_currency_id) {
  //       let data = {
  //         message: "exchange",
  //         userId: id,
  //         base_currency_id,
  //         quote_currency_id,
  //       };
  //       socket.emit("message", data);
  //       // console.log("🔄 exchange refresh");
  //     }
  //   }, 500);

  //   return () => clearInterval(interval);
  // }, [socket, base_currency_id, quote_currency_id, id]);

  // ✅ Switch balance based on isBuy
  // useEffect(() => {
  //   if (isBuy && _balance) {
  //     setBalance(_balance?.quote_currency_balance);
  //   } else if (_balance) {
  //     setBalance(_balance?.base_currency_balance);
  //   }
  // }, [isBuy, _balance]);

  useEffect(() => {
    if (base_currency) {
      let data = { currency_id: base_currency_id };
      // dispatch(getFeeDetails(data));
    }
  }, [base_currency_id]);

  const handleAmount = (text) => {
    setPrice(text?.toString());
    setTotal(multiply(text, amount));
  };

  const handleQty = (text) => {
    if (/^\d{0,8}(\.\d{0,8})?$/.test(text) || text === "") {
      setAmount(text?.toString());
      // setTotal(multiply(text, price));
    }

    // setAmount(text?.toString());
  };

  // useEffect(() => {
  //   if (isBuy && _balance) {
  //     setBalance(_balance?.quote_currency_balance);
  //   } else {
  //     setBalance(_balance?.base_currency_balance);
  //   }
  // }, [isBuy, _balance]);

  const handleTotalPercentage = (value) => {
    setActivePercentage(value);
    if (isBuy) {
      const val = percentCalculation(
        coinBalance?.quote_currency_balance || 0,
        value
      );
      const finalQuantity = toFixedSix(
        val / (isLimit ? price || buy_price : buy_price)
      );

      handleQty(finalQuantity || 0);
      // handleTotal(percentCalculation(coinBalance?.quote_currency_balance || 0, value));
    } else {
      handleQty(
        percentCalculation(coinBalance?.base_currency_balance || 0, value)
      );
    }
  };

  const handleTotal = (text) => {
    const qty = Number(text) / Number(price);
    setAmount(qty?.toString());
    setTotal(multiply(price, qty));
  };

  const selectNumberLimitOn = (item) => {
    setNumberLimit(item.name);
    if (item.name == "Limit") {
      setIsLimit(true);
    } else {
      setIsLimit(false);
    }
  };

  const onSubmit = () => {
    if (kycVerified !== 2) {
      NavigationService.navigate(KYC_STATUS_SCREEN);
      return;
    }
    if (skip_buy_sell) {
      let data = {
        base_currency_id: base_currency_id,
        order_type: isLimit ? "LIMIT" : "MARKET",
        price: !isLimit ? buy_price : isLimit && price ? price : buy_price,
        quantity: amount,
        quote_currency_id: quote_currency_id,
        side: isBuy ? "BUY" : "SELL",
      };
      dispatch(placeOrder(data, setVisible));

      // setTimeout(() => {
      //   let _data = {
      //     message: "exchange",
      //     userId: id,
      //     base_currency_id: base_currency_id,
      //     quote_currency_id: quote_currency_id,
      //   };

      //   if (id && base_currency_id && quote_currency_id) {
      //     socket?.emit("exchange", _data);
      //     console.log("event name exchange emitted");
      //   }
      // }, 2000);
    } else {
      setIsConfirm(true);
    }
  };

  const onConfirm = () => {
    let data = {
      base_currency_id: base_currency_id,
      order_type: isLimit ? "LIMIT" : "MARKET",
      price: !isLimit ? buy_price : isLimit && price ? price : buy_price,
      quantity: amount,
      quote_currency_id: quote_currency_id,
      side: isBuy ? "BUY" : "SELL",
    };
    dispatch(placeOrder(data, setVisible));
    setTimeout(() => {
      let _data = {
        message: "exchange",
        userId: id,
        base_currency_id: base_currency_id,
        quote_currency_id: quote_currency_id,
      };

      if (id && base_currency_id && quote_currency_id) {
        socket?.emit("exchange", _data);
        console.log("event name exchange emitted");
      }
    }, 10000);
  };

  const selectNumber = (item) => {
    setNumberSelect(item.label);
  };
  const renderNumber = () => {
    return Data?.map((item) => {
      return (
        <TouchableOpacity
          activeOpacity={0.5}
          onPress={() => selectNumber(item)}
          style={styles.selectContainer}
        >
          <AppText>{item.label}</AppText>
          {numberSelect == item.label ? (
            <FastImage
              source={checkIc}
              tintColor={colors.green}
              resizeMode="stretch"
              style={styles.checkImage}
            />
          ) : (
            <></>
          )}
        </TouchableOpacity>
      );
    });
  };

  const handlePopup = (theme) => {
    setVisible(false);
  };

  const renderLimit = () => {
    return DataLimit?.map((item) => {
      return (
        <TouchableOpacity
          activeOpacity={0.5}
          onPress={() => selectNumberLimitOn(item)}
          style={styles.selectContainer}
        >
          <AppText type={THIRTEEN} weight={SEMI_BOLD}>
            {item.name}
          </AppText>
          {numberSelectLimit == item.name ? (
            <FastImage
              source={checkIc}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
              resizeMode="contain"
              style={styles.checkImage}
            />
          ) : (
            <></>
          )}
        </TouchableOpacity>
      );
    });
  };
  // helpers
  const toFinite = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  // safe maxima (ignore non-numbers)
  const maxBuyVolume = Math.max(
    1,
    ...buyOrders.map((o) => toFinite(o?.remaining)).filter(Number.isFinite)
  );

  const maxSellVolume = Math.max(
    1,
    ...sellOrders.map((o) => toFinite(o?.remaining)).filter(Number.isFinite)
  );

  const changeSymbolChart = useCallback((symbol) => {
    
    if (webview.current) {
        webview.current.postMessage(
            JSON.stringify({ type: "CHANGE_SYMBOL", symbol:symbol }) // dynamic symbol
        );
    }
}, []);


  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme !== "Dark" ? "#fff" : "#111114" },
      ]}
    >
      <SpotHeader
        title={`${base_currency}/${quote_currency}`}
        setCurrency={handleCurrencyChange}
        change={change_percentage}
        theme={theme}
      />
      <View
        style={[
          styles.minicontainer,
          { backgroundColor: theme !== "Dark" ? "#F5F5F5" : "#111114" },
        ]}
      >
        <View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
            <Text
              style={{
                color: buy_price < 0 ? colors.red : colors.green,
                fontSize: 15,
              }}
            >
              {buy_price}
            </Text>
            {/* <Ionicons name="arrowdown" size={20} color={'#E86161'}/> */}
            <FastImage
              source={buy_price < 0 ? downIcon : upIcon}
              resizeMode="contain"
              style={{ width: 10, height: 10 }}
              tintColor={buy_price < 0 ? colors.red : colors.green}
            />
          </View>
          <Text
            style={{ color: change_percentage < 0 ? colors.red : colors.green }}
          >
            {" "}
            {toFixedThree(change_percentage)}%
          </Text>
        </View>
        <View style={{ width: "50%" }}>
          <View>
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h High</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
              >
                {high}
              </AppText>
            </View>
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Low</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
              >
                {low}
              </AppText>
            </View>
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Vol</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
              >
                {twoFixedTwo(volume)} {base_currency}
              </AppText>
            </View>
          </View>
        </View>
      </View>

      <View style={{ backgroundColor: "#111114" }}>
        {/* <FastImage source={BarTrading} style={{width:Width*0.97,height:260,}} resizeMode='stretch'/> */}
         {/* {showPlaceholder && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "#111114",`
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
            }}
          >
            <AppText style={{ color: "#666", fontSize: 14, marginBottom: 12 }}>
              Loading Chart...
            </AppText>
            <View
              style={{
                width: 40,
                height: 40,
                borderWidth: 3,
                borderColor: "#333",
                borderTopColor: "#00C076",
                borderRadius: 20,
              }}
            />
          </View>
        )} */}

        <WebView
          ref={webview}
          style={{ width: Width, height: 300, backgroundColor: "#111114" }}
          source={{ uri: chartUri }}
          androidLayerType="hardware"
          cacheEnabled={true}
          cacheMode="LOAD_CACHE_ELSE_NETWORK"
          mixedContentMode="compatibility"
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          scrollEnabled={true}
          bounces={false}
          sharedCookiesEnabled={true}
          javaScriptEnabledAndroid={true}
          scalesPageToFit={false}
          automaticallyAdjustContentInsets={false}
          setSupportMultipleWindows={false}
          onLoadEnd={() => {
            console.log("WebView finished loading");
            setInitialLoadDone(true);
          }}
      
         
        /> 



      </View>
      <View style={styles.secondcontainer}>
        {/* Left Section */}
        <View style={styles.leftPanel}>
          {/* Tab */}
          <View style={styles.tabContainer}>
            {/* {["Buy", "Sell"].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setTab(item)}
                style={[
                  styles.tab,
                  item == "Sell"
                    ? { backgroundColor: "red" }
                    : { backgroundColor: "#00C076" },
                  // tab === item && styles.activeTab,
                ]}
              >
                <AppText
                  style={[
                    styles.tabText,
                    // tab === item && styles.activeTabText,
                  ]}
                >
                  {item}
                </AppText>
              </TouchableOpacity>
            ))} */}
            <TouchableOpacity
              onPress={() => {
                setTab("Buy");
                setIsBuy(true);
              }}
              style={[
                styles.tab,
                {
                  backgroundColor:
                    tab === "Buy"
                      ? colors.green
                      : theme !== "Dark"
                      ? "#EBEAE7"
                      : colors.white_fifteen,
                },

                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                style={[
                  styles.tabText,
                  {
                    color:
                      tab === "Sell"
                        ? "#fff"
                        : theme !== "Dark"
                        ? "#000"
                        : "#fff",
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                Buy
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setTab("Sell");
                setIsBuy(false);
              }}
              style={[
                styles.tab,
                {
                  backgroundColor:
                    tab === "Sell"
                      ? colors.red
                      : theme !== "Dark"
                      ? "#EBEAE7"
                      : colors.white_fifteen,
                },
                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                style={[
                  styles.tabText,
                  {
                    color:
                      tab === "Sell"
                        ? "#fff"
                        : theme !== "Dark"
                        ? "#000"
                        : "#fff",
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                Sell
              </AppText>
            </TouchableOpacity>
          </View>

          {/* Limit Dropdown */}
          <TouchableOpacity
            style={[
              styles.dropdown,
              {
                backgroundColor:
                  theme !== "Dark" ? "#EBEAE7" : colors.white_fifteen,
              },
            ]}
            onPress={() => rbSheetlimit?.current?.open()}
          >
            <AppText style={styles.dropdownText}>{numberSelectLimit}</AppText>
            <FastImage
              source={downIcon}
              resizeMode="contain"
              style={{ width: 10, height: 10 }}
              tintColor={theme !== "Dark" ? colors.black : colors.white}
            />
          </TouchableOpacity>

          {/* Price Input */}
          {isLimit && (
            <Input
              placeholder={String(buy_price)}
              // title={titleText.price}
              value={price}
              onChangeText={(text) => handleAmount(text)}
              keyboardType="numeric"
              autoCapitalize="none"
              returnKeyType="next"
              // onSubmitEditing={() => amountInput?.current?.focus()}
              currency={quote_currency}
              editable={isLimit}
              containerStyle={styles.input}
              // titleStyle={{marginTop: 0}}
            />
          )}
          {/* <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          /> */}
          <Input
            placeholder={"Amount"}
            // title={titleText.amount}
            value={amount}
            onChangeText={(text) => handleQty(text)}
            keyboardType="numeric"
            returnKeyType="done"
            // onSubmitEditing={() => onSubmit()}
            // assignRef={(input) => {
            //   amountInput.current = input;
            // }}
            currency={base_currency}
            containerStyle={styles.input}
          />
          <Input
            placeholder={
              amount
                ? String(
                    isLimit && price
                      ? amount * price
                      : isLimit && buy_price
                      ? amount * buy_price
                      : !isLimit
                      ? amount * buy_price
                      : "Total"
                  )
                : "Total"
            }
            // title={titleText.amount}
            // value=
            // onChangeText={(text) => handleQty(text)}
            keyboardType="numeric"
            returnKeyType="done"
            // onSubmitEditing={() => onSubmit()}
            // assignRef={(input) => {
            //   amountInput.current = input;
            // }}
            editable={false}
            currency={"Total"}
            containerStyle={styles.input}
          />

          {/* Amount Input */}
          {/* <TextInput
            style={styles.input}
            placeholder="Amount (USDT)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          /> */}

          {/* Percent Buttons */}
          <View style={styles.percentButtons}>
            {[25, 50, 75, 100].map((value) => (
              <TouchableOpacity
                key={value}
                onPress={() => handleTotalPercentage(value)}
                style={[
                  styles.percentBtn,
                  {
                    backgroundColor:
                      theme !== "Dark" ? "#EBEAE7" : colors.white_fifteen,
                  },
                  activePercentage === value &&
                    styles.selectedPercentBtn(theme),
                ]}
              >
                <AppText
                  style={{
                    color:
                      activePercentage === value
                        ? "#fff"
                        : theme !== "Dark"
                        ? "#000"
                        : "#fff",
                    fontSize: 12,
                  }}
                >
                  {value}%
                </AppText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Coin Info */}
          <View style={styles.assetBox}>
            <View style={styles.assetRow}>
              <AppText
                style={[
                  styles.assetLabel,
                  { color: theme !== "Dark" ? "#222" : "#fff" },
                ]}
              >
                Coin
              </AppText>
              <AppText
                style={[
                  styles.assetLabel,
                  { color: theme !== "Dark" ? "#222" : "#fff" },
                ]}
              >
                Total Assets
              </AppText>
            </View>
            <View style={styles.assetRow}>
              <AppText style={styles.assetValue}>{quote_currency}</AppText>
              <AppText style={styles.assetValue}>
                {coinBalance?.quote_currency_balance || 0}
              </AppText>
            </View>
            <View style={styles.assetRow}>
              <AppText style={styles.assetValue}>{base_currency}</AppText>
              <AppText style={styles.assetValue}>
                {coinBalance?.base_currency_balance || 0}
              </AppText>
            </View>

            <View style={[styles.assetRow, { marginTop: 6 }]}>
              {["Deposit", "Transfer", "Withdraw"].map((btn, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.assetActionBtn,
                    {
                      backgroundColor:
                        theme !== "Dark" ? "#EBEAE7" : colors.white_fifteen,
                    },
                  ]}
                  onPress={() =>
                    NavigationService.navigate(
                      btn == "Withdraw"
                        ? WITHDRAW_Coin_SCREEN
                        : btn == "Deposit"
                        ? DEPOSIT_WALLET_SCREEN
                        : TRANSFER_SCREEN
                    )
                  }
                >
                  <AppText style={styles.assetActionText}>{btn}</AppText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Buy Button */}
          {/* <TouchableOpacity style={styles.buyBtn}>
            <AppText style={styles.buyBtnText}>Buy BTC</AppText>
          </TouchableOpacity> */}
          <Button
            children={
              kycVerified !== 2
                ? "Verify KYC"
                : isBuy
                ? `Buy ${base_currency}`
                : `Sell ${base_currency}`
            }
            disabled={!amount}
            containerStyle={[
              // styles.mainButton,
              { backgroundColor: isBuy ? colors.green : colors.red },
            ]}
            onPress={() => onSubmit()}
            titleStyle={{ color: colors.white }}
          />
        </View>

        {/* Right Section (Order Book) */}
        <View style={styles.rightPanel}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View>
              <AppText style={{ color: "#9D9D9D" }}>Price</AppText>
              <AppText style={{ color: "#9D9D9D" }}>({quote_currency})</AppText>
            </View>
            <View>
              <AppText style={{ color: "#9D9D9D" }}>Quantity</AppText>
              <AppText style={{ color: "#9D9D9D" }}>({base_currency})</AppText>
            </View>

            {/* <AppText style={{color: "#9D9D9D"}} >Quantity({base_currency})</AppText> */}
          </View>
          <FlatList
            data={lastSixObjects}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => {
              const remaining = toFinite(item?.remaining);
              const denom =
                maxSellVolume > 0 && Number.isFinite(maxSellVolume)
                  ? maxSellVolume
                  : 1;
              const ratio = clamp01(remaining / denom);

              // ensure locations are strictly non-decreasing and finite
              const a = ratio;
              const b = Math.min(1, a + 1e-6);
              return (
                <TouchableOpacity onPress={() => handleAmount(item?.price)}>
                  <LinearGradient
                    style={styles.orderRow}
                    colors={
                      theme !== "Dark"
                        ? [
                            "#FFD9DB80",
                            "#FFD9DB80",
                            "transparent",
                            "transparent",
                          ]
                        : ["#301e27", "#301e27", "transparent", "transparent"]
                    }
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 0 }}
                    locations={[0, a, b, 1]}
                  >
                    <AppText style={styles.orderPrice}>
                      {toFixedFive(item?.price)}
                    </AppText>
                    <AppText style={styles.orderSize}>
                      {toFixedFive(item?.quantity)}
                    </AppText>
                  </LinearGradient>
                </TouchableOpacity>
              );
            }}
            contentContainerStyle={
              lastSixObjects?.length === 0
                ? styles.emptyListContainer
                : undefined
            }
            ListEmptyComponent={
              <View style={styles.emptyOrderBook}>
                <AppText type={THIRTEEN} style={{ color: colors.secondaryText }}>
                  No ask data
                </AppText>
              </View>
            }
          />
          <View style={styles.currentPriceBox}>
            <AppText style={styles.currentPrice}>{buy_price}</AppText>
            <AppText
              style={[
                styles.currentPriceUSD,
                { color: change_percentage < 0 ? colors.red : colors.green },
              ]}
            >
              {change_percentage}
            </AppText>
          </View>
          <FlatList
            data={startingSixObjects}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => {
              const remaining = toFinite(item?.remaining);
              const denom =
                maxBuyVolume > 0 && Number.isFinite(maxBuyVolume)
                  ? maxBuyVolume
                  : 1;
              const ratio = clamp01(remaining / denom);

              // ensure locations are strictly non-decreasing and finite
              const a = ratio;
              const b = Math.min(1, a + 1e-6);
              return (
                <TouchableOpacity onPress={() => handleAmount(item?.price)}>
                  <LinearGradient
                    style={styles.orderRow}
                    colors={
                      theme !== "Dark"
                        ? [
                            "#C6F9E980",
                            "#C6F9E980",
                            "transparent",
                            "transparent",
                          ]
                        : ["#1c2a2b", "#1c2a2b", "transparent", "transparent"]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    locations={[0, a, b, 1]}
                  >
                    <AppText style={[styles.orderPrice, { color: "#00BD83" }]}>
                      {toFixedFive(item?.price)}
                    </AppText>
                    <AppText style={styles.orderSize}>
                      {toFixedFive(item?.quantity)}
                    </AppText>
                  </LinearGradient>
                </TouchableOpacity>
              );
            }}
            contentContainerStyle={
              startingSixObjects?.length === 0
                ? styles.emptyListContainer
                : undefined
            }
            ListEmptyComponent={
              <View style={styles.emptyOrderBook}>
                <AppText type={THIRTEEN} style={{ color: colors.secondaryText }}>
                  No bid data
                </AppText>
              </View>
            }
          />
         
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginTop: 20,
          alignItems: "center",
          marginHorizontal: 15,
          gap: 15,
          justifyContent: "flex-start",
        }}
      >
        <TouchableOpacity onPress={() => setActiveTab(1)}>
          <AppText
            style={[
              activeTab == 1
                ? {
                    borderBottomWidth: 1,
                    borderColor:
                      theme !== "Dark" ? "#F3BB2B" : colors.buttonDarkBg,
                    color: theme !== "Dark" ? "#F3BB2B" : colors.buttonDarkBg,
                    fontSize: 16,
                    fontWeight: "600",
                  }
                : {
                    fontWeight: "666",
                    fontSize: 16,
                    color: theme !== "Dark" ? "#222" : "#fff",
                    marginHorizontal: 15,
                  },
            ]}
          >
            Open Order
          </AppText>
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={() => setActiveTab(2)}>
          <AppText
            style={[
              activeTab == 2
                ? {
                    borderBottomWidth: 1,
                    borderColor:
                      theme !== "Dark" ? '#F3BB2B' : colors.buttonDarkBg,
                    color: theme !== "Dark" ? '#F3BB2B' : colors.buttonDarkBg,
                    fontSize: 16,
                    fontWeight: "600",
                  }
                : {
                    fontWeight: "666",
                    fontSize: 16,
                    color: theme !== "Dark" ? "#222" : "#fff",
                  },
            ]}
          >
            Trade History
          </AppText>
        </TouchableOpacity> */}
      </View>

      <View
        style={{
          borderWidth: 0.4,
          borderColor: "#D4D4D4",
          paddingVertical: 10,
          paddingHorizontal: 10,
          marginVertical: 20,
          borderRadius: 10,
          marginHorizontal: 15,
        }}
      >
        {/* One horizontal scroller for the whole table width */}
        {openOrders?.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.tableWrapper}>
              {/* Sticky header works on FlatList via ListHeaderComponent + stickyHeaderIndices on a parent ScrollView doesn't always behave;
          so we keep header outside the FlatList and style it to look sticky by placing it above the list. */}

              {/* Header row (not inside its own ScrollView) */}
              <View style={[styles.row, styles.headerRow]}>
                {headers.map((h, idx) => (
                  <AppText
                    key={String(idx)}
                    style={[styles.cell, styles.headerCell]}
                  >
                    {h}
                  </AppText>
                ))}
              </View>

              {/* Body as FlatList (single vertical scroller) */}
              <FlatList
                data={openOrders}
                keyExtractor={(_, idx) => String(idx)}
                renderItem={({ item: inv, index: idx }) => {
                  const price = Number(inv?.price) || 0;
                  const qty = Number(inv?.quantity) || 0;
                  const filled = Number(inv?.filled) || 0;
                  const total = price * qty;

                  return (
                    <View
                      style={[
                        styles.row,
                        idx % 2 === 0 ? styles.evenRow : styles.oddRow,
                      ]}
                    >
                      <AppText style={styles.cell}>{idx + 1}</AppText>
                      <AppText style={styles.cell}>
                        {inv?.createdAt
                          ? moment(inv.createdAt).format("lll")
                          : "-"}
                      </AppText>
                      <AppText style={styles.cell}>
                        {currency?.base_currency || "-"}/
                        {currency?.quote_currency || "-"}
                      </AppText>
                      <AppText style={styles.cell}>{inv?.side || "-"}</AppText>
                      <AppText style={styles.cell}>{toFixedSix(price)}</AppText>
                      <AppText style={styles.cell}>{toFixedSix(qty)}</AppText>
                      <AppText style={styles.cell}>
                        {toFixedSix(filled)}
                      </AppText>
                      <AppText style={styles.cell}>{toFixedSix(total)}</AppText>
                      <AppText style={styles.cell}>
                        {inv?.status || "-"}
                      </AppText>
                      <TouchableOpacity
                        style={[styles.cell, { alignItems: "center" }]}
                        onPress={() =>
                          dispatch(cancelOrder({ order_id: inv?._id }))
                        }
                      >
                        {/* If you still see issues, temporarily swap FastImage -> Image here */}
                        <FastImage
                          source={binIcon}
                          resizeMode="contain"
                          style={{ width: 20, height: 20 }}
                          tintColor={colors.red}
                        />
                      </TouchableOpacity>
                    </View>
                  );
                }}
                ListEmptyComponent={
                  <View style={{ paddingVertical: 40, marginLeft: 150 }}>
                    <FastImage
                      source={folder}
                      resizeMode="contain"
                      style={{ width: 80, height: 80 }}
                    />
                    <AppText style={{ color: "#888", fontStyle: "italic" }}>
                      No Open Orders
                    </AppText>
                  </View>
                }
                // Important: avoid nested vertical ScrollViews
                showsVerticalScrollIndicator={false}
              />
            </View>
          </ScrollView>
        ) : (
          <View style={{ paddingVertical: 40, marginLeft: 150 }}>
            <FastImage
              source={folder}
              resizeMode="contain"
              style={{ width: 80, height: 80 }}
            />
            <AppText style={{ color: "#888", fontStyle: "italic" }}>
              No Open Orders
            </AppText>
          </View>
        )}
      </View>

      <CommonModal
        isVisible={isConfirm}
        onBackButtonPress={() => setIsConfirm(false)}
        title={"Are you sure you want to\nexecute this order?"}
        onPressNo={() => setIsConfirm(false)}
        onPressYes={() => {
          setIsConfirm(false);
          onConfirm();
        }}
        theme={theme}
      />
      {/* <PopupModal visible={visible} handleVisiblity={handlePopup} /> */}
      <RBSheet
        ref={rbSheetNumber}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={300}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: "#EBEAE7",
            height: 300,
            borderRadius: 10,
            paddingHorizontal: universalPaddingHorizontal,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            backgroundColor: "transparent",
          },
        }}
      >
        {renderNumber()}
      </RBSheet>
      <RBSheet
        ref={rbSheetlimit}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={100}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor:
              theme !== "Dark" ? "#EBEAE7" : colors.white_fifteen,
            height: 150,
            borderRadius: 10,
            paddingHorizontal: universalPaddingHorizontal,
          },
          wrapper: {
            backgroundColor: "#0006",
          },
          draggableIcon: {
            // backgroundColor: 'transparent',
            width: 120,
          },
        }}
      >
        {renderLimit(theme)}
      </RBSheet>
      <SpinnerSecond />
    </ScrollView>
  );
};

export default Spot;
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    // padding: 12,
  },
  minicontainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  contain: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  barContainer: {
    padding: 16,
    backgroundColor: "#fff",
    // flex: 1,
    justifyContent: "center",
    height: 500,
  },
  webview: {
    flex: 1,
  },
  // secondcontainer: {
  //   padding: 12,
  //   backgroundColor: '#fff',
  // },
  secondcontainer: {
    flexDirection: "row",
    padding: 10,
    marginRight: 10,
  },
  leftPanel: {
    flex: 6,
    paddingRight: 8,
  },
  rightPanel: {
    flex: 4,
    // borderLeftWidth: 1,
    // borderColor: '#ddd',
    paddingLeft: 8,
  },
  tabContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    // backgroundColor: "#f2f2f2",
    alignItems: "center",
    borderRadius: 4,
    marginRight: 6,
  },
  activeTab: {
    backgroundColor: "#00C076",
  },
  tabText: {
    fontWeight: "500",
    color: "#000",
  },
  activeTabText: {
    color: "#fff",
  },
  dropdown: {
    flexDirection: "row",
    // borderWidth: 1,
    // borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    justifyContent: "space-between",
    marginBottom: 10,

    alignItems: "center",
  },
  dropdownText: {
    fontSize: 14,
    // color: "#000",
  },
  input: {
    // borderWidth: 1,
    // borderColor: '#ccc',
    height: 40,
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "#EBEAE7",
    fontWeight: "600",
    marginTop: 0,
  },
  percentButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 8,
  },
  percentBtn: {
    // borderWidth: 1,
    // borderColor: '#aaa',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  selectedPercentBtn: (theme) => ({
    backgroundColor: theme === "Dark" ? colors.buttonDarkBg : "#F3BB2B",
    // borderColor: '#00C076',
  }),
  assetBox: {
    // borderWidth: 1,
    // borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 12,
  },
  assetRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  assetLabel: {
    // color: "#222",
    fontSize: 13,
    fontWeight: "600",
  },
  assetValue: {
    fontSize: 13,
    color: "#fff",
    fontWeight: "600",
  },
  assetActionBtn: {
    // borderWidth: 1,
    // borderColor: '#999',
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 6,
    marginRight: 4,
    // backgroundColor: "#EBEAE7",
  },
  assetActionText: {
    fontSize: 11,
    // color: "#000",
    fontWeight: "500",
  },
  buyBtn: {
    backgroundColor: "#00C076",
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: "center",
  },
  buyBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    // paddingHorizontal: 5
  },
  orderPrice: {
    color: "#E86161",
    fontSize: 13,
  },
  orderSize: {
    // color: "#000",
    fontSize: 13,
  },
  currentPriceBox: {
    marginVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // alignItems: "flex-end",
  },
  currentPrice: {
    color: "#00C076",
    fontWeight: "bold",
    fontSize: 16,
  },
  currentPriceUSD: {
    fontSize: 12,
    color: "#555",
  },
  selectContainer: {
    height: 25,
    flexDirection: "row",
    alignItems: "center",
    // borderWidth: 1,
    // borderColor: colors.white,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    justifyContent: "space-between",
  },
  checkImage: {
    height: 16,
    width: 16,
  },
  tableWrapper: {
    borderRadius: 10,
    overflow: "hidden",
    // backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
  },

  headerRow: {
    // backgroundColor: "#FFD700",
    borderBottomWidth: 2,
    borderBottomColor: "#b8860b",
  },
  //   evenRow: { backgroundColor: "#fff" },
  //   oddRow: { backgroundColor: "#f9f9f9" },
  //
  cell: {
    width: 100,
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 12,
    textAlign: "center",
    // color:
  },
  headerCell: { fontWeight: "bold", fontSize: 13 },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 200,
  },
  emptyOrderBook: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
});
