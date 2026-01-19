import { StyleSheet,
  ScrollView, Text, View, Image } from "react-native";
import book from "../../assets/home_book.jpg";
import AuraButton from "../../components/AuraButton";
import ScreenWrapper from "../../components/ScreenWrapper";
import { useState, useEffect } from 'react';
import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import { Link } from "expo-router";

export default function RootLayout(){

  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    async function getCurrentLocation() {
      
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    }

    getCurrentLocation();
  }, []);

  let text = 'Waiting...';
  if (errorMsg) {
    text = errorMsg;
  } else if (location) {
    text = JSON.stringify(location);
  }

  const openGoogleMaps = () => {
    if (location) {
      const { latitude, longitude } = location.coords;
      const url = `https://maps.google.com/maps?q=${latitude},${longitude}`;
      Linking.openURL(url);
    }
  };

  return (
    <ScreenWrapper style={style.background}>
    <ScrollView contentContainerStyle={style.container}>
      <Text style={style.title}>Welcome!</Text>
      <Text style={style.text}>Let's get started</Text>
      <Image
        source={book}
        style={style.image}
      />
      
    </ScrollView>
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <AuraButton
      title="Go location"
      onPress={openGoogleMaps}
      />
      <Link href="/+not-found" style={style.button} asChild>
      <AuraButton
      title="Get Started"
      />
      </Link>
      </View>
    </ScreenWrapper>
  )
}

const style = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 80,
    paddingBottom: 40
  },
  image: {
    width: '90%',
    height: 220,
    resizeMode: 'cover',
    borderRadius: 12,
    marginBottom: 50,
    marginTop: 20
  },
  title: {
    marginTop: 100,
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 4,
    textAlign: 'center',
    color: '#2b2b2b',
    letterSpacing: 1,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  text: {
    fontSize: 18,
    color: '#5b5b5b',
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 24,
    fontWeight: '500'
  },
  background: {
    flex: 1,
    backgroundColor: '#f5e8df',
  },
  button: {
    width: 300,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    display: 'flex',
    marginBottom: 50,
  }
})
