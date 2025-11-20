import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function login() {
  return (
    <SafeAreaView>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
        }}
      >
        <View
          style={{
            flex: 1,
          }}
        >
          <Text>Welcome to Sundrip</Text>
        </View>
        <View>
          <Text>your all in one companion.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
