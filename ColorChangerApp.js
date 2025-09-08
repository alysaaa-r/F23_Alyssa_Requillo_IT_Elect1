import React, { useState } from "react";
import { View, Button, StyleSheet, Text } from "react-native";

const ColorChangerApp = () => {
  const [bgColor, setBgColor] = useState("white");

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.title}>Color Changer App</Text>
      <View style={styles.buttons}>
        <Button title="White" onPress={() => setBgColor("white")} />
        <Button title="Light Blue" onPress={() => setBgColor("lightblue")} />
        <Button title="Light Green" onPress={() => setBgColor("lightgreen")} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
});

export default ColorChangerApp;