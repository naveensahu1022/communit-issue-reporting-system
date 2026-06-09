apiKey: "YOUR_API_KEY"
apiKey: "AIzaSyCLd-UmExCgId4xdeHK6_Lymeby9QG7rLY"
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "community-issue-60d2b.firebaseapp.com",
  projectId: "community-issue-60d2b",
  storageBucket: "community-issue-60d2b.firebasestorage.app",
  messagingSenderId: "526691282717",
  appId: "1:526691282717:web:b5499020e58c4c23753bf4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let latitude = "";
let longitude = "";

window.getLocation = function() {
  navigator.geolocation.getCurrentPosition(function(position) {

    latitude = position.coords.latitude;
    longitude = position.coords.longitude;

    document.getElementById("location").innerHTML =
      "Latitude: " + latitude +
      "<br>Longitude: " + longitude;
  });
};

document.getElementById("submitBtn").addEventListener("click", async function(event) {

  event.preventDefault();

  let name = document.getElementById("name").value;
  let description = document.getElementById("description").value;

  try {

    await addDoc(collection(db, "complaints"), {
      name: name,
      description: description,
      latitude: latitude,
      longitude: longitude,
      status: "Pending"
    });

    alert("Complaint Saved Successfully!");

  } catch (error) {

    console.error(error);
    alert("Error Saving Complaint");

  }

});