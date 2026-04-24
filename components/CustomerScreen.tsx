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
import { DogData, DogNames } from "../Data";
import CustomDog from "./CustomerDog";
import AsyncStorage from "@react-native-async-storage/async-storage";

const header = {
  // INSERT API KEY HERE
}

function CreateDog( dogData ) : DogData {
  // Gets a random id
  const id = Date.now() + Math.floor(Math.random() * 1000);

  // Pick random name
  const name = DogNames[Math.floor(Math.random() * DogNames.length)];

  // Picks a random gender
  const genderOptions = ["female", "male"];
  const gender = genderOptions[Math.floor(Math.random() * 2)];

  // Picks a random age
  let age;
  if (dogData.life_span_split)
  {
    const maxAge = dogData.life_span.split("-")[1];
    age = Math.floor(Math.random() * parseInt(maxAge)) + 1;
  }
  else
  {
    age = Math.floor(Math.random() * 13) + 1;
  }

  // Picks a random temperment
  const temperments = dogData.temperament.split(", ");
  const temperment = temperments[Math.floor(Math.random() * temperments.length)];

  // Gets a random height
  let height = dogData.height.metric.split(";");
  if (gender == "female" && height.length == 2) {
    const ranges = height[1].split(" ")[2].split("-");
    height =  Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }
  else if (height.length == 2)
  {
    const ranges = height[0].split(" ")[1].split("-");
    height =  Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }
  else
  {
    const ranges = height[0].split("-");
    height =  Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }

  // Gets a random weight
  let weight = dogData.weight.metric.split("; ");
  if (gender == "female"  && weight.length == 2) {
    const ranges = weight[1].split(" ")[1].split("-");
    weight = Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }
  else if (weight.length == 2)
  {
    const ranges = weight[0].split(" ")[1].split("-");
    weight =  Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }
  else
  {
    const ranges = weight[0].split("-");
    weight =  Math.floor(Math.random() * (parseInt(ranges[1]) - parseInt(ranges[0]) + 1)) + parseInt(ranges[0]);
  }

  // Random length of stay
  const lengthOfStay =  Math.floor(Math.random() * 10) + 1;

  const thirst = Math.floor(Math.random() * 10) + 1;
  const hunger = Math.floor(Math.random() * 10) + 1;

  // Photo
  const photoURL = dogData.image.url;

  // Create dog
  const dog : DogData = {
    id: id,
    name: name,
    age: age,
    gender: gender,
    breed: dogData.name,
    personality: temperment,
    height: height,
    weight: weight,
    lengthOfStay: lengthOfStay,
    thirst: thirst,
    hunger: hunger,
    photoURL: photoURL
  } as DogData

  return dog;
}

export default function CustomerScreen() {
  const [ customerDogs, setCustomerDogs ] = useState<DogData[]>([]);
  const [ loading, setLoading ] = useState(true);

  // Clears all the dogs
  const ClearDogs = async () => {
    try {
      await AsyncStorage.getAllKeys()
        .then(key => AsyncStorage.multiRemove(key))
    } catch (e) {
      console.error("Clearing dogs error", e);
    }
  }

  const GetDogFromAPI = async () => {
   try {

     // Fetches from API
     const res = await fetch('https://api.thedogapi.com/v1/breeds', {
       method: "GET",
        headers: header
      });
      const json = await res.json();

      // Creates 10 random dogs
      for (let i =0; i < 10; i++) {
        let dogBreedIndex = Math.floor(Math.random() * json.length);

        let dog = CreateDog(json[dogBreedIndex]) as DogData;

        setCustomerDogs((c) => c.concat(dog));
      }

      setLoading(false);
   } catch (err) {
     console.error(err);
   }
  };

  useEffect(() => {
    GetDogFromAPI();
  }, []);

  if (loading) {
    return (
      <View style={customerScreen.customerScreenContainer}>
        <Text style={customerScreen.customerWaiting}>Customers arriving ...</Text>
      </View>
    )
  } 

  return (
      <SafeAreaView style={customerScreen.customerScreenContainer}>
        <TouchableOpacity onPress={ClearDogs}>
          <Text>REMOVE ALL DOGS</Text>
        </TouchableOpacity>

        <ScrollView>
          { customerDogs.map((dog, index) => {

            return (
              <View style={ customerScreen.dogContainer }>
                < CustomDog Dog={dog} />
              </View>
            )
          }) }
        </ScrollView>
     </SafeAreaView>
  )
}

const customerScreen = StyleSheet.create({
  customerScreenContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between"
  },
  dogContainer: {
    margin: 10,
    backgroundColor: "#CBC3E3"
  },
  customerWaiting: {
    marginTop: 200,
    alignSelf: "center",
    alignContent: "center",
    fontSize: 25,
  }
});


