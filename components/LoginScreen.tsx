import React, {useState, useEffect, useContext, useReducer, createContext} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { auth } from "../firebase";


export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Handles authorizing user
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      if (isRegistering) { // Registering user
        console.log(email);
        await auth.createUserWithEmailAndPassword(email, password);
      } else { // Loging in
        await auth.signInWithEmailAndPassword(email, password);
      }
    } catch(err) {
      setError(err.message);
    }
  }

  return (
      <SafeAreaView>
        <Text style={ loginStyles.titleText}>My Dog Hotel</Text>

       <View>
          <TextInput style={loginStyles.loginInput} onChangeText={setEmail} placeholder="email..." /> 
          <TextInput secureTextEntry={true} style={loginStyles.loginInput} onChangeText={setPassword} placeholder="password..." /> 
        </View>

        <TouchableOpacity style={loginStyles.button} onPress={ handleEmailAuth }>
          <Text>{isRegistering ? "Create Account" : "Sign in"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={loginStyles.button}  onPress={() => {setIsRegistering(!isRegistering); setError("")}}>
          <Text>{isRegistering ? "Already have an account? Sign in" : "Don't have an account? Register"}</Text>
        </TouchableOpacity>

        <Text>{error}</Text>
      </SafeAreaView>
  )
}


const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    fontSize: 30,
    backgroundColor: "#f0f4ff",
  },
  titleText: {
    marginTop: 50,
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    padding: 20,
    fontSize: 30,
    backgroundColor: "#ff9999",
    textAlign: "center",
    margin: 20,
  }, 
  loginInput: {
    padding: 20,
    margin: 20,
    fontSize: 30,
    backgroundColor: "#d1d1e0",
  }
});