import { View } from "react-native";
import { memeXtext, searchIcon } from "../../helper/ImageAssets";
import { TouchableOpacity } from "react-native-gesture-handler";
import {
  AppText,
  BLACK,
  FIFTEEN,
  FOURTEEN,
  SEMI_BOLD,
  THIRTEEN,
  YELLOW,
} from "../../common";
import FastImage from "react-native-fast-image";
import { colors } from "../../theme/colors";
import { useAppSelector } from "../../store/hooks";
import NavigationService from "../../navigation/NavigationService";
import { SEARCH_SCREEN } from "../../navigation/routes";

const MarketHeader = ({ activeTab, setActiveTab }) => {
  const theme = useAppSelector((state) => state.auth.theme);
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: theme !== "Dark" ? colors.whiteShadow : "transparent",
        height: 40,
        alignItems: "center",
        paddingHorizontal: 20,
      }}
    >
      <TouchableOpacity onPress={() => setActiveTab("Favourite")}>
        <AppText
          type={FOURTEEN}
          weight={SEMI_BOLD}
          color={activeTab === "Favourite" ? YELLOW : BLACK}
        >
          Favourite
        </AppText>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setActiveTab("Spots")}>
        <AppText
          type={FOURTEEN}
          weight={SEMI_BOLD}
          color={activeTab === "Spots" ? YELLOW : BLACK}
        >
          Spots
        </AppText>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setActiveTab("Discover")}>
        <AppText
          type={FOURTEEN}
          weight={SEMI_BOLD}
          color={activeTab === "Discover" ? YELLOW : BLACK}
        >
          Discover
        </AppText>
      </TouchableOpacity>
      {activeTab === "MemeX" ? (
        <TouchableOpacity onPress={() => setActiveTab("MemeX")}>
          <AppText weight={SEMI_BOLD} color={YELLOW} type={FOURTEEN}>
            MemeX
          </AppText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => setActiveTab("MemeX")}>
          <FastImage
            source={memeXtext}
            resizeMode="contain"
            style={{ width: 50, height: 20 }}
          />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        onPress={() => NavigationService.navigate(SEARCH_SCREEN)}
      >
        <FastImage
          source={searchIcon}
          resizeMode="contain"
          style={{ width: 15, height: 15 }}
          tintColor={"#595757"}
        />
      </TouchableOpacity>
    </View>
  );
};

export default MarketHeader;
