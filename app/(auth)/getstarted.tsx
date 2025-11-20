import { Link } from "expo-router";
import React from "react";
import { ImageBackground, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const imageurl = require("../../assets/images/guss.jpeg");

export default function GetStarted() {
  return (
    <SafeAreaView>
      <View className="flex: 1">
        <View
          style={{ display: "flex", justifyContent: "center", marginTop: 20 }}
        >
          <ImageBackground
            source={imageurl}
            style={{ width: "100%", height: 350 }}
          />
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginTop: 20,
            padding: 20,
          }}
        >
          <Text
            style={{
              fontSize: 32,
              textTransform: "none",
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            Let's get started
          </Text>
          <Text style={{ textAlign: "center", fontSize: 22 }}>
            Sign up or log in to find the best place for you.
          </Text>
        </View>
        <View style={{ padding: 20, margin: "auto", width: "100%" }}>
          <Link
            style={{
              backgroundColor: "#FF686B",
              color: "#FFFFFF",
              width: "100%",
              textAlign: "center",
              fontSize: 22,
              borderRadius: 30,
              textTransform: "uppercase",
              padding: 8,
            }}
            href="/createaccount"
          >
            sign up
          </Link>
        </View>
        <View style={{ padding: 20, margin: "auto", width: "100%" }}>
          <Text style={{ textAlign: "center", fontSize: 22 }}>or</Text>
        </View>
        <View style={{ padding: 20, margin: "auto", width: "100%" }}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 22,
              backgroundColor: "#FFFFFF",
              width: "100%",
              padding: 8,
              borderRadius: 30,
            }}
          >
            sign in with google
          </Text>
        </View>
        <View style={{ padding: 20, margin: "auto", width: "100%" }}>
          <Text style={{ textAlign: "center", fontSize: 14 }}>
            Do you have an account already ?{" "}
            <Link href={"/welcome"} style={{ color: "#FF686B" }}>
              log in
            </Link>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
