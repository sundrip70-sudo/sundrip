import {
  StatusBar,
  Button,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEvent } from "expo";
import { Link } from "expo-router";

const videoSource = require("../assets/video/legon.mp4");

export default function Index() {
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.staysActiveInBackground = true;
    player.muted = true;
    player.showNowPlayingNotification;
    player.play();
  });

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <StatusBar barStyle={"light-content"} />
      <VideoView
        nativeControls={false}
        player={player}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          flex: 1,
        }}
        allowsPictureInPicture
        startsPictureInPictureAutomatically
        contentFit="cover"
      />
      <View
        style={{
          height: "100%",
          width: "100%",
          position: "absolute",
          backgroundColor: "black",
          opacity: 0.3,
        }}
      />

      <View style={{ flex: 1, marginTop: 80, paddingLeft: 20 }}>
        <Text
          style={{
            fontSize: 36,
            color: "white",
            textTransform: "uppercase",
            fontWeight: 500,
            padding: 10,
          }}
        >
          A modern era of experiencing campus through the
          <Text style={{ color: "#FFA69E" }}> screens of your phones.</Text>
        </Text>
      </View>
      <View
        style={{
          marginBottom: 40,
          display: "flex",
          flexDirection: "row",
          width: "100%",
          gap: 20,
          margin: "auto",
          padding: 20,
        }}
      >
        <Link
          href="/(tabs)"
          style={{
            fontSize: 22,
            color: "white",
            padding: 12,
            flex: 1,
            fontWeight: 500,
            borderRadius: 30,
            textTransform: "uppercase",
            backgroundColor: "#FF686B",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          Get Started
        </Link>
      </View>
    </View>
  );
}
