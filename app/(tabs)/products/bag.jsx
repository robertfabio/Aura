import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import AuraButton from '../../../components/AuraButton';

const Home = () => {
    const [count, setCount] = useState(0);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Simple Example</Text>
            <Text style={styles.counter}>Button pressed: {count}</Text>
            <View style={styles.button}>
                <Button title="Press me" onPress={() => setCount(c => c + 1)} />
            </View>
            <Link href="/list" style={styles.button} asChild>
                <AuraButton title="Go to List" />
            </Link>
        </SafeAreaView>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 24,
        marginBottom: 12
    },
    counter: {
        fontSize: 18,
        marginBottom: 16
    },
    button: {
        width: 150,
        alignContent: 'space-between',
        flexDirection: 'row',
        marginBottom: 20,
        justifyContent: 'center'
    }
});