import React, {useState, useEffect, useContext, useReducer, createContext} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { DogData, UserData } from "../Data"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../firebase";

export default function CustomerDog({ Dog }) {
  const [ acceptDog, setAcceptDog ] = useState(false);

  // Adds a dog to the storage
  const addDog = async () => {
    try {
      await AsyncStorage.setItem(Dog.id.toString(), JSON.stringify(Dog));

      // Sets the current dog if not selected
      if (!await AsyncStorage.getItem("CurrentDog"))
      {
        AsyncStorage.setItem("CurrentDog", JSON.stringify(Dog));
      }

      setAcceptDog(true);
    } catch (e) {
      console.error("Adding dog error", e);
    }
  }

  return (
    <SafeAreaView>
      <View style={customerDog.dogContainer}>
        <View>
          <Text style={customerDog.dogInfo}>Name : { Dog?.name }</Text>
          <Text style={customerDog.dogInfo}>Age : { Dog?.age }</Text>
          <Text style={customerDog.dogInfo}>Gender : { Dog?.gender }</Text>
          <Text style={customerDog.dogInfo}>Breed : { Dog?.breed }</Text>
          <Text style={customerDog.dogInfo}>Days Staying : { Dog?.lengthOfStay }</Text>
          
          </View>

        <View>
          
          <TouchableOpacity style={customerDog.dogButton} onPress={addDog}>
            <Text style={{ fontWeight: "bold" }}>ADD DOG</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const customerDog = StyleSheet.create({
  dogContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  dogInfo: {
    padding: 10,
    marginLeft: 10,
    fontSize: 15,
  },
  dogButton: {
    fontSize: 30,
    padding: 25,
    marginRight: 20,
    alignSelf: "center",
    backgroundColor: "#90EE90"
  }
});