import React, { Component } from "react";
import { Text, StyleSheet, Button, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomePage = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.body}>Home "Jittiphat"</Text>
      <Button title="Profile" onPress={() => navigation.navigate("Profile")} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: StatusBar.currentHeight,
  },
  body: {
    fontSize: 30,
  },
});

export default HomePage;