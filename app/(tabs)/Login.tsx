import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const Loginpage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View>
      <Text style={styles.text}>test</Text>
      <TextInput value={username} onChangeText={setUsername} />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    color: "white",
  },
});
export default Loginpage;
