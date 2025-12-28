import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

// 컴포넌트 이름을 HomeScreen 등으로 바꿔도 되지만, default export가 중요합니다.
export default function HomeScreen() {
    const [location, setLocation] = useState(null);

    // 서울시청 좌표
    const initialRegion = {
        latitude: 37.5665,
        longitude: 126.9780,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    };

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('알림', '위치 권한이 거부되었습니다.');
                return;
            }

            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc.coords);
        })();
    }, []);

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={initialRegion}
                region={location ? {
                    latitude: location.latitude,
                    longitude: location.longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                } : initialRegion}
            >
                {location && (
                    <Marker
                        coordinate={{
                            latitude: location.latitude,
                            longitude: location.longitude,
                        }}
                        title="내 위치"
                        description="여기 계시네요!"
                    />
                )}
            </MapView>

            <View style={styles.statusBar}>
                <Text>위치: {location ? "확인됨 ✅" : "찾는 중..."}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { width: '100%', height: '100%' },
    statusBar: {
        position: 'absolute', bottom: 40, alignSelf: 'center',
        backgroundColor: 'white', padding: 10, borderRadius: 10, elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }
});