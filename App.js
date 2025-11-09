import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

export default function Hello() {
  const [display, setDisplay] = useState("");

  const appendValue = (value) => {
    const lastChar = display.slice(-1);
    if (
      ["+", "-", "*", "/", "%"].includes(lastChar) &&
      ["+", "-", "*", "/", "%"].includes(value)
    ) {
      return;
    }
    setDisplay((prev) => prev + value);
  };

  const clearDisplay = () => setDisplay("");

  const deleteLast = () => {
    if (!display) return;
    setDisplay(display.slice(0, -1));
  };

  const calculate = () => {
    try {
      let expression = display.replace(/%/g, "/100");
      const result = eval(expression);
      setDisplay(result?.toString() || "");
    } catch {
      setDisplay("Error");
    }
  };

  const buttons = [
    ["C", "%", "/", "×"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", ".", "⌫"],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.calculator}>
        <View style={styles.displayContainer}>
          <Text style={styles.displayText}>{display || "0"}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          {buttons.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((btn) => (
                <TouchableOpacity
                  key={btn}
                  style={[
                    styles.button,
                    btn === "=" && styles.equalButton,
                    btn === "C" && styles.clearButton,
                    btn === "×" && styles.multiplyButton,
                    btn === "%" && styles.percentButton,
                    btn === "⌫" && styles.deleteButton,
                  ]}
                  onPress={() => {
                    if (btn === "C") clearDisplay();
                    else if (btn === "=") calculate();
                    else if (btn === "×") appendValue("*");
                    else if (btn === "⌫") deleteLast();
                    else appendValue(btn);
                  }}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      (btn === "=" ||
                        btn === "C" ||
                        btn === "×" ||
                        btn === "%" ||
                        btn === "⌫") && { color: "#fff" },
                    ]}
                  >
                    {btn}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
  },
  calculator: {
    backgroundColor: "#1c1c1e",
    width: 320,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    elevation: 10,
  },
  displayContainer: {
    backgroundColor: "#2c2c2e",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    alignItems: "flex-end",
  },
  displayText: {
    fontSize: 36,
    color: "#fff",
    fontWeight: "600",
  },
  buttonsContainer: {
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 18,
    borderRadius: 10,
    backgroundColor: "#3a3a3c",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#f2f2f2",
  },
  equalButton: {
    backgroundColor: "#00C853",
  },
  clearButton: {
    backgroundColor: "#D32F2F",
  },
  multiplyButton: {
    backgroundColor: "#9C27B0",
  },
  deleteButton: {
    backgroundColor: "#FF9800",
  },
  percentButton: {
    backgroundColor: "#2196F3",
  },
});
