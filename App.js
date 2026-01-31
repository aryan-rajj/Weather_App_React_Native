import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import WeatherCard from "./components/WeatherCard";
import { getWeather } from "./utils/weatherApi";
import { styles } from "./styles/styles";

export default function App() {
  const [city, setCity] = useState("Dhanbad");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    const data = await getWeather(city);
    setWeather(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
  <LinearGradient
    colors={["#0f2027", "#203a43", "#2c5364"]}
    style={{ flex: 1 }}
  >
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <TextInput
          style={styles.searchBox}
          placeholder="Search city"
          placeholderTextColor="#ccc"
          value={city}
          onChangeText={setCity}
        />

        <TouchableOpacity style={styles.searchBtn} onPress={fetchWeather}>
          <Text style={styles.searchText}>SEARCH</Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <WeatherCard weather={weather} />
        )}
      </View>
    </SafeAreaView>
  </LinearGradient>
  );
}
