// App.js
import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  Platform,
  Pressable,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { FadeInRight, Layout, LightSpeedInRight } from "react-native-reanimated";

const { width } = Dimensions.get("window");
const CARD_SIZE = Math.min(160, Math.floor((width - 48) / 3));

const sampleGames = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  title: `GAME ${i + 1}`,
  subtitle: i % 2 === 0 ? "Handheld Classic" : "Portable",
  cover: `https://picsum.photos/seed/iisu${i}/400/300`,
}));

function Tile({ item, onPress }) {
  return (
    <Animated.View layout={Layout.springify()} entering={FadeInRight.duration(400)}>
      <Pressable onPress={() => onPress(item)} style={({ pressed }) => ({
          width: CARD_SIZE,
          margin: 8,
          borderRadius: 14,
          overflow: "hidden",
          transform: [{ scale: pressed ? 0.985 : 1 }],
          elevation: pressed ? 1 : 6,
        })}>
        <Image source={{ uri: item.cover }} style={{ width: "100%", height: CARD_SIZE * 0.65 }} resizeMode="cover" />
        <View style={{ padding: 8, backgroundColor: "#0f1724" }}>
          <Text numberOfLines={1} style={{ color: "#e6eef8", fontWeight: "700" }}>{item.title}</Text>
          <Text numberOfLines={1} style={{ color: "#9fb4d6", marginTop: 4, fontSize: 12 }}>{item.subtitle}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function Header({ onOpenMenu }) {
  return (
    <View style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 8 : 16,
      paddingBottom: 12,
    }}>
      <View>
        <Text style={{ color: "#e6eef8", fontSize: 18, fontWeight: "800" }}>iiSU-like</Text>
        <Text style={{ color: "#9fb4d6", fontSize: 12 }}>Handheld launcher · Demo</Text>
      </View>
      <TouchableOpacity onPress={onOpenMenu} style={{
        backgroundColor: "#0f1724",
        padding: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#1e2a3b"
      }}>
        <Text style={{ color: "#cfe7ff", fontWeight: "700" }}>Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [selected, setSelected] = React.useState(null);

  function openTile(item) {
    setSelected(item);
    // petit effet : on garde la logique locale pour la démo
  }

  function closeDetails() {
    setSelected(null);
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#071126" }}>
        <StatusBar barStyle="light-content" />
        <Header onOpenMenu={() => alert("Menu — options fictives")} />

        <View style={{ paddingHorizontal: 12, marginTop: 8 }}>
          <Text style={{ color: "#9fb4d6", marginBottom: 8 }}>Bibliothèque</Text>
          <FlatList
            data={sampleGames}
            keyExtractor={(i) => i.id}
            numColumns={3}
            renderItem={({ item }) => <Tile item={item} onPress={openTile} />}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {selected && (
          <Animated.View
            entering={LightSpeedInRight.duration(350)}
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              top: 100,
              borderRadius: 16,
              backgroundColor: "#071528",
              padding: 16,
              elevation: 20,
              shadowColor: "#000",
              shadowOpacity: 0.45,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 10 },
            }}>
            <Image source={{ uri: selected.cover }} style={{ width: "100%", height: 160, borderRadius: 12 }} />
            <Text style={{ color: "#e6eef8", fontSize: 20, fontWeight: "800", marginTop: 12 }}>{selected.title}</Text>
            <Text style={{ color: "#9fb4d6", marginTop: 6 }}>{selected.subtitle}</Text>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: 12 }}>
              <TouchableOpacity onPress={closeDetails} style={{ padding: 10, borderRadius: 10 }}>
                <Text style={{ color: "#cfe7ff", fontWeight: "700" }}>Retour</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}

        <View style={{
          position: "absolute",
          bottom: 18,
          left: 18,
          right: 18,
          height: 68,
          borderRadius: 16,
          backgroundColor: "#071A2C",
          borderWidth: 1,
          borderColor: "#153046",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <Text style={{ color: "#86b3d8", fontWeight: "700" }}>Barre système — iiSU style</Text>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
