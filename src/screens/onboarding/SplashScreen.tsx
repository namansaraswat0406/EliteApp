import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, Animated } from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function SplashScreen({ navigation }: any) {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace("Main");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ScreenWrapper>
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, alignItems: "center" }}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/4211/4211775.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.title}>Elite Vision Care</Text>
        <Text style={styles.subtitle}>See the World Clearly 👁️</Text>
      </Animated.View>
    </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 20,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 1,
  },
  subtitle: {
    color: "#B0C4DE",
    fontSize: 14,
    marginTop: 6,
  },
});
