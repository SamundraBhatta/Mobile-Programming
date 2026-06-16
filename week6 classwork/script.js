 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
  import { getDatabase, ref, set, get, update, remove } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAQF1F9nRp0HnuAKbSDKYrQ_wmPBVEifJs",
    authDomain: "samundra-project-d9ddd.firebaseapp.com",
    projectId: "samundra-project-d9ddd",
    storageBucket: "samundra-project-d9ddd.firebasestorage.app",
    messagingSenderId: "738791465685",
    appId: "1:738791465685:web:55f7cc887cc1615bc8f85c"
  };

  
// Initialize Firebase
// initializeApp(firebaseConfig) initializes your Firebase application using the config.
// getDatabase(app) gets the Realtime Database instance connected to your Firebase project.
const app = initializeApp(firebaseConfig);
    const db = getDatabase(app)

console.log(db)




//Function to write user data to Firebase Realtime Database
function writeUserData(userId, firstname, lastname, email, phone, address, Gender, occupation, city, age, country) {
//     // Get the database instance
//     // const db = getDatabase();
  
    // Create a reference/points to 'users/{userId}' and set the data (name and email)
  set(ref(db, 'users/' + userId), {
       firstname: firstname,      
      lastname: lastname,
      email: email,
      phone: phone,
      address: address,
      Gender: Gender,
      occupation: occupation,
      city: city,
      age: age,
      country: country
     });
  }
 writeUserData(1, "Samundra", "Bhatta", "samundra@example.com", "1234567890", "123 Main St", "Male", "Engineer", "City", 25, "Country")
 writeUserData(2, "John", "Doe", "john@example.com", "0987654321", "456 Oak Ave", "Male", "Designer", "City", 30, "Country")
 writeUserData(3, "Jane", "Smith", "jane@example.com", "555-1234", "789 Pine Rd", "Female", "Teacher", "City", 28, "Country")
 writeUserData(4, "Alice", "Johnson", "alice@example.com", "555-5678", "101 Elm St", "Female", "Doctor", "City", 35, "Country")
 writeUserData(5, "Bob", "Brown", "bob@example.com", "555-9012", "321 Maple Dr", "Male", "Lawyer", "City", 40, "Country")
 writeUserData(6, "Charlie", "Davis", "charlie@example.com", "555-3456", "456 Cedar Ln", "Male", "Architect", "City", 33, "Country")
 writeUserData(7, "Eve", "Miller", "eve@example.com", "555-7890", "567 Birch Rd", "Female", "Nurse", "City", 29, "Country")
 writeUserData(8, "Frank", "Wilson", "frank@example.com", "555-1111", "789 Oak Ave", "Male", "Artist", "City", 38, "Country")
 writeUserData(9, "Grace", "Taylor", "grace@example.com", "555-2222", "890 Pine Rd", "Female", "Lawyer", "City", 31, "Country")
 writeUserData(10, "Hank", "Anderson", "hank@example.com", "555-3333", "901 Cedar Ln", "Male", "Engineer", "City", 36, "Country")

// ref(db, 'users') points to the users path.
// get(userRef) gets the data at that path.
// snapshot.forEach(...) loops over each child node (each user).
// childsnapshot.val() gives the actual data (name and email), which is printed.
 function readUser(){
    const userRef = ref(db,'users')

    get(userRef).then((snapshot)=>{
         snapshot.forEach((childsnapshot)=>{
             console.log(childsnapshot.val());
         })
    })
 }
 readUser();


 function updateUserData(userId, updatedData) {
   const userRef = ref(db, 'users/' + userId);  
   update(userRef, updatedData)
   .then(() => {
       console.log("User updated successfully");
     })
     .catch((error) => {
       console.error("Error updating user:", error);
     });
 }
// // Example usage:
 updateUserData(1, "Samundra", "Bhatta", "samundra@example.com", "1234567890", "123 Main St", "Male", "Engineer", "City", 25, "Country")
 updateUserData(2, "John", "Doe", "john@example.com", "0987654321", "456 Oak Ave", "Male", "Designer", "City", 30, "Country")
 updateUserData(3, "Jane", "Smith", "jane@example.com", "555-1234", "789 Pine Rd", "Female", "Teacher", "City", 28, "Country")



function deleteUserData(userId) {
  const userRef = ref(db, 'users/' + userId);
  remove(userRef)
    .then(() => {
      console.log("User deleted successfully");
    })
    .catch((error) => {
      console.error("Error deleting user:", error);
    });
}

// // // // // // // // // Example usage:
deleteUserData(1);

// //console.log("Added! Good")







 
