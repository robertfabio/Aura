import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function UserScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://via.placeholder.com/100' }}
                    style={styles.avatar}
                />
                <Text style={styles.name}>John Fisherman</Text>
                <Text style={styles.email}>john@fishapp.com</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statNumber}>24</Text>
                    <Text style={styles.statLabel}>Catches</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>Species</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statNumber}>8.5kg</Text>
                    <Text style={styles.statLabel}>Biggest</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recent Activity</Text>
                <View style={styles.activityItem}>
                    <Text style={styles.activityText}>🐟 Caught a Bass - 2.3kg</Text>
                    <Text style={styles.activityDate}>2 days ago</Text>
                </View>
                <View style={styles.activityItem}>
                    <Text style={styles.activityText}>🎣 New fishing spot added</Text>
                    <Text style={styles.activityDate}>5 days ago</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#4A90E2',
        paddingVertical: 40,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#fff',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 15,
    },
    email: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.8,
        marginTop: 5,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginTop: -20,
        marginHorizontal: 20,
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        marginTop: 5,
    },
    section: {
        backgroundColor: '#fff',
        marginTop: 20,
        padding: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    activityItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    activityText: {
        fontSize: 14,
        color: '#333',
    },
    activityDate: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
});