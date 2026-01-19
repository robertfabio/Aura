import { Fish, Home, ShoppingBag } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const COLORS = {
  primary: "#34d6ff",
  inactive: "#9E9E9E",
};

export function AuraTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const animatedValues = useRef(
    state.routes.map(() => new Animated.Value(0)),
  ).current;

  const slideAnim = useRef(new Animated.Value(state.index)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: state.index,
        useNativeDriver: false,
        tension: 40,
        friction: 8,
      }),
      Animated.spring(animatedValues[state.index], {
        toValue: 1,
        useNativeDriver: false,
        tension: 40,
        friction: 8,
      }),
    ]).start();

    animatedValues.forEach((anim, index) => {
      if (index !== state.index) {
        Animated.spring(anim, {
          toValue: 0,
          useNativeDriver: false,
          tension: 40,
          friction: 8,
        }).start();
      }
    });
  }, [state.index]);

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [4, 58, 112],
  });

  return (
    <View
      style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 8) }]}
    >
      <Animated.View
        style={[
          styles.slidingBackground,
          {
            transform: [{ translateX }],
          },
        ]}
      />
      <View style={styles.backgroundBar} />
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const animValue = animatedValues[index];

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        let IconComponent;
        if (route.name === "index") IconComponent = Home;
        else if (route.name === "list") IconComponent = Fish;
        else if (route.name === "products/bag") IconComponent = ShoppingBag;
        else IconComponent = ShoppingBag;

        const label = options.title || route.name;

        const scale = animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.1],
        });

        const iconOpacity = animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1],
        });

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.tabButton}
            activeOpacity={0.7}
          >
            <Animated.View
              style={[
                styles.iconWrapper,
                {
                  opacity: iconOpacity,
                  transform: [{ scale }],
                },
              ]}
            >
              <IconComponent
                size={24}
                color={isFocused ? COLORS.primary : COLORS.inactive}
                strokeWidth={isFocused ? 2.5 : 2}
              />
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: [{ translateX: "-50%" }],
    flexDirection: "row",
    backgroundColor: "transparent",
    paddingTop: 8,
    maxWidth: 180,
    width: "50%",
    justifyContent: "center",
  },
  backgroundBar: {
    position: "absolute",
    left: 4,
    right: 4,
    top: 18,
    height: 56,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 28,
    elevation: 2,
  },
  slidingBackground: {
    position: "absolute",
    left: 4,
    top: 18,
    width: 56,
    height: 56,
    backgroundColor: "#E0F7FF",
    borderRadius: 28,
    zIndex: 1,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 56,
    height: 56,
    marginTop: 10,
    zIndex: 2,
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    width: 56,
    height: 56,
  },
});
