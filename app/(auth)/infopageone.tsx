import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Button, ImageBackground, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const imageurl = require("../../assets/images/victorytowers1.jpeg");

export default function Info() {
  return (
    <SafeAreaView>
      <StatusBar style={"dark"} />
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 30,

          marginTop: 20,
          justifyContent: "space-between",
        }}
      >
        <View style={{ marginTop: 20 }}>
          <Link
            href={"/infopagetwo"}
            style={{
              fontSize: 22,
              marginLeft: "auto",
              color: "#FF686B",
              padding: 20,
            }}
          >
            Skip
          </Link>
        </View>
        <View
          style={{
            display: "flex",
            justifyContent: "center",
            maxWidth: "100%",
            marginTop: 60,
            padding: 20,
          }}
        >
          <ImageBackground
            source={imageurl}
            style={{
              width: "100%",
              height: 300,
            }}
            alt="bk image"
          />
        </View>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <View style={{ marginTop: 20 }}>
            <Text
              style={{ fontSize: 32, paddingHorizontal: 20, fontWeight: 500 }}
            >
              Find your bed with{" "}
              <Text style={{ color: "#FF686B" }}>Sundrip</Text>
            </Text>
          </View>
          <View style={{ paddingBottom: 40 }}>
            <Text
              style={{
                fontSize: 18,
                paddingHorizontal: 20,
                textAlign: "left",
              }}
            >
              Discover a perfect hostel that suites your need and meets your
              wants with our SunDrip app.
            </Text>
          </View>
        </View>
      </View>
      <View style={{ width: "100%" }}>
        <Link
          href="/infopagetwo"
          style={{
            fontSize: 22,
            backgroundColor: "#FF686B",
            color: "#FFFFFF",
            padding: 10,
            margin: 20,
            borderRadius: 33,
            textTransform: "uppercase",
            letterSpacing: 3,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          next
        </Link>
      </View>
    </SafeAreaView>
  );
}
