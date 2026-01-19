import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function NotFoundNative() {
    const navigation = useNavigation();
    return (
        <View style={styles.root}>
            <View style={styles.panel}>
                <View style={styles.mascotWrap}>
                    <View style={styles.mainBall} />
                    <View style={[styles.eye, styles.left]} />
                    <View style={[styles.eye, styles.right]} />
                    <View style={styles.smile} />
                </View>

                <View style={styles.info}>
                    <Text style={styles.heading}>Tela não encontrada</Text>
                    <Text style={styles.sub}>Parece que essa rota não existe mais ou foi alterada.</Text>

                    <View style={styles.row}>
                        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('(tabs)')}>
                            <Text style={styles.primaryTxt}>Ir para início</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.fine}>Erro 404 — confira o caminho ou volte à tela inicial.</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#f6f9fb', justifyContent: 'center', padding: 20 },
    panel: { marginHorizontal: 12, backgroundColor: '#fff', borderRadius: 14, padding: 18, flexDirection: 'row', alignItems: 'center', shadowColor: '#123456', shadowOpacity: 0.06, shadowRadius: 18, elevation: 3 },
    mascotWrap: { width: 140, height: 140, alignItems: 'center', justifyContent: 'center' },
    mainBall: { width: 110, height: 110, borderRadius: 999, backgroundColor: '#39c67a' },
    eye: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#031217', position: 'absolute', top: 54 },
    left: { left: 60 },
    right: { right: 34 },
    smile: { position: 'absolute', bottom: 40, width: 48, height: 10, borderRadius: 12, backgroundColor: '#ffffff', transform: [{ rotate: '10deg' }] },

    info: { flex: 1, paddingLeft: 16 },
    heading: { fontSize: 22, color: '#0f3544', fontWeight: '700' },
    sub: { marginTop: 6, color: '#3b5f6a' },

    row: { flexDirection: 'row', marginTop: 12 },
    primaryBtn: { backgroundColor: '#2fb86a', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, marginRight: 8 },
    primaryTxt: { color: '#fff', fontWeight: '700' },

    outlineBtn: { borderWidth: 1, borderColor: '#d6e7df', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
    outlineTxt: { color: '#375a6b' },

    fine: { marginTop: 10, fontSize: 12, color: '#97b1b9' }
});