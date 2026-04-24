import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect, createStaticNavigation,
  useNavigation,  } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Magnetometer
} from "expo-sensors";
import { DogData, Stack } from "../Data"

type XYZ = { x: number; y: number; z: number};

export default function HomeScreen() {
  const [ currentDog, setCurrentDog ] = useState<DogData | null>(null);
  const [ mag, setMag ] = useState<XYZ>({x:0, y:0, z:0});
  const [ feedActive, setFeedActive] = useState(false);
  const [ waterActive, setWaterActive] = useState(false);
  const [response, setResponse] = useState("");

  // Checks for phone tilt
  const pourThreshold = mag.x < -40;

  const GetCurrentDog = async () => {
    try {
      // Gets current dog
      let dog = await AsyncStorage.getItem("CurrentDog") 
      dog = JSON.parse(dog) as DogData;

      setCurrentDog(dog);
    } catch (e) {
      console.error("Getting dog error", e);
    }
  };

  // Sets magnetmoter 
  useEffect(() => {

    Magnetometer.setUpdateInterval(100);
    const sM = Magnetometer.addListener(setMag);

    return () => { sM.remove(); };
  }, [])

  // Starts the feeding minigame
  useEffect(() => {
    if (!feedActive) { // Turn off minigame
      return;
    }

    setResponse("Feed your dog by tilting your phone left!");

  }, [feedActive])

  // Starts the giving water minigame
  useEffect(() => {
    if (!waterActive) { // Turn off minigame
      return;
    }

    setResponse("Give water to your dog by tilting your phone left!");

  }, [waterActive])

  // Increases hunger stat of dog
  const increaseHungerStat = async () => {
    if (!currentDog) return;
    var dog = currentDog;
    dog.hunger = 10;

    try {
      AsyncStorage.setItem("CurrentDog", JSON.stringify(dog));
      AsyncStorage.setItem(dog.id.toString(), JSON.stringify(dog));
    } catch (e) {
      console.error("Increasing dog feed stat error", e);
    }

    setCurrentDog(dog);
  };

  // Increases thirst stat of dog
  const increaseThirstStat = async () => {
    if (!currentDog) return;
    var dog = currentDog;
    dog.thirst = 10;

    try {
      AsyncStorage.setItem("CurrentDog", JSON.stringify(dog));
      AsyncStorage.setItem(dog.id.toString(), JSON.stringify(dog));
    } catch (e) {
      console.error("Increasing dog thirst stat error", e);
    }

    setCurrentDog(dog);
  };

  // Moves to the next day
  const nextDay = async () => {
    const dogKeys = await AsyncStorage.getAllKeys()

    // Uses keys to get all dogs
    const promiseDogArray = dogKeys.map(async (key) => {
      if (key != "CurrentDog" && key != "SnackDeviceId")
      {
        const dogString = await AsyncStorage.getItem(key);
        const dog = JSON.parse(dogString!) as DogData;
        if (!dog) return;

        // Decreases hunger/thirst between 4-8
        dog.hunger -= Math.floor(Math.random() * 4) + 4;
        dog.thirst -= Math.floor(Math.random() * 4) + 4;
        dog.lengthOfStay -= 1;

        // Removes dog if stay over or stat too low
        if (dog.hunger <= 0 || dog.thirst <= 0 || dog.lengthOfStay <= 0) {
          AsyncStorage.removeItem(dog.id.toString());
          if (dog.id == currentDog?.id) {
            AsyncStorage.removeItem("CurrentDog");
            setCurrentDog(null);
          }
        }
        else { // Updates dog
          AsyncStorage.setItem(dog.id.toString(), JSON.stringify(dog));

          // Reset current dog
          setCurrentDog(null);
        }
        return dog;
      }
    })
  };

  // Detects pouring
  useEffect(() => {
    if ((!feedActive && !waterActive) || !pourThreshold) return;

    // Feeds dog
    if (feedActive) {
      increaseHungerStat();
      setResponse("Your dog has been fed :)");
    }
    else { // Water dog
      increaseThirstStat();
      setResponse("Your dog has been given water :)");
    }
    setFeedActive(false);
    setWaterActive(false);
    
  }, [pourThreshold])

  // Runs on screen focus
  useFocusEffect(
    useCallback(() => {
      GetCurrentDog();
    }, [])
  );

  return (
    <SafeAreaView>
       <View>
          <Text style={homeScreen.titleText}> Your Dog Hotel </Text>
       </View>

       { currentDog ? (
         <View >
          

          <View style={homeScreen.dogContainer}>
            <Image style={homeScreen.dogImage} source={{ uri: currentDog?.photoURL }}/>

            <View style={homeScreen.buttonContainer}>
              <TouchableOpacity style={homeScreen.feedButton} onPress={() => {setFeedActive(!feedActive)}}>
                <Text style={{textAlignVertical:"center", textAlign: "center", fontWeight: "bold"}}>Fill Food Bowl</Text>
              </TouchableOpacity>
            <TouchableOpacity style={homeScreen.waterButton} onPress={() => {setWaterActive(!waterActive)}}>
              <Text style={{textAlignVertical:"center", textAlign: "center", fontWeight: "bold"}}>Fill Water Bowl</Text>
            </TouchableOpacity>
            </View>
          </View>

          <Text style={homeScreen.dog}>{ currentDog?.name }</Text>

          { feedActive || waterActive ? (
            <Image style={homeScreen.tiltPhoneImage} source={ require('../assets/tiltphone.png') }/>
          ) : (
            <View> </View>
          )
          }
          

          <Text style={homeScreen.responseText}>{response}</Text>


        </View>
       ) : (
         <View>
          <Text>No Current Dog Selected. Go pick a dog</Text >
         </View>
       )
       }

      <TouchableOpacity style={homeScreen.nextDayButton} onPress={nextDay}>
        <Text style={{fontWeight: "bold", alignSelf: "center"}}>NEXT DAY</Text >
      </TouchableOpacity>

    </SafeAreaView>
  )
}

const homeScreen = StyleSheet.create({
  buttonContainer: {
    flex: 1,
    justifyContent: "center",
  },
  feedButton: {
    padding: 10,
    width: 200,
    height: 75,
    fontSize: 20,
    backgroundColor: "#C4A484",
    margin: 5
  },
  waterButton: {
    padding: 10,
    width: 200,
    height: 75,
    fontSize: 20,
    backgroundColor: "#ADD8E6",
    margin: 5
  },
  nextDayButton: {
    padding: 10,
    width: 300,
    height: 50,
    fontSize: 10,
    backgroundColor: "#fff0b3",
    alignSelf: "center",
    margin: 5
  },
  titleText: {
    padding: 20,
    fontSize: 45,
    textAlign: "center",
    margin: 20,
  },
  dog: {
    padding: 10,
    fontSize: 40,
    alignSelf: "flex-start",
    marginLeft: 25,
  },
  dogContainer: {
    flex: 0,
    flexDirection: "row",
    justifyContent: "space-evenly"
  },
  responseText: {
    padding: 20,
    fontSize: 20,
    textAlign: "center",
    margin: 20,
  },
  dogImage: {
    width: 200,
    height: 200,
    alignSelf: "center"
  },
  tiltPhoneImage: {
    width: 150,
    height: 150,
    alignSelf: "center"
  }
});


