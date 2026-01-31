import React from "react";
import { View, Text, Image } from "react-native";
import { styles } from "../styles/styles";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  if (weather.error) {
    return <Text style={{ color: "red" }}>{weather.error.message}</Text>;
  }

  return (
    <View style={styles.weatherCard}>
      <Text style={styles.city}>
        {weather.location.name}, {weather.location.country}
      </Text>

      <Text style={styles.date}>
        {new Date(weather.location.localtime).toDateString()}
      </Text>

      <Image
        style={styles.icon}
        source={{ uri: "https:" + weather.current.condition.icon }}
      />

      <Text style={styles.temp}>
        {Math.round(weather.current.temp_c)}°
      </Text>

      <Text style={styles.desc}>
        {weather.current.condition.text}
      </Text>

      {/* Info Cards */}
      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>
            {weather.current.wind_kph} km/h
          </Text>
          <Text style={styles.infoLabel}>Wind</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>
            {weather.current.humidity}%
          </Text>
          <Text style={styles.infoLabel}>Humidity</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>
            {weather.current.feelslike_c}°
          </Text>
          <Text style={styles.infoLabel}>Feels Like</Text>
        </View>
      </View>
    </View>
  );
}
