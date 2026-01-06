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

import WebView from "react-native-webview";
import FastImage from "react-native-fast-image";
import {
  back_ic,
  checkIc,
  downIcon,
  folder,
  futureTransferIcon,
  printIcon,
  shareIcon,
  upIcon,
} from "../../helper/ImageAssets";
import { useAppSelector } from "../../store/hooks";
import {
  multiply,
  percentCalculation,
  toFixedFive,
  toFixedSix,
  twoFixedZero,
} from "../../helper/utility";
import { colors } from "../../theme/colors";
import RBSheet from "react-native-raw-bottom-sheet";
import { universalPaddingHorizontal } from "../../theme/dimens";
import {
  AppText,
  BLACK,
  BOLD,
  Button,
  CommonModal,
  EIGHT,
  ELEVEN,
  FIFTEEN,
  FOURTEEN,
  Input,
  NINE,
  SEMI_BOLD,
  TEN,
  THIRTEEN,
  TWELVE,
  TWENTY,
  TWENTY_FOUR,
} from "../../common";
import {
  setBuyOrders,
  setSellOrders,
  setFutureOrders,
  setFuturePositions,
} from "../../slices/homeSlice";
import { useDispatch } from "react-redux";
import LinearGradient from "react-native-linear-gradient";
import { placeOrder } from "../../actions/homeActions";
import { SpinnerSecond } from "../../common/SpinnerSecond";
import FutureSheet1 from "./FutureSheet1";
import AdjustLeverage from "./AdjustLeverage";
import FutureSheet3 from "./FutureSheet3";
import { FutureSocketContext } from "./FutureSocket";
import FuturePairList from "./FuturePairList";
import NavigationService from "../../navigation/NavigationService";
import * as routes from "../../navigation/routes";
import { showError } from "../../helper/logger";
import { appOperation } from "../../appOperation";
import { setLoading } from "../../slices/authSlice";
import OptionsScreen from "../Options";

const Width = Dimensions.get("window").width;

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

// Helper functions for order display
const formatOrderNumber = (value, digits = 5) => {
  if (value === null || value === undefined) return "--";
  if (typeof value === "string" && value.trim() === "") return "--";
  const num = Number(value);
  if (Number.isFinite(num)) {
    return digits > 0 ? num.toFixed(digits) : `${Math.round(num)}`;
  }
  return String(value);
};

const formatOrderDate = (value) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return typeof value === "string" ? value : "--";
  }
  return date.toLocaleString("en-GB", { hour12: false });
};

const formatOrderPair = (item) => {
  if (item?.symbol) return item.symbol;
  if (item?.pair) return item.pair;
  const base =
    item?.baseCurrency ??
    item?.base_currency ??
    item?.coin ??
    item?.instrument ??
    "";
  const quote =
    item?.marginAsset ??
    item?.quoteCurrency ??
    item?.quote_currency ??
    item?.settleAsset ??
    "";
  const combined = [base, quote].filter(Boolean).join("/");
  if (combined) return combined;
  if (item?.name) return item.name;
  return "--";
};

const getOrderSideColor = (side) => {
  if (!side) return colors.white;
  const normalized = side.toString().toLowerCase();
  if (normalized.includes("buy") || normalized.includes("long")) {
    return colors.green;
  }
  if (normalized.includes("sell") || normalized.includes("short")) {
    return colors.red;
  }
  return colors.white;
};

const getOrderStatusColor = (status, fallback = colors.white) => {
  if (!status) return fallback;
  const normalized = status.toString().toLowerCase();
  if (
    normalized.includes("filled") ||
    normalized.includes("success") ||
    normalized.includes("completed")
  ) {
    return colors.green;
  }
  if (
    normalized.includes("cancel") ||
    normalized.includes("reject") ||
    normalized.includes("fail")
  ) {
    return colors.red;
  }
  return fallback;
};

