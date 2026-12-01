## About the Project

This project is to create an app using React Native. The goal is to use sensors as a main action and use an API for the app. As well as add authentication and user handling.

### What I did:

I used Async Storage to store all the data of the dogs from an api. Using the API, I created multiple random dogs from different breeds to add into a screen. I picked random data from the api to create dog info and a set amount of days the dog will stay in hotel. Players can add dogs to their hotel by clicking one of the buttons. There is also a button to just clear all the dogs that are in the hotel.

Inside the `Your Dogs` screen / tab is a list of the current dogs. Clicking one of the dogs will bring to another screen showing all the dog details. From here you can click a button to select the dog as your current dog.

Inside the `Home` screen there is your current dog with two buttons to feed and water the dog. Once done successfully it will increase the hunger / thirst stat of the dog. There is another button to move to the next day, which will decrease the stats of every dog. Any dog who has finished all their staying days, or who's thirst and hunger drop below 1 will disappear from current list.

## How To Use

**Step 1** Clone the repo and find the project in your device.

**Step 2** Open the project and add your API key and Firebase config into `components/CustomerScreen.tsx` and `firebase.tsx`

**Step 3** Open the project inside the console. Type `npm install` to install the neccessary modules.

**Step 4** Type `npx expo start` inside the console and use the QR code to open the project

## What I wish to improve on

Due to the lack of time I had there were multiple things I wish I had added to the game. One of them was connecting the data to firestore so each user could have their own data that would persist even on a different app.

I ended up changing some of the UI and simplified the app a bit from my original plan in order to save time. With more time I would have followed my original plan more closely.

