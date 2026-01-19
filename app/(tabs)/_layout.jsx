import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuraTabBar } from "../../components/AuraTabBar";

export default function TabLayout() {
  return (
    <>
      <StatusBar style="dark" backgroundColor="#000" />
      <Tabs
        tabBar={(props) => <AuraTabBar {...props} />}
        screenOptions={{
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            position: "absolute",
            elevation: 0,
            borderTopWidth: 0,
            backgroundColor: "transparent",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />

        <Tabs.Screen
          name="list"
          options={{
            title: "Wallet",
          }}
        />

        <Tabs.Screen
          name="products/bag"
          options={{
            title: "Shop",
          }}
        />
      </Tabs>
    </>
  );
}
