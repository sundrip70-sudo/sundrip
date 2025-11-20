import HostelCard from "@/components/hostelcard";
import { fakedata } from "../../data";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Dimensions,
  FlatList,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import VerticalHostelCard from "@/components/veticalhostelcard";

export default function index() {
  return (
    <SafeAreaView>
      <StatusBar style={"dark"} />
      <View style={{ height: "100%" }}>
        <View
          style={{
            width: "100%",
            display: "flex",
            gap: 8,
            margin: 20,
            padding: 10,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              color: "black",
              padding: 10,
              marginTop: 20,
            }}
          >
            Welcome back
          </Text>

          <View
            style={{
              width: "100%",
              position: "relative",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <TextInput
              placeholder=" search for hostels "
              style={{
                width: Dimensions.get("window").width * 0.9,
                borderRadius: 7,
                paddingHorizontal: 20,
                fontSize: 20,
                paddingLeft: 50,
                backgroundColor: "#FFA69E",
                height: 50,
                color: "white",
                fontWeight: 500,
              }}
            />
            <Ionicons
              name="search-outline"
              style={{ position: "absolute", padding: 10 }}
              size={30}
            />
          </View>
        </View>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={fakedata}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <HostelCard {...item} />}
        />
        <FlatList
          showsVerticalScrollIndicator={false}
          data={fakedata}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <VerticalHostelCard {...item} />}
        />
      </View>
    </SafeAreaView>
  );
}
