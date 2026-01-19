import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function ProductsLayout() {
    return(
        <>
        <StatusBar style="dark" backgroundColor="#000" />
        <Stack
        screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name='index' />
            <Stack.Screen name='products/[id]' />
        </Stack>
        </>
    )
}