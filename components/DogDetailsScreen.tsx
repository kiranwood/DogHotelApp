import React, {useState, useEffect, useContext, useReducer, createContext, useCallback} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Image
} from "react-native";
import { useFocusEffect, createStaticNavigation,
  useNavigation,  } from "@react-navigation/native";
import type { StackScreenProps} from "@react-navigation/stack";
import { DogData, Stack } from "../Data";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DogDetailsScreen({ route, navigation }: StackScreenProps<Stack, "DogDetail">) {
  const { dog } = route.params;
  
  return (
    <ScrollView>
      <Image style={dogDetailsScreen.dogImage} source={{ uri: dog?.photoURL }}/>
      <Text style={dogDetailsScreen.dogInfo}>Name : { dog?.name }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Age : { dog?.age }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Gender : { dog?.gender }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Breed : { dog?.breed }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Personality : { dog?.personality }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Height : { dog?.height }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Weight : { dog?.weight }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Days Staying : { dog?.lengthOfStay }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Hunger : { dog?.hunger }</Text>
      <Text style={dogDetailsScreen.dogInfo}>Thirst : { dog?.thirst }</Text> 
    </ScrollView>
  )
}

const dogDetailsScreen = StyleSheet.create({
  dogInfo: {
    margin: 5,
    padding: 10,
    fontSize: 15,
    backgroundColor: "#CBC3E3"
  },
  dogImage: {
    width: 200,
    height: 200,
    alignSelf: "center"
  }
})


