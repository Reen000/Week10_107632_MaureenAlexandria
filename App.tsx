import * as Location from "expo-location";
import React, { useState } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, Region, UrlTile } from "react-native-maps";

type Coordinates = {
  latitude: number;
  longitude: number;
};

const { height } = Dimensions.get("window");

export default function App() {
  const [location, setLocation] = useState<Coordinates | null>(null);

  const getLocation = async (): Promise<void> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied! Please allow location access.");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  const region: Region | undefined = location
    ? {
      latitude: location.latitude,
      longitude: location.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }
    : undefined;

  const handleMapPress = (e: any) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setLocation({ latitude, longitude });
  };

  const handleMarkerDragEnd = (e: any) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setLocation({ latitude, longitude });
  };

  return (
    <View style={styles.container}>
      {!location ? (
        <View style={styles.startScreen}>
          <Text style={styles.startTitle}>Temukan Lokasi Anda</Text>
          <Text style={styles.startSubtitle}>
            Tekan tombol di bawah untuk mendapatkan posisi GPS Anda
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={getLocation}>
            <Text style={styles.primaryButtonText}>📡  Dapatkan Lokasi GPS</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <MapView
            style={styles.map}
            initialRegion={region}
            onPress={handleMapPress}
          >
            <UrlTile
              {...({
                urlTemplate: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
                additionalHeaders: {
                  "User-Agent":
                    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.",
                },
                maximumZ: 19,
              } as any)}
            />
            <Marker
              coordinate={location}
              title="Lokasi Saya"
              description="Geser marker atau tap peta untuk memindahkan"
              draggable
              onDragEnd={handleMarkerDragEnd}
            />
          </MapView>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>📌 Koordinat Marker</Text>

            <View style={styles.coordCard}>
              <View style={styles.coordRow}>
                <Text style={styles.coordLabel}>Latitude</Text>
                <Text style={styles.coordValue}>
                  {location.latitude.toFixed(6)}°
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.coordRow}>
                <Text style={styles.coordLabel}>Longitude</Text>
                <Text style={styles.coordValue}>
                  {location.longitude.toFixed(6)}°
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.refreshButton} onPress={getLocation}>
              <Text style={styles.refreshButtonText}>Refresh GPS</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000ff",
  },
  startScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    backgroundColor: "#000000ff",
  },
  startIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  startTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a202c",
    marginBottom: 8,
    textAlign: "center",
  },
  startSubtitle: {
    fontSize: 14,
    color: "#718096",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: "#000000ff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  map: {
    height: height * 0.58,
    width: "100%",
  },
  info: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
    backgroundColor: "#f0f4f8",
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4a5568",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  coordCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 12,
  },
  coordRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  coordLabel: {
    fontSize: 14,
    color: "#718096",
    fontWeight: "600",
  },
  coordValue: {
    fontSize: 15,
    color: "#1a202c",
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
  },
  hint: {
    fontSize: 12,
    color: "#a0aec0",
    textAlign: "center",
    marginBottom: 14,
    lineHeight: 18,
  },
  refreshButton: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#3b82f6",
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: "center",
  },
  refreshButtonText: {
    color: "#3b82f6",
    fontSize: 14,
    fontWeight: "700",
  },
});