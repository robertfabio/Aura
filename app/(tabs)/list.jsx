import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import AuraButton from "../../components/AuraButton";
import Fish from "../../components/Fish";
import ScreenWrapper from "../../components/ScreenWrapper";

import { createMMKV } from "react-native-mmkv";

export default function ListPage() {
  const router = useRouter();
  const storage = createMMKV();

  const [fishs, setFishs] = useState([]);
  const [text, setText] = useState("");
  
  const STORAGE_KEY = "fishs_storage_key";

  useEffect(() => {
    try {
      const storedFishs = storage.getString(STORAGE_KEY);
      if (storedFishs !== null) {
        setFishs(JSON.parse(storedFishs));
      }
    } catch (e) {
      console.error("Failed to load fishs from MMKV", e);
    }
  }, []);

  useEffect(() => {
    try {
      storage.set(STORAGE_KEY, JSON.stringify(fishs));
    } catch (e) {
      console.error("Failed to save fishs to MMKV", e);
    }
  }, [fishs]);

  const addBook = () => {
    if (text.trim() === "") return;
    const newFish = {
      id: String(Date.now()),
      completed: false,
      title: text,
    };
    setFishs((prevFishs) => [newFish, ...prevFishs]);
    setText("");
  };

  return (
    <ScreenWrapper style={style.background}>
      <View>
        <Text style={style.heading}>This is the List Page</Text>
        <View style={style.rowContainer}>
          <TextInput
            value={text}
            placeholder="Type here to add a fish"
            onChangeText={setText}
            style={style.input}
            keyboardType="default"
          />
          <AuraButton
            title="Add"
            style={style.smallButton}
            textStyle={style.smallButtonText}
            onPress={() => {
              addBook();
            }}
          />
        </View>
        <FlashList
          data={fishs}
          keyExtractor={(item) => item.id}
          estimatedItemSize={60}
          contentContainerStyle={{
            paddingHorizontal: 10,
            marginTop: 20,
            gap: 12,
          }}
          scrollEnabled={true}
          renderItem={({ item }) => (
            <Fish
              text={item.title}
              initialCompleted={item.completed}
              deleteFish={() =>
                setFishs((prev) => prev.filter((f) => f.id !== item.id))
              }
            />
          )}
        />
        <View>
          <AuraButton title="Voltar" onPress={() => router.back()} />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const style = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#f5e8df",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
  },
  container: {
    alignItems: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "600",
    color: "#2b2b2b",
    textAlign: "center",
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "90%",
    marginTop: 20,
    gap: 10,
  },
  input: {
    height: 50,
    flex: 1,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 20,
    fontSize: 16,
  },
  item: {
    width: "80%",
    padding: 12,
    fontSize: 18,
    color: "#333",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    textAlign: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  smallButton: {
    width: 80,
    height: 50,
    borderRadius: 8,
    top: 25,
  },
  smallButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
