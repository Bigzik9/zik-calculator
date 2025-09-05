import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";

export default function App() {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isNewInput, setIsNewInput] = useState(false);

  const handlePress = (value) => {
    if (value === "C") {
      setCurrentValue("0");
      setPreviousValue(null);
      setOperator(null);
      setIsNewInput(false);
      return;
    }

    if (value === "+/-") {
      setCurrentValue((prev) =>
        prev.startsWith("-") ? prev.slice(1) : "-" + prev
      );
      return;
    }

    if (value === "%") {
      setCurrentValue((prev) => (parseFloat(prev) / 100).toString());
      return;
    }

    if (["÷", "×", "-", "+"].includes(value)) {
      if (previousValue !== null && !isNewInput) {
        calculate();
      } else {
        setPreviousValue(currentValue);
      }
      setOperator(value);
      setIsNewInput(true);
      return;
    }

    if (value === "=") {
      if (operator !== null) {
        calculate();
        setOperator(null);
      }
      return;
    }

    if (value === ".") {
      if (!currentValue.includes(".")) {
        setCurrentValue((prev) => prev + ".");
      }
      return;
    }

    // Numbers
    setCurrentValue((prev) =>
      prev === "0" || isNewInput ? value : prev + value
    );
    setIsNewInput(false);
  };

  const calculate = () => {
    if (previousValue === null || operator === null) return;

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;

    switch (operator) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "×":
        result = prev * current;
        break;
      case "÷":
        result = current !== 0 ? prev / current : "Error";
        break;
    }

    setCurrentValue(result.toString());
    setPreviousValue(result.toString());
    setIsNewInput(true);
  };

  const buttons = [
    ["C", "+/-", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <View style={styles.container}>
      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.input} adjustsFontSizeToFit numberOfLines={1}>
          {currentValue}
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttons}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => {
              const isOperator = ["÷", "×", "-", "+", "="].includes(btn);
              const isGray = ["C", "+/-", "%"].includes(btn);
              const isActive = btn === operator;

              return (
                <TouchableOpacity
                  key={btn}
                  style={[
                    styles.button,
                    btn === "0" ? styles.zeroButton : null,
                    isOperator ? styles.operatorButton : null,
                    isGray ? styles.grayButton : null,
                    isActive ? styles.activeOperator : null,
                  ]}
                  onPress={() => handlePress(btn)}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      isGray
                        ? styles.grayText
                        : isActive
                        ? styles.activeOperatorText
                        : styles.whiteText,
                    ]}
                  >
                    {btn}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const { width, height } = Dimensions.get("window");
const buttonSize = width * 0.2; // dynamically scale buttons

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },

  display: {
    flex: 2,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
    backgroundColor: "#000",
  },
  input: {
    fontSize: 70,
    color: "#fff",
    textAlign: "right",
  },

  buttons: {
    flex: 5,
    justifyContent: "space-evenly", // distribute evenly
    backgroundColor: "#000",
    paddingBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  button: {
    width: buttonSize,
    height: buttonSize,
    borderRadius: buttonSize / 2,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333",
    margin: 5,
  },
  zeroButton: {
    width: buttonSize * 2 + 10,
    alignItems: "flex-start",
    paddingLeft: 30,
  },
  operatorButton: { backgroundColor: "#f09a36" },
  grayButton: { backgroundColor: "#a5a5a5" },
  activeOperator: { backgroundColor: "#fff" },
  buttonText: { fontSize: 28, fontWeight: "600" },
  whiteText: { color: "#fff" },
  grayText: { color: "#000" },
  activeOperatorText: { color: "#f09a36" },
});
