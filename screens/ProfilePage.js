import React, { Component } from "react";
import { Text, StyleSheet, Button, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfilePage = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.body}>Profile "Jittiphat"</Text>
      <Button title="Home" onPress={() => navigation.goBack()} />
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

export default ProfilePage;