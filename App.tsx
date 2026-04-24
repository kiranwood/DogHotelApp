import React, {useState, useEffect, useContext, useReducer, createContext} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { StackScreenProps} from "@react-navigation/stack";
import { auth } from "./firebase";

import HomeScreen from "./components/HomeScreen";
import DogsScreen from "./components/DogsScreen";
import CustomerScreen from "./components/CustomerScreen";
import LoginScreen from "./components/LoginScreen";


const Tab = createBottomTabNavigator();


export default function App() {

  const [user, setUser] = useState(null);
  
  // Checks for user is logged in
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      } else {
        setUser(null)
      }
    })

    return () => unsubscribe();
  }, [])

  // Signs out user
  const handleSignout = async () => {
    try {
      await auth.signOut();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <SafeAreaView style={appStyles.container}>
    {
      user ? 
      (
        <>
        <TouchableOpacity style={appStyles.signoutBtn } onPress={handleSignout}>
          <Text style={{textAlign: "center", fontSize: 20}}>Log Out</Text>
        </TouchableOpacity>

        <NavigationContainer>
       <Tab.Navigator screenOptions={
         ({route}) => ({
           headerShown: route.name !== "Home",
            tabBarIcon: () => (
              <Text style={{fontSize:20}}>
                {route.name === "Home" ? "🐶" : route.name==="Your Dogs" ? "🐕" : "🦴"}
              </Text>
            )
          })
        }>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Your Dogs" component={DogsScreen} />
          <Tab.Screen name="Customers" component={CustomerScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      </>
        ) : (
      <SafeAreaView>
        <LoginScreen/>
      </SafeAreaView>
     )
    }
    </SafeAreaView>
  );
}


const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4ff",
  },
  signoutBtn: {
    backgroundColor: "#ff9999",
    textAlign: "center",
    margin: 20,
    marginBottom: 0,
    padding: 10,
    fontSize: 24,
  }
});