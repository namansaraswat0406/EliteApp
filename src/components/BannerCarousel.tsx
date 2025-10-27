import React from "react";
import { View, Image, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const banners = [
  require("../../assets/onboarding1.png"),
  require("../../assets/onboarding2.png"),
  require("../../assets/onboarding3.png"),
];

const BannerCarousel = () => {
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={{ marginVertical: 10 }}
    >
      {banners.map((img, index) => (
        <View key={index} style={{ width, height: 180 }}>
          <Image
            source={img}
            resizeMode="cover"
            style={{ width: "100%", height: "100%", borderRadius: 12 }}
          />
        </View>
      ))}
    </ScrollView>
  );
};

export default BannerCarousel;
