import React, {useState, useEffect, useContext, useReducer, createContext, useCallback} from "react";
import { createStackNavigator } from '@react-navigation/stack';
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
import { DogData, Stack } from "../Data"
import AsyncStorage from "@react-native-async-storage/async-storage";
import DogDetailsScreen from "./DogDetailsScreen"
import DogListScreen from "./DogListScreen"

const DogStack = createStackNavigator<Stack>();

export default function DogsScreen() {
  
  return (
      <SafeAreaView style={dogScreen.screenContainer}>
        <DogStack.Navigator style={dogScreen.dogInfoContainer}>
          <DogStack.Screen name="DogList" component={DogListScreen} options={{ headerShown: false }} />
          <DogStack.Screen name="DogDetail" component={DogDetailsScreen}/>
        </DogStack.Navigator>
     </SafeAreaView>
  )
}

const dogScreen = StyleSheet.create({
  dogInfoContainer: {
    flex: 1,
    backgroundColor: "#ccccff"
  },
  screenContainer: {
    flex: 1,
  }
});

