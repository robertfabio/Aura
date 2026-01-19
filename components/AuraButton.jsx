import React, { useRef } from 'react';
import { Text, Pressable, Animated, StyleSheet, View } from 'react-native';

const AuraButton = ({ title, onPress, style, textStyle }) => {
  
  const animatedValue = useRef(new Animated.Value(1)).current;
  const handlePressIn = () => {
    Animated.spring(animatedValue, {
      toValue: 0,
      useNativeDriver: true,
      speed: 50, 
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animatedValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const translateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -6], 
  }); 

  // merge user style and propagate borderRadius if present
  const flat = StyleSheet.flatten(style) || {};
  const borderRadius = flat.borderRadius;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, style]}
    >
      <View style={[styles.shadowLayer, borderRadius ? { borderRadius } : null]} />
      <Animated.View
        style={[
          styles.faceLayer,
          borderRadius ? { borderRadius } : null,
          { transform: [{ translateY }] },
        ]}
      >
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 60,
    marginBottom: 50,
    alignSelf: 'center',
    justifyContent: 'flex-end' 
  },
  shadowLayer: {
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: '#bdd6f7',
    borderRadius: 16,
    top: 6, 
  },
  faceLayer: {
    width: '100%',
    height: '100%',
    backgroundColor: '#c5dbf7',
    borderRadius: 16, 
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(255,255,255,0.2)', 
  },
  text: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 1,
  },
});

export default AuraButton;