const Futures = () => {
  const dispatch = useDispatch();
  const webview = useRef(null);
  const rbSheetNumber = useRef();
  const rbSheetFuture1 = useRef();
  const rbSheetFuture2 = useRef();
  const rbSheetFuturePairList = useRef();
  const rbSheetFuture3 = useRef();
  const rbSheetlimit = useRef();
  const theme = useAppSelector((state) => state.auth.theme);
  const coinData = useAppSelector((state) => state.home.coinData);
  const coinBalance = useAppSelector((state) => state.home.coinBalance);
  const [currency, setCurrency] = useState(null);
  const [currencyData, setCurrencyData] = useState(null);

  // console.log(coinData, "coinData futures");

  // const [chartUri, setChartUri] = useState("");
  // const [initialLoadDone, setInitialLoadDone] = useState(false);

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

  const {
    base_currency,
    base_currency_id,
    quote_currency,
    quote_currency_id,
    change_percentage,
    buy_price,
    high,
    low,
  } = currencyData ?? {};

  const [mainTab, setMainTab] = useState("Futures"); // "Futures" or "Options"
  const [activeTab, setActiveTab] = useState(2);
  const [tab, setTab] = useState("Buy");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");
  const [isLimit, setIsLimit] = useState(true);
  const [isBuy, setIsBuy] = useState(true);
  const [total, setTotal] = useState("");
  const [numberSelectLimit, setNumberLimit] = useState("Limit");
  const [activePercentage, setActivePercentage] = useState("");
  const [_balance, _setBalance] = useState(0);
  const [numberSelect, setNumberSelect] = useState("0.0001");
  const [isConfirm, setIsConfirm] = useState(false);
  const [visible, setVisible] = useState(false);

  // const handleAmount = (text) => {
  //   setPrice(text?.toString());
  //   setTotal(multiply(text, amount));
  // };

  const handleQty = (text) => {
    if (/^\d{0,8}(\.\d{0,8})?$/.test(text) || text === "") {
      setAmount(text?.toString());
      // setTotal(multiply(text, price));
    }

    // setAmount(text?.toString());
  };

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

  const selectNumberLimitOn = (item) => {
    setNumberLimit(item.name);
    if (item.name == "Limit") {
      setIsLimit(true);
    } else {
      setIsLimit(false);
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

  const changeSymbolChart = useCallback((symbol) => {
    if (webview.current) {
      webview.current.postMessage(
        JSON.stringify({ type: "CHANGE_SYMBOL", symbol: symbol }) // dynamic symbol
      );
    }
  }, []);

  //new code
  const userData = useAppSelector((state) => state.auth.userData);
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  const { _id } = userData ?? "";
  const userId = _id;
  const orderBookColor = { buy: "#1c2a2b", sell: "#301e27" };

  const wsRef = useRef(null);
  const reconnectIntervalRef = useRef(null);
  const currentSubscriptionRef = useRef(null);

  const _url = `https://gatbits.com/chart/${
    theme === "Dark" ? "dark" : "light"
  }/`;
  const [chartUri, setChartUri] = useState("");
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  const { socket } = useContext(FutureSocketContext);
  const binanceEndpoint = "wss://fstream.binance.com/ws";

  const [pairData, setPairData] = useState([]);
  // console.log(pairData,"future pairData");

  const [selectedCoin, setSelectedCoin] = useState({});
  const [BuyOrders, setBuyOrders] = useState([]);
  // console.log(BuyOrders,"BuyOrders");

  const [RecentTrade, setRecentTrade] = useState([]);
  const [SellOrders, setSellOrders] = useState([]);
  const [isPricePositive, setIsPricePositive] = useState(true);
  const [balance, setBalance] = useState({ baseCurrency: 0, quoteCurrency: 0 });
  const [estimatedportfolio, setEstimatedportfolio] = useState(0);
  const [leverageOptions, setLeverageOptions] = useState([]);

  const [showTpSlOption, setShowTpSlOption] = useState(false);
  const [Leverage, setLeverage] = useState(1);
  const [limitPrice, setLimitPrice] = useState(0);
  const [limitPriceInput, setLimitPriceInput] = useState("");
  const [quantity, setQuantity] = useState("");
  const [orderType, setOrderType] = useState("Limit");
  const [takeProfit, setTakeProfit] = useState("");
  const [takeProfit2, setTakeProfit2] = useState("");
  const [stopLoss, setStopLoss] = useState("");
  const [stopLoss2, setStopLoss2] = useState("");

  const [OpenOrders, setOpenOrders] = useState([]);
  const [openPositions, setOpenPositions] = useState([]);
  const [totalMaintenanceMargin, setTotalMaintenanceMargin] = useState(0);
  const [totalUnrealizedPnl, setTotalUnrealizedPnl] = useState(0);
  const [totalIsolatedMargin, setTotalIsolatedMargin] = useState(0);
  const [ordersHistory, setOrdersHistory] = useState([]);
  const [tradeHistory, setTradeHistory] = useState([]);
  const [closePositions, setClosePositions] = useState([]);
  const [futureSocketDataReceived, setFutureSocketDataReceived] =
    useState(false);
  const [binanceSocketDataReceived, setBinanceSocketDataReceived] =
    useState(false);

  useEffect(() => {
    console.log("🚀 ~ Futures ~ userId:", userId);
    if (socket) {
      setFutureSocketDataReceived(false);
      let payload = {
        message: "futures",
        userId: userId,
      };
      socket.emit("message", payload);

      // Set timeout to stop loader after 10 seconds even if no data received
      const timeoutId = setTimeout(() => {
        console.log("⚠️ Future socket timeout - stopping loader");
        setFutureSocketDataReceived(true);
      }, 10000);

      const handleMessage = (data) => {
        // if (data?.base_currency_id === "66138abf4197cf39e73e3bd9" || data.quote_currency_id === "66138abf4197cf39e73e3bd9") {
        //     setBuyOrders(data?.buy_order);
        //     setSellOrders(data?.sell_order);
        // }
        setPairData(data?.pairs);
        const positions = data?.open_position || [];
        setOpenPositions(positions);
        dispatch(setFuturePositions(positions));
        setClosePositions(data?.close_position);
        setOpenOrders(data?.open_orders || []);
        setOrdersHistory(data?.orders_history || []);
        setTradeHistory(data?.trade_history || []);
        dispatch(
          setFutureOrders({
            openOrders: data?.open_orders || [],
            ordersHistory: data?.orders_history || [],
            closePositions: data?.close_position || [],
            tradeHistory: data?.trade_history || [],
          })
        );
        const totalMaint = positions.reduce(
          (sum, pos) => sum + (pos.maintenanceMargin || 0),
          0
        );
        const totalPnl = positions.reduce(
          (sum, pos) => sum + (pos.unrealizedPnl || 0),
          0
        );
        const totalIM = positions.reduce(
          (sum, pos) => sum + (pos.isolatedMargin || 0),
          0
        );
        setTotalMaintenanceMargin(toFixedFive(totalMaint));
        setTotalUnrealizedPnl(toFixedFive(totalPnl));
        setTotalIsolatedMargin(toFixedFive(totalIM));

        // console.log("🚀 ~ Futures ~ data?.balance:", data?.balance);

        setBalance({
          baseCurrency: toFixedFive(data?.balance?.base_currency_balance) || 0,
          quoteCurrency:
            toFixedFive(data?.balance?.quote_currency_balance) || 0,
        });
        clearTimeout(timeoutId);
        setFutureSocketDataReceived(true);
      };

      socket.on("message", handleMessage);

      // Cleanup function
      return () => {
        clearTimeout(timeoutId);
        socket.off("message", handleMessage);
      };
    } else {
      // If no socket, set to true to stop loader
      setFutureSocketDataReceived(true);
    }
  }, [socket, userId]);

  useEffect(() => {
    let interval;
    // if (baseCurId && quoteCurId && socket) {
    if (socket) {
      interval = setInterval(() => {
        let payload = {
          message: "futures",
          userId: userId,
          base_currency_id: selectedCoin?.base_currency_id,
          quote_currency_id: selectedCoin?.quote_currency_id,
        };
        socket.emit("message", payload);
      }, 1000);
    }
    return () => {
      clearInterval(interval);
    };
  }, [socket, selectedCoin]);

  // ********* Auto Select Coin Pair after Socket Connection ********** //
  useEffect(() => {
    if (Object.keys(selectedCoin)?.length === 0 && pairData?.length > 0) {
      var Pair;
      Pair = pairData[0];

      setSelectedCoin(Pair);
      setChartUri(`${_url}${Pair?.short_name}_${Pair?.margin_asset}`);
      setFutureSocketDataReceived(false);
      setBinanceSocketDataReceived(false);
      // if (webview.current && initialLoadDone) {
      //   console.log("🚀 ~ Futures ~ initialLoadDone:", initialLoadDone);
      //   // console.log("🚀 ~ Futures ~ Pair:", Pair?.short_name, Pair?.margin_asset);
      //   changeSymbolChart(`${Pair?.short_name}_${Pair?.margin_asset}`)
      // }else{
      //   console.log("🚀 ~ Futures ~ else:", Pair);
      //   setChartUri(`${_url}${Pair?.short_name}_${Pair?.margin_asset}`);

      // }
      const steps = 6;
      const options = [];

      for (let i = 0; i < steps; i++) {
        const val = Math.round((Pair?.max_leverage / (steps - 1)) * i);
        options.push(val < 1 ? 1 : val); // ensure minimum 1x
      }

      setLeverageOptions(options.slice(0, 6));
      setLimitPrice(Pair?.buy_price);
      setLimitPriceInput("");

      subscribeToFuturesPair(Pair);

      let payload = {
        message: "futures",
        userId: userId,
        base_currency_id: Pair?.base_currency_id,
        quote_currency_id: Pair?.quote_currency_id,
      };
      socket.emit("message", payload);
    } else if (Object.keys(selectedCoin)?.length > 0 && pairData?.length > 0) {
      let selectedItem =
        pairData?.filter?.((item) => {
          return (
            selectedCoin?.short_name === item?.short_name &&
            selectedCoin?.margin_asset === item?.margin_asset
          );
        })[0] || {};

      if (selectedItem?.buy_price >= selectedCoin?.buy_price) {
        setIsPricePositive(true);
      } else {
        setIsPricePositive(false);
      }

      setSelectedCoin(selectedItem);
    }
  }, [pairData]);

  const connectFuturesWebSocket = () => {
    if (!selectedCoin) {
      // If no coin selected, set to true to stop loader
      setBinanceSocketDataReceived(true);
      return;
    }

    const endpoint = `wss://fstream.binance.com/stream`;
    const ws = new WebSocket(endpoint);
    wsRef.current = ws;
    setBinanceSocketDataReceived(false);

    let bufferBids = [];
    let bufferAsks = [];
    let initializedTrades = false; // flag per pair session
    let orderbookInterval;
    let fakeTradeInterval;
    let connectionTimeout;

    // Set timeout to stop loader after 15 seconds even if no data received
    connectionTimeout = setTimeout(() => {
      console.warn("⚠️ Binance WebSocket timeout - stopping loader");
      setBinanceSocketDataReceived(true);
    }, 15000);

    ws.onopen = () => {
      subscribeToFuturesPair(selectedCoin);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const message = data?.data;

        if (message?.a && message?.b) {
          const transform = (arr) =>
            arr.map(([p, q], i) => ({
              price: parseFloat(p),
              size: parseFloat(q),
              sum: arr
                .slice(0, i + 1)
                .reduce((acc, [_, qty]) => acc + parseFloat(qty), 0),
            }));

          bufferBids = transform(message.b.slice(0, 15));
          bufferAsks = transform(message.a.slice(0, 15));

          // 🔥 Only prefill once per pair
          if (!initializedTrades && bufferBids.length && bufferAsks.length) {
            const trades = Array.from({ length: 20 }, () =>
              generateFakeTrade(bufferBids, bufferAsks)
            );
            setRecentTrade(trades); // dump 20 trades instantly
            initializedTrades = true;
          }
          clearTimeout(connectionTimeout);
          setBinanceSocketDataReceived(true);
        }
      } catch (error) {
        console.warn("❌ Error parsing WebSocket message:", error);
      }
    };

    orderbookInterval = setInterval(() => {
      if (bufferBids.length) setBuyOrders(bufferBids);
      if (bufferAsks.length) setSellOrders(bufferAsks);
    }, 1500);

    fakeTradeInterval = setInterval(() => {
      if (!initializedTrades) return;
      if (!bufferBids.length || !bufferAsks.length) return;

      const newTrade = generateFakeTrade(bufferBids, bufferAsks);
      setRecentTrade((prev) => {
        const next = [newTrade, ...prev];
        if (next.length > 20) next.pop(); // keep max 20
        return next;
      });
    }, 1500);

    ws.onerror = (e) => {
      console.warn("❌ Futures WebSocket error:", e);
      clearTimeout(connectionTimeout);
      // On error, stop loader after a short delay
      setTimeout(() => {
        setBinanceSocketDataReceived(true);
      }, 2000);
    };

    ws.onclose = () => {
      console.warn("🔌 WebSocket closed. Reconnecting...");
      clearTimeout(connectionTimeout);
      clearInterval(orderbookInterval);
      clearInterval(fakeTradeInterval);
      // Set to true when closed to stop loader, will reconnect in background
      setBinanceSocketDataReceived(true);
      reconnectIntervalRef.current = setTimeout(connectFuturesWebSocket, 3000);
    };
  };

  const handleSelectCoin = (data) => {
    setSelectedCoin(data);
    setLimitPrice(data?.buy_price);
    setLimitPriceInput("");
    subscribeToFuturesPair(data);
    setFutureSocketDataReceived(false);
    setBinanceSocketDataReceived(false);
    let payload = {
      message: "futures",
      userId: userId,
      base_currency_id: data?.base_currency_id,
      quote_currency_id: data?.quote_currency_id,
    };
    socket.emit("message", payload);
  };

  // 🔧 Helper function for generating fake trades
  function generateFakeTrade(bids, asks) {
    const isBuy = Math.random() > 0.5;
    const orders = isBuy ? bids : asks;
    const selected = orders[Math.floor(Math.random() * orders.length)];
    if (!selected) return null;

    const qty = Math.max(Math.random() * selected.size, 0.001);

    return {
      id: Date.now() + Math.random(),
      side: isBuy ? "BUY" : "SELL",
      price: selected.price,
      quantity: parseFloat(qty.toFixed(3)),
      time: new Date().toLocaleTimeString("en-GB", { hour12: false }),
    };
  }

  // Subscribe to a Futures Pair
  const subscribeToFuturesPair = (pair) => {
    if (!pair) return; // ⚡ do not subscribe if no coin selected

    if (!wsRef.current) {
      // WebSocket not initialized yet, will subscribe when it opens
      return;
    }

    if (wsRef.current.readyState !== WebSocket.OPEN) {
      // WebSocket exists but not open yet, set up handler for when it opens
      wsRef.current.onopen = () => subscribeToFuturesPair(pair);
      return;
    }

    const data = `${pair?.short_name?.toLowerCase()}${pair?.margin_asset?.toLowerCase()}`;
    const depthStream = `${data}@depth20@100ms`;
    const tradeStream = `${data}@trade`;

    // Check if we're already subscribed to the same pair
    const currentSubs = currentSubscriptionRef.current || [];
    const isAlreadySubscribed =
      currentSubs.includes(depthStream) && currentSubs.includes(tradeStream);

    if (isAlreadySubscribed) {
      // Already subscribed to this pair, don't clear data or re-subscribe
      return;
    }

    // Only clear data when switching to a different pair
    setSellOrders([]);
    setBuyOrders([]);
    setRecentTrade([]);

    // 🔴 Unsubscribe old subscription if exists
    if (currentSubs.length > 0) {
      const unsubscribeMsg = {
        method: "UNSUBSCRIBE",
        params: currentSubs,
        id: Date.now(),
      };
      wsRef.current.send(JSON.stringify(unsubscribeMsg));
    }

    // ✅ Subscribe new
    const subscribeMsg = {
      method: "SUBSCRIBE",
      params: [depthStream, tradeStream],
      id: Date.now(),
    };
    wsRef.current.send(JSON.stringify(subscribeMsg));

    currentSubscriptionRef.current = [depthStream, tradeStream];
  };

  useEffect(() => {
    // Only connect if selectedCoin is available and WebSocket doesn't exist or is closed
    if (selectedCoin && Object.keys(selectedCoin).length > 0) {
      // Only create new connection if WebSocket doesn't exist or is closed
      if (!wsRef.current || wsRef.current.readyState === WebSocket.CLOSED) {
        connectFuturesWebSocket();
      } else if (wsRef.current.readyState === WebSocket.OPEN) {
        // WebSocket is open, just subscribe to the new pair
        subscribeToFuturesPair(selectedCoin);
      }
    } else {
      // If no coin selected, stop loader
      setBinanceSocketDataReceived(true);
    }
    return () => {
      // Don't close WebSocket on selectedCoin change, only on unmount
      // This prevents unnecessary reconnections
    };
  }, [selectedCoin]);

  // Separate effect for cleanup on unmount
  useEffect(() => {
    return () => {
      if (wsRef.current) {
        try {
          wsRef.current.close();
        } catch (e) {
          console.warn("Failed to close WebSocket on unmount");
        }
      }
      clearTimeout(reconnectIntervalRef.current);
    };
  }, []);

  const estimatedPortfolio = async () => {
    try {
      console.log(true);
      const result = { success: true, data: { dollarPrice: 1000 } }; //await AuthService.estimatedPortfolio("");
      if (result?.success) {
        setEstimatedportfolio(result?.data?.dollarPrice);
      }
    } catch (error) {
    } finally {
      console.log(false);
    }
  };

  useEffect(() => {
    estimatedPortfolio();
  }, []);

  const toFixedFive = (data) => {
    if (typeof data === "number") {
      return parseFloat(data?.toFixed(5));
    } else {
      return data;
    }
  };
  const toFixedThree = (data) => {
    if (typeof data === "number") {
      return parseFloat(data?.toFixed(5));
    } else {
      return data;
    }
  };

  const qunaityPrecision = (data) => {
    if (typeof data === "number") {
      return parseFloat(data?.toFixed(selectedCoin?.quantity_precision));
    } else {
      return data;
    }
  };

  const handleAmount = (text, size) => {
    setLimitPrice(text);
    // setTotal(multiply(text, amount));
    // setQuantity(size);
    setPercentage(0);
  };

  const pricePrecision = (data) => {
    let num = parseFloat(data);
    if (typeof num === "number") {
      return parseFloat(num?.toFixed(selectedCoin?.price_precision));
    } else {
      return num;
    }
  };

  const maxBuyVolume = Math.max(...BuyOrders.map((order) => order.sum), 1);
  const maxSellVolume = Math.max(...SellOrders.map((order) => order.sum), 1);

  const minValue = 1;
  const maxValue = selectedCoin?.max_leverage;

  const handleDecrease = () => {
    setLeverage((prev) => (prev > minValue ? prev - 1 : prev));
    setPercentage(0);
  };

  const handleIncrease = () => {
    setLeverage((prev) => (prev < maxValue ? prev + 1 : prev));
    setPercentage(0);
  };

  const handleInputChange = (e) => {
    let val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
    if (val > maxValue) val = maxValue;
    if (val < minValue) val = minValue;
    setLeverage(val);
    setPercentage(0);
  };

  const handleSelectClick = (val) => {
    setLeverage(val);
    setPercentage(0);
  };

  // Drag handle for circle
  const handleDrag = (e) => {
    const bar = e.currentTarget.getBoundingClientRect();
    const percent = ((e.clientX - bar.left) / bar.width) * 100;
    const newVal = Math.round(
      (percent / 100) * (maxValue - minValue) + minValue
    );
    if (newVal >= minValue && newVal <= maxValue) setLeverage(newVal);
  };

  const [searchTerm, setSearchTerm] = useState("");

  // Filter pairs based on search term
  const filteredPairs = pairData?.filter((pair) => {
    const term = searchTerm.toLowerCase();
    return (
      pair?.short_name?.toLowerCase().includes(term) ||
      pair?.margin_asset?.toLowerCase().includes(term) ||
      pair?.name?.toLowerCase().includes(term)
    );
  });

  const handlePairListSelect = (pair) => {
    handleSelectCoin(pair);
    rbSheetFuturePairList.current?.close();
    setSearchTerm("");
    setChartUri(`${_url}${pair?.short_name}_${pair?.margin_asset}`);
  };

  function computeFuturesRisk(
    entryPrice = 0,
    qty = 0,
    leverage = 0,
    maintRate = 0.005
  ) {
    if (!entryPrice || !qty || !leverage) {
      console.log("Missing required parameters");
      return { cost: 0, longLiq: 0, shortLiq: 0 };
    }

    // Use entry price for Limit, or selectedCoin price for Market
    let currentPrice =
      orderType === "Limit" ? entryPrice : selectedCoin?.buy_price || 0;

    // Add +0.1%
    const fractionPer = orderType === "Market" ? 1.001 : 1; // 0.1%
    currentPrice = currentPrice * fractionPer;

    entryPrice = currentPrice;

    const notional = entryPrice * qty;
    const cost = notional / leverage;

    const maintenance = notional * maintRate;
    const maintFraction = maintenance / notional;

    const longLiq = entryPrice * (1 - 1 / leverage + maintFraction);
    const shortLiq = entryPrice * (1 + 1 / leverage - maintFraction);

    return {
      cost: toFixedFive(cost),
      longLiq: pricePrecision(longLiq || 0),
      shortLiq: pricePrecision(shortLiq || 0),
    };
  }

  const [percentage, setPercentage] = useState(0);

  function computeQuantityFromBalance(percentage) {
    const fractionPer = orderType === "Market" ? 1.001 : 1; // 0.1%
    const price =
      orderType === "Limit"
        ? pricePrecision(limitPrice)
        : pricePrecision(selectedCoin?.buy_price * fractionPer) || 0;

    const marginBalance = balance?.quoteCurrency;
    const leverage = Leverage;

    if (!marginBalance || !percentage || !leverage || !price) return 0;

    // Step 1: balance % user selected
    const usableBalance = (marginBalance * percentage) / 100;

    // Step 2: max notional possible with leverage
    const maxNotional = usableBalance * leverage;

    // Step 3: qty = notional / price
    const qty = maxNotional / price;

    setQuantity(qunaityPrecision(qty || 0));
    setPercentage(percentage);
  }

  const [futuresRisk, setFuturesRisk] = useState({
    cost: 0,
    longLiq: 0,
    shortLiq: 0,
  });

  useEffect(() => {
    if (orderType === "Market") return;
    const riskData = computeFuturesRisk(
      limitPrice || 0,
      quantity || 0,
      Leverage || 0
    );
    setFuturesRisk(riskData);
  }, [limitPrice, quantity, Leverage, orderType]);

  useEffect(() => {
    if (orderType !== "Market") return;
    const riskData = computeFuturesRisk(
      limitPrice || 0,
      quantity || 0,
      Leverage || 0
    );
    setFuturesRisk(riskData);
  }, [limitPrice, quantity, Leverage, selectedCoin, orderType]);

  function validateOrder({
    balance,
    futuresRisk,
    quantity,
    orderType,
    limitPrice,
  }) {
    if (balance < futuresRisk?.cost) {
      showError("Insufficient balance");
    }
    if (quantity <= 0) {
      showError("Quantity must be greater than 0");
      return { valid: false, message: "Quantity must be greater than 0" };
    }

    if (orderType === "Limit" && limitPrice <= 0) {
      showError("Limit price must be greater than 0");
    }

    return { valid: true };
  }

  const placeFutureOrder = async (side) => {
    try {
      dispatch(setLoading(true));
      // ====== Validation ======
      if (side !== "LONG" && side !== "SHORT") {
        return showError("Invalid side. Must be LONG or SHORT.");
      }

      if (!selectedCoin) {
        return showError("No trading pair selected.");
      }

      if (!orderType) {
        return showError("Please select order type (Limit/Market).");
      }

      if (Leverage <= 0) {
        return showError("Invalid leverage selected.");
      }

      // Ensure balance is available
      if (!balance?.quoteCurrency || balance?.quoteCurrency <= 0) {
        return showError("Insufficient balance.");
      }

      // Price validations
      if (orderType === "Limit") {
        if (!limitPrice || limitPrice <= 0) {
          return showError("Please enter a valid limit price.");
        }
      }

      // Quantity validation
      if (!quantity || quantity <= 0) {
        return showError("Please enter a valid quantity.");
      }

      // Cost check
      if (balance?.quoteCurrency < futuresRisk?.cost) {
        return showError("Insufficient balance for this order.");
      }

      const finalOrderType = orderType.toUpperCase();

      if (finalOrderType !== "LIMIT" && finalOrderType !== "MARKET") {
        return showError("Invalid order type. Must be LIMIT or MARKET.");
      }

      // ====== Prepare data with precision ======
      const finalPrice =
        finalOrderType === "LIMIT"
          ? pricePrecision(limitPrice)
          : pricePrecision(selectedCoin?.buy_price);
      console.log("🚀 ~ placeFutureOrder ~ finalPrice:", finalPrice);

      if (!finalPrice || finalPrice <= 0) {
        return showError("Please enter a valid limit price.");
      }

      const finalQuantity = qunaityPrecision(quantity);

      const params = {
        baseCurrency: selectedCoin?.short_name,
        quoteCurrency: selectedCoin?.margin_asset,
        marketType: finalOrderType,
        side: side,
        quantity: +finalQuantity,
        leverage: +Leverage,
      };

      if (finalOrderType === "LIMIT") {
        params.price = +finalPrice;
      }

      if (showTpSlOption) {
        if (takeProfit > 0) {
          params.takeProfit = +takeProfit;
        }
        if (stopLoss < 0) {
          params.stopLoss = +stopLoss;
        }
      }

      // ====== Send to backend ======
      const result = await appOperation.customer.place_reverse_order(params);

      if (!result?.success) {
        return showError(result?.message || "Failed to place order.");
      }

      // ✅ Success
      showError("Order placed successfully!");
    } catch (err) {
      showError(
        err?.message || "Something went wrong while placing the order."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const placeReverseOrder = async (
    side,
    quantityToReverse,
    leverage,
    positionId,
    positionSide,
    pairId
  ) => {
    // console.log("🚀 ~ placeReverseOrder ~ side, quantityToReverse, leverage, positionId, positionSide, pairId:", side, quantityToReverse, leverage, positionId, positionSide, pairId)
    // return
    try {
      dispatch(setLoading(true));
      // ====== Validation ======
      if (!["LONG", "SHORT"].includes(side))
        return showError("Invalid side. Must be LONG or SHORT.");
      if (!["LONG", "SHORT"].includes(positionSide))
        return showError("Invalid position side. Must be LONG or SHORT.");
      if (leverage <= 0) return showError("Invalid leverage selected.");
      if (!balance?.quoteCurrency || balance?.quoteCurrency <= 0)
        return showError("Insufficient balance.");
      if (!quantityToReverse || quantityToReverse <= 0)
        return showError("Please enter a valid quantity.");

      // ====== Find pair info from pairData ======
      const pair = pairData?.find((p) => p._id === pairId);
      if (!pair) return showError("Trading pair not found.");

      const fractionPer = 1.001; // Price fraction %
      const feePer = 0.0004; // Fee%
      const price = pair.buy_price * fractionPer;

      const finalQuantity = qunaityPrecision(quantityToReverse);

      // ====== Cost check ======
      const estimatedCost = (price * finalQuantity) / leverage;
      const estimatedFeeCOst = estimatedCost * feePer;
      if (balance?.quoteCurrency < estimatedCost + estimatedFeeCOst)
        return showError("Insufficient balance for this reverse order.");

      // ====== Close current position ======
      const closeRes = await appOperation.customer.close_position({
        positionId: positionId,
      });
      if (!closeRes?.success)
        return showError(closeRes?.message || "Failed to close position.");

      showError("Position close order placed successfully");

      // ====== Place reverse market order ======
      const oppositeSide = side; // the new side
      const result = await appOperation.customer.place_reverse_order({
        // pair.short_name,
        // pair.margin_asset,
        // oppositeSide,
        // +finalQuantity,
        // +leverage
        baseCurrency: pair.short_name,
        quoteCurrency: pair.margin_asset,
        marketType: "MARKET",
        side: oppositeSide,
        quantity: +finalQuantity,
        leverage: +leverage,
      });

      if (!result?.success)
        return showError(result?.message || "Failed to place reverse order.");
      showError("Reverse order placed successfully!");
    } catch (err) {
      showError(
        err?.message || "Something went wrong while placing the reverse order."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const closePosition = async (positionId) => {
    try {
      dispatch(setLoading(true));
      if (!positionId) {
        return showError("Invalid position id");
      }

      // ====== API call ======
      const result = await appOperation.customer.close_position({
        positionId: positionId,
      });

      if (!result?.success) {
        return showError(result?.message || "Failed to close position.");
      }

      showError("Position close order placed successfully");
    } catch (err) {
      showError(
        err?.message || "Something went wrong while closing the position."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const cancelFutureOrder = async (orderId) => {
    try {
      dispatch(setLoading(true));
      if (!orderId) {
        showError("Invalid order id");
        return;
      }

      // ====== API call ======
      const result = await appOperation.customer?.cancelFutureOrder({
        orderId: orderId,
      });

      if (!result?.success) {
        showError(result?.message || "Failed to cancel order.");
        return;
      }

      showError("Order cancelled successfully");
      // Remove cancelled order from local state
      setOpenOrders((prev) =>
        prev.filter((order) => {
          const id =
            order?._id ?? order?.id ?? order?.orderId ?? order?.order_id;
          return id !== orderId;
        })
      );
    } catch (err) {
      showError(
        err?.message || "Something went wrong while cancelling the order."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleCloseLeverage = async () => {
    rbSheetFuture2.current?.close();
  };
  const handleCloseFutureSheet3 = async () => {
    if (takeProfit2 > 0 || stopLoss2 < 0) {
      setTakeProfit(takeProfit2);
      setStopLoss(stopLoss2);
      setShowTpSlOption(true);
    } else {
      setShowTpSlOption(false);
    }
    rbSheetFuture3.current?.close();
  };

  const handleCloseFutureSheetDefault = async () => {
    setTakeProfit2(takeProfit);
      setStopLoss2(stopLoss);
    rbSheetFuture3.current?.close();
  };

  // console.log("🚀 ~ Futures ~ stopLoss:", stopLoss, takeProfit);

  // console.log("🚀 ~ Futures ~ openPositions:", openPositions);
  // console.log("🚀 ~ Futures ~ balance:", balance);
  // console.log("🚀 ~ Futures ~ totalIsolatedMargin:", totalIsolatedMargin);

  return (
    <>
      {/* Main Tabs: Futures and Options */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          // marginTop: 10,
          // marginBottom: 10,
          paddingHorizontal: 20,
          gap: 20,
          backgroundColor: theme !== "Dark" ? "#fff" : "#0A0A0A",
        }}
      >
        <TouchableOpacity
          onPress={() => setMainTab("Futures")}
          style={{
            flex: 1,
            paddingVertical: 12,
            alignItems: "center",
            borderBottomWidth: mainTab === "Futures" ? 2 : 0,
            // borderBottomColor:
            //   mainTab === "Futures"
            //     ? theme !== "Dark"
            //       ? "#F3BB2B"
            //       : colors.buttonDarkBg
            //     : "transparent",
          }}
        >
          <AppText
            style={{
              fontSize: 16,
              fontWeight: "600",
              color:
                mainTab === "Futures"
                  ? theme !== "Dark"
                    ? "#F3BB2B"
                    : colors.buttonDarkBg
                  : theme !== "Dark"
                  ? "#222"
                  : "#9D9D9D",
            }}
          >
            Futures
          </AppText>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => setMainTab("Options")}
          style={{
            flex: 1,
            paddingVertical: 12,
            alignItems: "center",
            borderBottomWidth: mainTab === "Options" ? 2 : 0,
            // borderBottomColor:
            //   mainTab === "Options"
            //     ? theme !== "Dark"
            //       ? "#F3BB2B"
            //       : colors.buttonDarkBg
            //     : "transparent",
          }}
        >
          <AppText
            style={{
              fontSize: 16,
              fontWeight: "600",
              color:
                mainTab === "Options"
                  ? theme !== "Dark"
                    ? "#F3BB2B"
                    : colors.buttonDarkBg
                  : theme !== "Dark"
                  ? "#222"
                  : "#9D9D9D",
            }}
          >
            Options
          </AppText>
        </TouchableOpacity> */}
      </View>

      {/* Conditionally render Futures or Options content */}
      {mainTab === "Options" ? (
        <OptionsScreen hideTopTabs={true} />
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.container,
            { backgroundColor: theme !== "Dark" ? "#fff" : "#0A0A0A" },
          ]}
        >

      {/* <SpotHeader
          title={`${base_currency}/${quote_currency}`}
          setCurrency={handleCurrencyChange}
          change={change_percentage}
          theme={theme}
        /> */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          marginTop: 10,
        }}
      >
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() => {
            rbSheetFuturePairList.current?.open(),
            setShowTpSlOption(false);
            setTakeProfit2("");
            setStopLoss2("");
            setTakeProfit("");
            setStopLoss("");
          }}
        >
          <AppText
            type={TWENTY}
            weight={BOLD}
            style={[{ color: theme !== "Dark" ? "#222" : "#fff" }]}
          >
            {selectedCoin?.short_name}
            {selectedCoin?.margin_asset}
          </AppText>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              marginLeft: 5,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                backgroundColor: "#D9D9D933",
                borderRadius: 5,
                paddingHorizontal: 5,
                justifyContent: "center",
              }}
            >
              <AppText type={EIGHT}>Prep</AppText>
            </View>
            <FastImage
              source={downIcon}
              style={{ width: 5, height: 5 }}
              tintColor={theme !== "Dark" ? "#222" : "#fff"}
            ></FastImage>
          </View>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.minicontainer,
          //   { backgroundColor: theme !== "Dark" ? "#F5F5F5" : "#111114" },
        ]}
      >
        <View style={{ gap: 20 }}>
          <View>
            <AppText style={{ color: "#BDBDBD" }} type={ELEVEN}>
              Current Price
            </AppText>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <AppText
                type={TWENTY_FOUR}
                weight={SEMI_BOLD}
                style={{
                  color: colors.green,
                  fontSize: 15,
                }}
              >
                {toFixedFive(selectedCoin?.buy_price)}
              </AppText>
              {/* <Ionicons name="arrowdown" size={20} color={'#E86161'}/> */}
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {/* <Text style={{ color: colors.white }}> = $0.057508</Text> */}

            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <Text
                style={{
                  color:
                    selectedCoin?.change_percentage < 0
                      ? colors.red
                      : colors.green,
                }}
              >
                {" "}
                {selectedCoin?.change_percentage}%
              </Text>
              <FastImage
                source={selectedCoin?.change_percentage < 0 ? downIcon : upIcon}
                resizeMode="contain"
                style={{ width: 10, height: 10 }}
                tintColor={
                  selectedCoin?.change_percentage < 0
                    ? colors.red
                    : colors.green
                }
              />
            </View>
          </View>
        </View>
        <View style={{ gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h High</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
                weight={SEMI_BOLD}
              >
                {toFixedFive(selectedCoin?.high)}
              </AppText>
            </View>
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Low</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
                weight={SEMI_BOLD}
              >
                {toFixedFive(selectedCoin?.low)}
              </AppText>
            </View>
            {/* <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Vol</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
              >
                {twoFixedTwo(volume)} {base_currency}
              </AppText>
            </View> */}
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Change</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
                weight={SEMI_BOLD}
              >
                {toFixedFive(selectedCoin?.change)}
              </AppText>
            </View>
            <View style={styles.contain}>
              <AppText style={{ color: "#898989", alignSelf: "flex-end" }}>
                24h Vol
              </AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
                weight={SEMI_BOLD}
              >
                {twoFixedZero(selectedCoin?.volume)}
              </AppText>
            </View>
            {/* <View style={styles.contain}>
              <AppText style={{ color: "#898989" }}>24h Vol</AppText>
              <AppText
                style={{
                  color: theme !== "Dark" ? "#222" : "#fff",
                  fontWeight: "500",
                }}
              >
                {twoFixedTwo(volume)} {base_currency}
              </AppText>
            </View> */}
          </View>
        </View>
      </View>

      <View>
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
          style={{ width: Width, height: 300, backgroundColor: "#0A0A0A" }}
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
        {/* Right Section (Order Book) */}
        <View style={styles.leftPanel}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View>
              <AppText style={{ color: "#9D9D9D" }}>Price</AppText>
              <AppText style={{ color: "#9D9D9D" }}>
                ({selectedCoin?.margin_asset})
              </AppText>
            </View>
            <View>
              <AppText style={{ color: "#9D9D9D" }}>Quantity</AppText>
              <AppText style={{ color: "#9D9D9D" }}>
                ({selectedCoin?.short_name})
              </AppText>
            </View>

            {/* <AppText style={{color: "#9D9D9D"}} >Quantity({base_currency})</AppText> */}
          </View>
          <FlatList
            data={SellOrders?.slice(0, 8)}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => {
              const remaining = toFinite(item?.size);
              const denom =
                maxSellVolume > 0 && Number.isFinite(maxSellVolume)
                  ? maxSellVolume
                  : 1;
              const ratio = clamp01(remaining / denom);

              // ensure locations are strictly non-decreasing and finite
              const a = ratio;
              const b = Math.min(1, a + 1e-6);
              return (
                <TouchableOpacity
                  onPress={() => handleAmount(item?.price, item?.size)}
                >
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
                      {toFixedFive(item?.size)}
                    </AppText>
                  </LinearGradient>
                </TouchableOpacity>
              );
            }}
            contentContainerStyle={
              SellOrders?.length === 0
                ? styles.emptyListContainer
                : undefined
            }
            ListEmptyComponent={
              <View style={styles.emptyOrderBook}>
                <AppText type={TWELVE} style={{ color: colors.secondaryText }}>
                  No ask data
                </AppText>
              </View>
            }
          />
          <View style={styles.currentPriceBox}>
            <AppText style={[styles.currentPrice]}>
              {toFixedFive(selectedCoin?.buy_price)}
            </AppText>
            <AppText
              style={[
                styles.currentPriceUSD,
                {
                  color:
                    selectedCoin?.change_percentage > 0
                      ? colors.green
                      : colors.red,
                },
              ]}
            >
              ~{selectedCoin?.change_percentage}%
            </AppText>
          </View>
          <FlatList
            data={BuyOrders?.slice(0, 8)}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => {
              const remaining = toFinite(item?.size);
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
                      {toFixedFive(item?.size)}
                    </AppText>
                  </LinearGradient>
                </TouchableOpacity>
              );
            }}
            contentContainerStyle={
              BuyOrders?.length === 0
                ? styles.emptyListContainer
                : undefined
            }
            ListEmptyComponent={
              <View style={styles.emptyOrderBook}>
                <AppText type={TWELVE} style={{ color: colors.secondaryText }}>
                  No bid data
                </AppText>
              </View>
            }
          />
          {/* <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <TouchableOpacity
              style={[styles.dropdown, { width: "70%" }]}
              onPress={() => rbSheetNumber?.current?.open()}
            >
              <AppText style={styles.dropdownText}>{numberSelect}</AppText>
              <FastImage
                source={back_ic}
                resizeMode="contain"
                style={{ height: 10, width: 10 }}
                tintColor={"#9D9D9D"}
                transform={[{ rotate: "270deg" }]}
              />
            </TouchableOpacity>
            <View
              style={[
                styles.dropdown,
                { width: "25%", flexDirection: "column" },
              ]}
            >
              <View
                style={{ backgroundColor: colors.red, height: 5, width: 15 }}
              ></View>
              <View
                style={{ backgroundColor: colors.green, height: 5, width: 15 }}
              ></View>
            </View>
          </View> */}
        </View>
        {/* Left Section */}
        <View style={styles.rightPanel}>
          {/* Tab */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              onPress={() => {
                setTab("Cross");
                // setIsBuy(true);
              }}
              style={[
                styles.tab,
                // {
                //   backgroundColor:
                //     tab === "Cross" && colors.white_fifteen,
                // },

                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                type={NINE}
                style={[
                  styles.tabText,
                  {
                    color: colors.white,
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                Cross
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => rbSheetFuture2?.current?.open()}
              style={[
                styles.tab,

                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                type={NINE}
                style={[
                  styles.tabText,
                  {
                    color: "#fff",
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                {Leverage}x
              </AppText>
            </TouchableOpacity>
          </View>
          <View style={styles.typeContainer}>
            <TouchableOpacity
              onPress={() => {
                setIsLimit(true);
                setOrderType("Limit");
                setShowTpSlOption(false);
                setQuantity("");
                setPercentage(0);
              }}
              style={[
                styles.type,
                {
                  backgroundColor:
                    orderType === "Limit" ? colors.buttonDarkBg : "#0A0A0A",
                },

                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                type={NINE}
                style={[
                  styles.tabText,
                  {
                    color: orderType === "Limit" ? colors.black : colors.white,
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                Limit
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setIsLimit(false);
                setOrderType("Market");
                setShowTpSlOption(false);
                setQuantity("");
                setPercentage(0);
              }}
              style={[
                styles.type,
                {
                  backgroundColor:
                    orderType === "Market" ? colors.buttonDarkBg : "#0A0A0A",
                },

                // tab === item && styles.activeTab,
              ]}
            >
              <AppText
                type={NINE}
                style={[
                  styles.tabText,
                  {
                    color: orderType === "Market" ? colors.black : colors.white,
                  },
                  // tab === item && styles.activeTabText,
                ]}
              >
                Market
              </AppText>
            </TouchableOpacity>
          </View>

          {/* Price Input */}
          <AppText style={{ color: "#9D9D9D" }} type={NINE}>
            Price
          </AppText>
          <View style={styles.input}>
            <TextInput
              value={
                orderType === "Limit"
                  ? limitPriceInput !== ""
                    ? limitPriceInput
                    : limitPrice?.toString()
                  : "Market Price"
              }
              keyboardType="numeric"
              style={{ color: "#FFFFFF", width: "90%" }}
              editable={orderType === "Limit"}
              onChangeText={(text) => {
                if (text === "") {
                  setLimitPriceInput("");
                  setLimitPrice(0);
                  setPercentage(0);
                  return;
                }
                // Validate numeric input format - allow incomplete numbers while typing
                if (/^\d*\.?\d*$/.test(text)) {
                  setLimitPriceInput(text);
                  const num = parseFloat(text);
                  // Store the number for calculations, but keep raw text for display
                  if (!isNaN(num) && isFinite(num)) {
                    setLimitPrice(num);
                  } else if (text === ".") {
                    setLimitPrice(0);
                  }
                }
                setPercentage(0);
              }}
              onBlur={() => {
                // Apply precision when user finishes typing
                if (
                  limitPrice &&
                  typeof limitPrice === "number" &&
                  limitPrice > 0
                ) {
                  const precisePrice = pricePrecision(limitPrice);
                  setLimitPrice(precisePrice);
                  setLimitPriceInput(precisePrice.toString());
                } else {
                  setLimitPriceInput("");
                }
              }}
            />
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              {/* <AppText style={{ color: "#01BC8D" }} type={NINE}>
                Last
              </AppText> */}
              <AppText style={{ color: "#9D9D9D" }} type={NINE}>
                {selectedCoin?.margin_asset}
              </AppText>
            </View>
          </View>

          <AppText style={{ color: "#9D9D9D" }} type={NINE}>
            Amount{" "}
            <AppText color={BLACK} type={NINE}>
              ({selectedCoin?.short_name})
            </AppText>
          </AppText>
          <View style={styles.input}>
            <TextInput
              value={quantity?.toString()}
              keyboardType="numeric"
              placeholder={"Enter Quantity"}
              placeholderTextColor={colors.white}
              style={{ color: "#fff", width: "90%" }}
              onChangeText={(text) => {
                if (text === "") {
                  setQuantity("");
                  setPercentage(0);
                  return;
                }
                // Validate numeric input format
                if (/^\d*\.?\d*$/.test(text)) {
                  // Store the raw text while typing to preserve decimal point
                  setQuantity(text);
                }
                setPercentage(0);
              }}
              onBlur={() => {
                // Apply precision when user finishes typing
                if (quantity && quantity !== "") {
                  const num = parseFloat(quantity);
                  if (!isNaN(num) && isFinite(num)) {
                    setQuantity(qunaityPrecision(num));
                  }
                }
              }}
            />
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <AppText style={{ color: "#9D9D9D" }} type={NINE}>
                {selectedCoin?.short_name}
              </AppText>
            </View>
          </View>

          {/* Percent Buttons */}
          <View style={styles.percentButtons}>
            {[25, 50, 75, 100].map((value) => (
              <TouchableOpacity
                key={value}
                onPress={() => computeQuantityFromBalance(value)}
                style={[
                  styles.percentBtn,
                  {
                    backgroundColor:
                      percentage === value ? colors.buttonDarkBg : "#FFFFFF1A",
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      percentage === value
                        ? "#fff"
                        : theme !== "Dark"
                        ? "#FFFFFF80"
                        : "#FFFFFF80",
                    // fontSize: 8,
                  }}
                  type={TWELVE}
                >
                  {value}%
                </AppText>
              </TouchableOpacity>
            ))}
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <AppText color={BLACK} type={TWELVE}>
              Avail.
            </AppText>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <AppText color={BLACK} type={TWELVE}>
                {toFixedFive(balance?.quoteCurrency)}
              </AppText>
              <FastImage
                source={futureTransferIcon}
                resizeMode="contain"
                style={{ width: 10, height: 10 }}
                tintColor={colors.green}
              />
            </View>
          </View>

          <View
            style={{
              marginVertical: 10,
              marginBottom: 15,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
              onPress={() => rbSheetFuture3?.current?.open()}
            >
              <View
                style={{
                  height: 16,
                  width: 16,
                  borderWidth: 1,
                  borderColor: "#FFFFFFB2",
                  borderRadius: 10,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {showTpSlOption && (
                  <View
                    style={{
                      height: 8,
                      width: 8,
                      borderWidth: 1,
                      borderColor: "#FFFFFFB2",
                      borderRadius: 10,
                      backgroundColor: colors.buttonBg,
                    }}
                  ></View>
                )}
              </View>
              <AppText style={{ color: "#FFFFFFB2" }} type={TWELVE}>
                TP/SL
              </AppText>
            </TouchableOpacity>
            {/* <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <View
                style={{
                  height: 10,
                  width: 10,
                  borderWidth: 1,
                  borderColor: "#FFFFFFB2",
                  borderRadius: 10,
                }}
              ></View>
              <AppText style={{ color: "#FFFFFFB2" }} type={TEN}>
                TP/SL of Short
              </AppText>
            </View> */}
          </View>
          {/* <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              marginBottom: 10,
            }}
          >
            <View
              style={{
                height: 10,
                width: 10,
                borderWidth: 1,
                borderColor: "#FFFFFFB2",
                borderRadius: 10,
              }}
            ></View>
            <AppText style={{ color: "#FFFFFFB2" }} type={TEN}>
              Reduce only
            </AppText>
          </View> */}

          {/* Buy Button */}
          {/* <TouchableOpacity style={styles.buyBtn}>
              <AppText style={styles.buyBtnText}>Buy BTC</AppText>
            </TouchableOpacity> */}
          {balance?.quoteCurrency < futuresRisk?.cost ||
          quantity <= 0 ||
          (orderType === "Limit" && limitPrice <= 0) ? (
            <Button
              children="Buy/Long"
              containerStyle={[
                // styles.mainButton,
                { backgroundColor: colors.green },
              ]}
              onPress={() => {
                validateOrder({
                  balance: balance?.quoteCurrency || 0,
                  futuresRisk,
                  quantity,
                  orderType,
                  limitPrice,
                });
              }}
              titleStyle={{ color: colors.white }}
            />
          ) : (
            <Button
              children="Buy/Long"
              containerStyle={[
                // styles.mainButton,
                { backgroundColor: colors.green },
              ]}
              onPress={() => placeFutureOrder("LONG")}
              titleStyle={{ color: colors.white }}
            />
          )}
          <View style={{ marginVertical: 10 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Cost
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  - {futuresRisk?.cost || "---"} 
                </AppText>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Cost
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  - {futuresRisk?.cost || "---"} 
                </AppText>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 5,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Max long
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  NL
                </AppText>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Max short
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  NL
                </AppText>
              </View>
            </View>
          </View>

          {/* <Button
            children="Sell/Short"
            containerStyle={[
              { backgroundColor: colors.red },
            ]}
            // onPress={() => onSubmit()}
            titleStyle={{ color: colors.white }}
          /> */}
          {balance?.quoteCurrency < futuresRisk?.cost ||
          quantity <= 0 ||
          (orderType === "Limit" && limitPrice <= 0) ? (
            <Button
              children="Sell/Short"
              containerStyle={[{ backgroundColor: colors.red }]}
              onPress={() => {
                validateOrder({
                  balance: balance?.quoteCurrency || 0,
                  futuresRisk,
                  quantity,
                  orderType,
                  limitPrice,
                });
              }}
              titleStyle={{ color: colors.white }}
            />
          ) : (
            <Button
              children="Sell/Short"
              containerStyle={[{ backgroundColor: colors.red }]}
              onPress={() => placeFutureOrder("SHORT")}
              titleStyle={{ color: colors.white }}
            />
          )}
          <View style={{ marginVertical: 10 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Liq Price
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  {futuresRisk?.shortLiq || "---"} 
                </AppText>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Liq Price
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  {futuresRisk?.longLiq || "---"} 
                </AppText>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 5,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Taker Fee
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  0.4%
                </AppText>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <AppText type={TWELVE} style={{ color: "#FFFFFF66" }}>
                  Maker Fee
                </AppText>
                <AppText type={TWELVE} style={{ color: "#FFFFFF" }}>
                  {" "}
                  0.2%
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Tabs - Only show when Futures tab is active */}
      {mainTab === "Futures" && (
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
            alignItems: "center",
            marginHorizontal: 15,
            gap: 15,
            justifyContent: "space-between",
            borderBottomWidth: 0.5,
            borderColor: "#302F2F",
            paddingBottom: 10,
            paddingHorizontal: 10,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <TouchableOpacity onPress={() => setActiveTab(2)}>
              <AppText
                style={[
                  activeTab == 2
                    ? {
                        borderBottomWidth: 3,
                        // borderColor: "#F3BB2B",
                        color: theme !== "Dark" ? "#F3BB2B" : colors.buttonDarkBg,
                        fontSize: 12,
                        fontWeight: "600",
                        // paddingBottom: 6,
                      }
                    : {
                        fontWeight: "600",
                        fontSize: 12,
                        color: theme !== "Dark" ? "#222" : "#9D9D9D",
                      },
                ]}
              >
                Open Positions
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab(1)}>
              <AppText
                style={[
                  activeTab == 1
                    ? {
                        borderBottomWidth: 3,
                        // borderColor: "#F3BB2B",
                        color: theme !== "Dark" ? "#F3BB2B" : colors.buttonDarkBg,
                        fontSize: 12,
                        fontWeight: "600",
                        // paddingBottom: 6,
                      }
                    : {
                        fontWeight: "600",
                        fontSize: 12,
                        color: theme !== "Dark" ? "#222" : "#9D9D9D",
                        // marginHorizontal: 15,
                      },
                ]}
              >
                Open Orders ({OpenOrders?.length})
              </AppText>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() =>
              NavigationService.navigate(routes.FUTURE_ORDER_HISTORY, {
                selectedCoin,
              })
            }
          >
            <FastImage
              source={printIcon}
              resizeMode="contain"
              style={{ width: 18, height: 18 }}
              tintColor={"#9D9D9D"}
            />
          </TouchableOpacity>
        </View>
      )}

      {/* <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 10,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          justifyContent: "space-between",
          borderBottomWidth: 0.5,
          borderColor: "#302F2F",
        }}
      > */}
      {/* <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#919191",
              width: 15,
              height: 15,
              borderRadius: 5,
              alignItems: "center",
              justifyContent: "center",
            }}
          ></View>
          <AppText type={TEN}>Hide Oyher pairs</AppText>
        </View> */}

      {/* <View
          style={{
            backgroundColor: "#D9D9D933",
            width: 120,
            height: 30,
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AppText type={TEN}>Close All Positions</AppText>
        </View> */}
      {/* </View> */}

      {/* Bottom Tab Content - Only show when Futures tab is active */}
      {mainTab === "Futures" && (
        <>
          {activeTab == 2 ? (
        openPositions?.length === 0 ? (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 40,
            }}
          >
            <FastImage
              source={folder}
              resizeMode="contain"
              style={{ width: 80, height: 80, marginBottom: 16 }}
            />
          </View>
        ) : (
          openPositions?.map((position, index) => {
            const side =
              position?.side ??
              position?.positionSide ??
              position?.direction ??
              position?.position_side;
            const leverage =
              position?.leverage ??
              position?.leverage_value ??
              position?.current_leverage;
            const marginMode = position?.marginMode ?? position?.marginType;
            const pnlValue =
              position?.unrealizedPnl ?? position?.pnl ?? position?.profit ?? 0;
            const pnlNumeric = Number(pnlValue);
            const pnlColor = Number.isFinite(pnlNumeric)
              ? pnlNumeric >= 0
                ? colors.green
                : colors.red
              : colors.white;
            const quantity =
              position?.quantity ?? position?.positionAmt ?? position?.size;
            const filled =
              position?.executedQty ??
              position?.filled_quantity ??
              position?.filledQty ??
              0;
            const entryPrice =
              position?.entryPrice ??
              position?.avgEntryPrice ??
              position?.price;
            const markPrice =
              position?.markPrice ??
              position?.lastMarkPrice ??
              position?.lastPrice ??
              position?.marketPrice;
            const liquidationPrice = position?.liquidationPrice;
            const isolatedMargin = position?.isolatedMargin;
            const maintenanceMargin = position?.maintenanceMargin;
            const time =
              position?.updatedAt ?? position?.createdAt ?? position?.time;
            const leverageLabel = leverage ? `${leverage}x` : "";
            const directionLabel = [side, leverageLabel]
              .filter(Boolean)
              .join(" • ");

            return (
              <View key={position?._id || index} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View style={styles.headerLeft}>
                    <AppText style={styles.symbolText}>
                      {formatOrderPair(position)}
                    </AppText>
                    {marginMode && (
                      <View style={styles.perpBadge}>
                        <AppText style={styles.perpText}>{marginMode}</AppText>
                      </View>
                    )}
                  </View>
                  <AppText style={styles.timeText}>
                    {formatOrderDate(time)}
                  </AppText>
                </View>

                <View style={styles.typeRow}>
                  <AppText
                    style={[
                      styles.typeText,
                      { color: getOrderSideColor(side) },
                    ]}
                  >
                    {directionLabel || "--"}
                  </AppText>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.labels}>
                    <AppText style={styles.label}>PnL</AppText>
                    <AppText style={styles.label}>Quantity</AppText>
                    <AppText style={styles.label}>Filled</AppText>
                    <AppText style={styles.label}>Entry Price</AppText>
                    <AppText style={styles.label}>Mark Price</AppText>
                    <AppText style={styles.label}>Liq. Price</AppText>
                    <AppText style={styles.label}>Isolated Margin</AppText>
                    <AppText style={styles.label}>Maintenance Margin</AppText>
                  </View>
                  <View style={styles.values}>
                    <AppText style={[styles.value, { color: pnlColor }]}>
                      {formatOrderNumber(pnlValue)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(quantity)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(filled)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(entryPrice)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(markPrice)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(liquidationPrice)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(isolatedMargin)}
                    </AppText>
                    <AppText style={styles.value}>
                      {formatOrderNumber(maintenanceMargin)}
                    </AppText>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 12,
                  }}
                >
                  {/* <TouchableOpacity
                    style={{
                      flex: 1,
                      backgroundColor: "#FFFFFF0A",
                      height: 36,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: "#23262F",
                      marginRight: 6,
                    }}
                    onPress={() =>
                      placeReverseOrder(
                        position?.side === "LONG" ? "SHORT" : "LONG",
                        position?.quantity,
                        position?.leverage,
                        position?._id,
                        position?.side,
                        position?.pair_id
                      )
                    }
                  >
                    <AppText type={TWELVE}>Reverse</AppText>
                  </TouchableOpacity> */}
                  <TouchableOpacity
                    style={{
                      flex: 1,
                      backgroundColor: "#FFFFFF0A",
                      height: 36,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: "#23262F",
                      marginLeft: 6,
                    }}
                    onPress={() => closePosition(position?._id)}
                  >
                    <AppText type={TWELVE}>Market Close</AppText>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )
      ) : OpenOrders?.length === 0 ? (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 40,
          }}
        >
          <FastImage
            source={folder}
            resizeMode="contain"
            style={{ width: 80, height: 80, marginBottom: 16 }}
          />
        </View>
      ) : (
        OpenOrders?.map((order, index) => {
          const side =
            order?.side ??
            order?.positionSide ??
            order?.direction ??
            order?.order_side ??
            order?.position_side;
          const type =
            order?.type ??
            order?.orderType ??
            order?.order_type ??
            order?.positionType;
          const status = order?.status ?? order?.order_status ?? order?.state;
          const quantity =
            order?.quantity ?? order?.origQty ?? order?.size ?? order?.amount;
          const filled =
            order?.executedQty ??
            order?.filled_quantity ??
            order?.filledQty ??
            order?.cumulativeFilledQuantity;
          const price =
            order?.price ??
            order?.orderPrice ??
            order?.limitPrice ??
            order?.entryPrice;
          const triggerPrice =
            order?.triggerPrice ?? order?.stopPrice ?? order?.stop_price;
          const time =
            order?.createdAt ??
            order?.updatedAt ??
            order?.orderTime ??
            order?.time;
          const reduceOnly = order?.reduceOnly ?? false;
          const postOnly = order?.postOnly ?? false;
          const takeProfit = order?.takeProfitPnl ?? null;
          const stopLoss = order?.stopLossPnl ?? null;
          const orderId = order?.orderId;

          // Trigger Condition
          let triggerCondition = "---";
          if (order.isSL && order.positionSide) {
            triggerCondition =
              order.positionSide === "LONG" ? `<= ${price}` : `>= ${price}`;
          } else if (order.isTP && order.positionSide) {
            triggerCondition =
              order.positionSide === "LONG" ? `>= ${price}` : `<= ${price}`;
          }

          return (
            <View key={orderId || index} style={styles.orderCard}>
              {/* Header */}
              <View style={styles.orderHeader}>
                <View style={styles.headerLeft}>
                  <AppText style={styles.symbolText}>
                    {formatOrderPair(order)}
                  </AppText>
                  {type && (
                    <View style={styles.perpBadge}>
                      <AppText style={styles.perpText}>{type}</AppText>
                    </View>
                  )}
                </View>
                <AppText style={styles.timeText}>
                  {formatOrderDate(time)}
                </AppText>
              </View>

              <View style={styles.typeRow}>
                <AppText
                  style={[styles.typeText, { color: getOrderSideColor(side) }]}
                >
                  {`${type || "--"} / ${side || "--"}`}
                </AppText>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.labels}>
                  <AppText style={styles.label}>Quantity</AppText>
                  <AppText style={styles.label}>Filled</AppText>
                  <AppText style={styles.label}>Price</AppText>
                  <AppText style={styles.label}>Trigger</AppText>
                  <AppText style={styles.label}>TP/SL</AppText>
                  <AppText style={styles.label}>Reduce</AppText>
                  <AppText style={styles.label}>Post</AppText>
                  <AppText style={styles.label}>Status</AppText>
                </View>
                <View style={styles.values}>
                  <AppText style={styles.value}>
                    {formatOrderNumber(quantity)}
                  </AppText>
                  <AppText style={styles.value}>
                    {formatOrderNumber(filled)}
                  </AppText>
                  <AppText style={styles.value}>
                    {formatOrderNumber(price)}
                  </AppText>
                  <AppText style={styles.value}>{triggerCondition}</AppText>
                  <AppText style={styles.value}>
                    {takeProfit ?? stopLoss ?? "---"}
                  </AppText>
                  <AppText style={styles.value}>
                    {reduceOnly ? "Yes" : "No"}
                  </AppText>
                  <AppText style={styles.value}>
                    {postOnly ? "Yes" : "No"}
                  </AppText>
                  <AppText
                    style={[
                      styles.value,
                      { color: getOrderStatusColor(status, colors.white) },
                    ]}
                  >
                    {status ?? "--"}
                  </AppText>
                </View>
              </View>

              {/* Cancel Button */}
              <View
                style={{
                  marginTop: 12,
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <TouchableOpacity
                  style={{
                    backgroundColor: colors.red + "20",
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 6,
                    borderWidth: 1,
                    borderColor: colors.red,
                  }}
                  onPress={() => orderId && cancelFutureOrder(orderId)}
                >
                  <AppText
                    type={TWELVE}
                    weight={SEMI_BOLD}
                    style={{ color: colors.red }}
                  >
                    Cancel
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      )}
        </>
      )}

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
            backgroundColor: "#1D1D1D",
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
        ref={rbSheetFuture1}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={300}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: "#1D1D1D",
            height: 400,
            borderRadius: 20,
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
        <FutureSheet1 />
      </RBSheet>
      <RBSheet
        ref={rbSheetFuture2}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={300}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: "#1D1D1D",
            height: 300,
            borderRadius: 20,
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
        <AdjustLeverage
          onSelectLeverage={setLeverage}
          leverage={Leverage}
          onClose={handleCloseLeverage}
        />
      </RBSheet>
      <RBSheet
        ref={rbSheetFuturePairList}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={450}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: "#1D1D1D",
            height: 450,
            borderRadius: 20,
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
        <FuturePairList
          pairs={filteredPairs}
          selectedPair={selectedCoin}
          onSelectPair={handlePairListSelect}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          theme={theme}
        />
      </RBSheet>
      <RBSheet
        ref={rbSheetFuture3}
        closeOnDragDown={false}
        closeOnPressMask={false}
        height={350}
        animationType="none"
        customStyles={{
          container: {
            backgroundColor: "#1D1D1D",
            height: 350,
            borderRadius: 20,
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
        <FutureSheet3
          stopLoss={stopLoss2}
          takeProfit={takeProfit2}
          setStopLoss={setStopLoss2}
          setTakeProfit={setTakeProfit2}
          onClose={handleCloseFutureSheet3}
          onCloseDefault={handleCloseFutureSheetDefault}
        />
      </RBSheet>
      <RBSheet
        ref={rbSheetlimit}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={100}
        animationType="none"
        customStyles={{
          container: {
            // backgroundColor:
            //   theme !== "Dark" ? "#EBEAE7" : colors.white_fifteen,
            backgroundColor: "#1D1D1D",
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
      <SpinnerSecond
        loading={
          isLoading ||
          (!futureSocketDataReceived && socket) ||
          (!binanceSocketDataReceived &&
            selectedCoin &&
            Object.keys(selectedCoin).length > 0)
        }
      />
        </ScrollView>
      )}
    </>
  );
};

export default Futures;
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
    // flexDirection: "row",
    alignItems: "flex-start",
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
    flex: 4,
    paddingRight: 8,
  },
  rightPanel: {
    flex: 6,
    // borderLeftWidth: 1,
    // borderColor: '#ddd',
    paddingLeft: 8,
  },
  tabContainer: {
    flexDirection: "row",
    marginVertical: 10,
  },
  tab: {
    // flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    // backgroundColor: "#f2f2f2",
    alignItems: "center",
    borderRadius: 4,
    marginRight: 6,
    borderWidth: 0.5,
    borderColor: "#FFFFFF80",
  },
  typeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  type: {
    width: "50%",
    paddingVertical: 8,
    // paddingHorizontal: 16,
    // flex: 1,
    // paddingHorizontal: 8,
    // paddingVertical: 4,
    // backgroundColor: "#f2f2f2",
    alignItems: "center",
    borderRadius: 4,
    marginRight: 6,
    borderWidth: 0.5,
    borderColor: "#FFFFFF80",
  },
  typeText: {
    fontWeight: "500",
    color: "#000",
  },
  activeType: {
    backgroundColor: "#00C076",
  },
  activeTypeText: {
    color: "#fff",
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
    borderWidth: 1,
    borderColor: "#23262F",
    padding: 6,
    borderRadius: 6,
    justifyContent: "space-between",
    marginBottom: 10,
    backgroundColor: "#141414",
    alignItems: "center",
  },
  dropdownText: {
    fontSize: 9,
    color: "#9D9D9D",
  },
  input: {
    // borderWidth: 1,
    // borderColor: '#ccc',
    height: 40,
    borderRadius: 6,
    paddingHorizontal: 12,
    // paddingVertical: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    // width: "100%",
    marginBottom: 10,
    backgroundColor: "#FFFFFF1A",
    // fontWeight: "600",
    marginTop: 3,
  },
  percentButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    // marginTop: 8,
  },
  percentBtn: {
    // borderWidth: 1,
    // borderColor: '#aaa',
    borderRadius: 3,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF1A",
  },
  selectedPercentBtn: (theme) => ({
    backgroundColor: colors.buttonDarkBg,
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
    paddingVertical: 4,
    paddingHorizontal: 4,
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
    marginBottom: 10,
    // flexDirection: "row",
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
    // color: "#9D9D9D",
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
  orderCard: {
    backgroundColor: "#0f0f0f",
    borderRadius: 6,
    padding: 14,
    marginBottom: 12,
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  symbolText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginRight: 8,
  },
  perpBadge: {
    backgroundColor: "#2b2b2b",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  perpText: {
    color: "#c7c7c7",
    fontSize: 11,
  },
  timeText: {
    color: "#77797a",
    fontSize: 13,
  },
  typeRow: {
    marginVertical: 6,
  },
  typeText: {
    fontSize: 15,
    fontWeight: "600",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 6,
    gap: 16,
  },
  labels: {
    flex: 1,
  },
  values: {
    alignItems: "flex-end",
    minWidth: 140,
  },
  label: {
    color: "#5c5c5c",
    fontSize: 14,
    marginBottom: 10,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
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
