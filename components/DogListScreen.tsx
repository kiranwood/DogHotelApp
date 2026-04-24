import React, {useState, useEffect, useContext, useReducer, createContext, useCallback} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator
} from "react-native";
import { useFocusEffect, createStaticNavigation,
  useNavigation,  } from "@react-navigation/native";
import type { StackScreenProps} from "@react-navigation/stack";
import { DogData, Stack } from "../Data";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function DogListScreen({ navigation }: StackScreenProps<Stack, "DogList">) {
  const [ dogsList, setDogsList ] = useState<DogData[]>([]);

  // Gets a list of all the dogs
  const GetDogs = async () => {
    try {
      const dogKeys = await AsyncStorage.getAllKeys()

      // Uses keys to get all dogs
      const promiseDogArray = dogKeys.map(async (key) => {
        if (key != "CurrentDog" && key != "SnackDeviceId")
        {
          const dogString = await AsyncStorage.getItem(key);

          const dog = JSON.parse(dogString!) as DogData;

          if (!dog) return;
          return dog;
        }
      })

      var dogs = await Promise.all(promiseDogArray) as DogData[];
      dogs = dogs.filter(n => n); // Removes nulls
      
      // Sets new dogs
      setDogsList([...dogs]);
    } catch (e) {
      console.error("Getting list of dogs error", e);
    }
  }

  // Sets a dog to the current dog
  const setCurrentDog = async (dog) => {
    try {
      await AsyncStorage.setItem(dog.id.toString(), JSON.stringify(dog));
      AsyncStorage.setItem("CurrentDog", JSON.stringify(dog));
    } catch (e) {
      console.error("Settinng current dog error", e);
    }
  }

  // Gets all dogs
  useFocusEffect(
    useCallback(() => {
      GetDogs();
    }, [])
  );

  return (
    <ScrollView>
      { dogsList ? (
        dogsList.map((dog) => (
        <View style={dogListScreen.dogInfo}>
          <TouchableOpacity onPress={() => navigation.navigate("DogDetail", {dog: dog})}>
            <Text>Name : { dog?.name }</Text>
            <Text>Days Staying : { dog?.lengthOfStay }</Text>
            <Text>Hunger : { dog?.hunger }</Text>
            <Text>Thirst : { dog?.thirst }</Text>
          </TouchableOpacity>

          <TouchableOpacity style={dogListScreen.currentDogButton} onPress={() => (setCurrentDog(dog))} >
            <Text style={ { fontWeight: "bold" } }>Set Current</Text>
          </TouchableOpacity>
        </View>
      ))) : (
        <View>
          <Text>No Dogs in Hotel</Text>
        </View>
      ) }
    </ScrollView>
  )
}

const dogListScreen = StyleSheet.create({
  dogInfo: {
    margin: 5,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    fontSize: 15,
    backgroundColor: "#CBC3E3"
  },
  currentDogButton: {
    padding: 10,
    fontSize: 20,
    width: 100,
    height: 50,
    backgroundColor: "#90EE90"
  }
});


