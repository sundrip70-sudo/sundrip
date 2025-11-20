import { Link } from "expo-router";
import React from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const imageurl = require("../../assets/images/guss.jpeg");

export default function GetStarted() {
  return (
    <SafeAreaView>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 100,
          position: "relative",
        }}
      >
        <View
          style={{ display: "flex", justifyContent: "center", marginTop: 20 }}
        >
          <ImageBackground
            source={imageurl}
            style={{ width: "100%", height: 350 }}
          />
          <View
            style={{
              backgroundColor: "black",
              opacity: 0.5,
              width: "100%",
              zIndex: 1,
            }}
          />
        </View>

        <View
          style={{
            width: "100%",

            position: "absolute",
            top: 20,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            justifyContent: "center",
            marginTop: 20,
          }}
        >
          <View style={{ width: "100%" }}>
            <Text
              style={{
                width: "100%",
                color: "white",
                fontSize: 32,
                fontWeight: "500",
                padding: 10,
                textAlign: "center",
                textTransform: "capitalize",
                gap: 8,
              }}
            >
              Create your account
            </Text>
          </View>
          <View
            style={{
              padding: 20,
              display: "flex",
              justifyContent: "space-around",
              flexDirection: "column",
            }}
          >
            <View style={{ width: "100%", paddingVertical: 5 }}>
              <Text
                style={{
                  fontSize: 22,
                  color: "white",
                }}
              >
                Email
              </Text>
              <View
                style={{ margin: "auto", width: "100%", paddingVertical: 5 }}
              >
                <TextInput
                  style={{
                    backgroundColor: "white",
                    width: "100%",
                    borderRadius: 5,
                    color: "black",
                    fontSize: 12,
                  }}
                />
              </View>
            </View>

            <View style={{ width: "100%", paddingVertical: 5 }}>
              <Text
                style={{
                  fontSize: 22,
                  color: "white",
                }}
              >
                Name
              </Text>
              <View
                style={{ margin: "auto", width: "100%", paddingVertical: 5 }}
              >
                <TextInput
                  style={{
                    backgroundColor: "white",
                    width: "100%",
                    padding: 10,
                    borderRadius: 5,
                    color: "black",
                    fontSize: 12,
                  }}
                />
              </View>
            </View>

            <View style={{ width: "100%", paddingVertical: 5 }}>
              <Text
                style={{
                  fontSize: 22,
                  color: "white",
                }}
              >
                Password
              </Text>
              <View
                style={{ margin: "auto", width: "100%", paddingVertical: 5 }}
              >
                <TextInput
                  style={{
                    backgroundColor: "white",
                    width: "100%",

                    borderRadius: 5,
                    color: "black",
                    fontSize: 12,
                  }}
                />
              </View>
            </View>
          </View>
        </View>
        <KeyboardAvoidingView>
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
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
