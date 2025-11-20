import { Link } from "expo-router";
import React from "react";
import { ImageBackground, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const imageurl = require("../../assets/images/guss.jpeg");

export default function GetStarted() {
  return (
    <SafeAreaView>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 80,
          position: "relative",
          paddingVertical: 10,
        }}
      >
        <View
          style={{ display: "flex", justifyContent: "center", marginTop: 20 }}
        >
          <ImageBackground
            source={imageurl}
            style={{ width: "100%", height: 350 }}
          />
        </View>
        <View
          style={{ position: "absolute", top: "20%", zIndex: 1, width: "100%" }}
        >
          <Text
            style={{
              fontSize: 44,
              fontWeight: 500,
              color: "white",
              paddingHorizontal: 20,
            }}
          >
            Welcome
          </Text>
          <View
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <View
              style={{
                width: "100%",
                padding: 10,
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <Text style={{ fontSize: 22, color: "white" }}>Email</Text>
              <TextInput style={{ backgroundColor: "white", width: "100%" }} />
            </View>
            <View
              style={{
                width: "100%",
                padding: 10,
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <Text style={{ fontSize: 22, color: "white" }}>Password</Text>
              <TextInput style={{ backgroundColor: "white", width: "100%" }} />
            </View>
          </View>
        </View>

        <View>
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
              <Text style={{ color: "#FF686B" }}>log in</Text>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
