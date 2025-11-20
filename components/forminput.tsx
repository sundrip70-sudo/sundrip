import React from "react";
import { Text, TextInput } from "react-native";
import { View } from "react-native-reanimated/lib/typescript/Animated";

interface forminputprops {
  label: string;
  description: string;
}

function FormInput(props: forminputprops) {
  return (
    <View style={{}}>
      <Text style={{}}>{props.label}</Text>
      <View style={{}}>
        <TextInput style={{ padding: 20, borderRadius: 14 }} />
      </View>
      <Text style={{ fontSize: 22, color: "#010101" }}>
        {props.description}
      </Text>
    </View>
  );
}

export default FormInput;
