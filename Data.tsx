

// Dog Data
export interface DogData {
  id: number,
  name: string,
  gender: string,
  age: number,
  breed: string,
  personality: string,
  height:  string,
  weight: number,
  lengthOfStay: number,
  hunger: number,
  thirst: number,
  photoURL: string,
}

// User Data
export interface UserData {
  userId: string,
  currentDog: DogData,
  dogList: DogData[]
}

// Stack for navigation
export type Stack = {
  List: undefined,
  Details: undefined,
}

// Dog Names
export const DogNames = [ "Taco", "Fish", "Loaf", "Abby", "Cash", "Evie", "Josie", "Obie", "Sophie", "Ace", "Catcher", "Finn", "Joy", "Ollie", "Spark", "Addie", "Chaos", "Flash", "Juno", "Peach", "Spencer", "Adele", "Chase", "Frankie", "Karma", "Penny", "Spirit", "Annie", "Chili", "Frisco", "Kenzi", "Pepper", "Spring", "Apollo", "CiCi", "Gator", "Kiva", "Piper", "Star", "Aspen", "Cody", "Georgia", "Kona", "Prada", "Storm", "Bailey", "Cole", "Ginger", "Kyra", "Ranger", "Strider", "Beamer", "Comet", "Grace", "Lacie", "Raven", "Summer", "Bear", "Cooper", "Haley", "Lark", "Reggie", "Tally", "Belle", "Cruise", "Happy", "Laser", "Remington", "Tango", "Bella", "Crush", "Harley", "Latte", "Riley", "Tank", "Birdie", "Daisy", "Hattie", "Levi", "Ripley", "Taylor", "Bling", "Dare", "Hope", "Lilly", "Riot", "Tease", "Blue", "Dash", "Hunter", "Linx", "River", "Tessa", "Bogey", "Dawson", "Indy", "Logan", "Roxie", "Token", "Body", "Dazzle", "Jack", "Lucy", "Ruby", "Tori", "Boomer", "Demi", "Jamie", "Luke", "Rumor", "Tripp", "Bowen", "Denali", "Jax", "Max", "Salsa", "Trooper", "Breeze", "Diva", "Jazz", "Mia", "Scarlett", "Tucker", "Brie", "Dixie", "Jenna", "Mojo", "Scout", "Tux", "Brody", "Echo", "Jersey", "Molly", "Shadow", "Whip", "Buzz", "Eli", "Jet", "Murphy", "Shiloh", "Wyatt", "Callaway", "Ellie", "Jinx", "Nike", "Skye", "Zeke", "Casey", "Emmy", "JoJo", "Nova", "Slater", "Zip"];