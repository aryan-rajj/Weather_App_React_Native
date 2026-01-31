import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },

  searchBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    padding: 12,
    color: "#fff",
    fontSize: 16,
  },

  searchBtn: {
    backgroundColor: "#1e90ff",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  searchText: {
    color: "#fff",
    fontWeight: "bold",
  },

  weatherCard: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    marginTop: 30,
  },

  city: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
  },

  date: {
    color: "#ccc",
    marginBottom: 10,
  },

  icon: {
    width: 120,
    height: 120,
  },

  temp: {
    fontSize: 64,
    color: "#fff",
    fontWeight: "bold",
  },

  desc: {
    color: "#ddd",
    fontSize: 18,
    marginBottom: 10,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },

  infoCard: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    width: "30%",
  },

  infoValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  infoLabel: {
    color: "#ddd",
    fontSize: 12,
    marginTop: 5,
  },
});
