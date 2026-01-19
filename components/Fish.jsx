import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet } from "react-native";
import {
  Directions,
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import AuraButton from "./AuraButton";

export default function Fish({ text, initialCompleted, deleteFish }) {
  const [completed, setCompleted] = useState(initialCompleted);

  const swipe = useRef(new Animated.Value(0)).current;
  const completedAnim = useRef(
    new Animated.Value(initialCompleted ? 1 : 0),
  ).current;

  useEffect(() => {
    completedAnim.setValue(initialCompleted ? 1 : 0);
    setCompleted(initialCompleted);
  }, [initialCompleted, completedAnim]);

  const animateOutAndDelete = () => {
    Animated.timing(swipe, {
      toValue: 500,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      deleteFish();
    });
  };

  const toggleCompleted = () => {
    const toValue = completed ? 0 : 1;
    setCompleted(!completed);
    Animated.spring(completedAnim, {
      toValue,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  };

  const flingGesture = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onStart(() => {
      animateOutAndDelete();
    })
    .runOnJS(true);

  return (
    <GestureDetector gesture={flingGesture}>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ translateX: swipe }],
            opacity: swipe.interpolate({
              inputRange: [0, 200, 500],
              outputRange: [1, 0.9, 0],
              extrapolate: "clamp",
            }),
          },
        ]}
      >
        <Animated.View
          style={{
            transform: [
              {
                scale: completedAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.98, 1.08],
                }),
              },
            ],
          }}
        >
          <MaterialIcons
            name={completed ? "check-circle" : "panorama-fish-eye"}
            size={24}
            color={completed ? "#c5dbf7" : "gray"}
            onPress={toggleCompleted}
          />
        </Animated.View>

        <Animated.Text
          style={{
            flex: 1,
            opacity: swipe.interpolate({
              inputRange: [0, 250],
              outputRange: [1, 0.6],
              extrapolate: "clamp",
            }),
            marginHorizontal: 12,
            textDecorationLine: completed ? "line-through" : "none",
            color: completed ? "#9aa7c7" : "#111",
          }}
        >
          {text}
        </Animated.Text>

        <AuraButton
          style={styles.garbageButton}
          onPress={animateOutAndDelete}
          title={"x"}
        />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    borderRadius: 4,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    padding: 10,
    gap: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  garbageButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  garbageIcon: {
    color: "#fff",
  },
});
