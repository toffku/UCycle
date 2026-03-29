import { router } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {};

const WelcomeScreen = (props: Props) => {
  const handlePress = () => {
    router.push("/preference-select");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Image
        source={require("../assets/images/welcome-bg.png")}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/images/logos/logo.png")}
          style={styles.logo}
        />
        <Text
          style={{
            fontSize: 16,
            color: "rgba(0, 0, 0, 0.7)",
            textAlign: "left",
            marginBottom: 32,
            fontFamily: "Google-Sans-Regular",
            includeFontPadding: false,
          }}
        >
          Get cycling routes personalised to you.
        </Text>
      </View>
      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  logoContainer: {
    justifyContent: "flex-end",
    alignItems: "flex-start",
    flex: 1,
    marginBottom: 80,
    width: "100%",
  },
  logo: {
    width: 220,
    height: 100,
    resizeMode: "cover",
  },
  button: {
    marginBottom: 40,
    width: "100%",
    paddingVertical: 18,
    backgroundColor: "#1e88e5",
    borderRadius: 15,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontFamily: "Google-Sans-Bold",
    includeFontPadding: false,
  },
});
