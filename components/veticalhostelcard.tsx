import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";

interface hostelcardprops {
  id: number;
  imageurl: any;
  label: string;
}
const VerticalHostelCard = (props: hostelcardprops) => {
  return (
    <View
      style={{
        width: "100%",
        height: 250,
        padding: 20,
      }}
    >
      <View style={{}}>
        <Image
          source={props.imageurl}
          resizeMode="contain"
          alt={props.label}
          style={{ width: "100%", height: 150 }}
        />
      </View>
      <View style={{ padding: 0, margin: 0 }}>
        <Text>{props.label}</Text>
      </View>
    </View>
  );
};

export default VerticalHostelCard;
