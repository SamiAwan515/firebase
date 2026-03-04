// 1. IMPORT NECESSARY FUNCTIONS
// We use CDN links because you are running this in a browser without a build tool.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs, 
    doc, 
    updateDoc, 
    deleteDoc, 
    serverTimestamp 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// 2. FIREBASE CONFIGURATION
// Replace the values below with the ones from your Firebase Project Settings.
  const firebaseConfig = {
    apiKey: "AIzaSyAevV1fF8Q_3K4_GXiiXdjXRYKp4lOcBqk",
    authDomain: "web-app-befbb.firebaseapp.com",
    projectId: "web-app-befbb",
    storageBucket: "web-app-befbb.firebasestorage.app",
    messagingSenderId: "456535729742",
    appId: "1:456535729742:web:880e774696187bff75051f",
    measurementId: "G-Q9N56M34QL"
  };  
  
// 3. INITIALIZE SERVICES
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const quoteCollection = collection(db, "quotes"); // Reference to your 'quotes' folder in Firestore

// 4. SELECT HTML ELEMENTS
const quoteInput = document.getElementById("quoteInput");
const addBtn = document.getElementById("addBtn");
const quoteList = document.getElementById("quoteList");

// 5. CREATE: Function to add a new quote
async function addQuote() {
    const text = quoteInput.value;
    if (text.trim() === "") return alert("Please enter a quote!");

    try {
        await addDoc(quoteCollection, {
            quote: text,
            time: serverTimestamp() // Uses Firebase server time for consistency
        });
        quoteInput.value = ""; // Clear the input field
        getQuotes(); // Refresh the list to show the new quote
    } catch (error) {
        console.error("Error adding document: ", error);
    }
}

// 6. READ: Function to get all quotes and display them
async function getQuotes() {
    // Clear the current list in HTML so we don't show duplicates
    quoteList.innerHTML = "";

    try {
        const querySnapshot = await getDocs(quoteCollection);
        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const id = docSnap.id;

            // Create the list item (li)
            const li = document.createElement("li");
            li.className = "quote-item";
            li.innerHTML = `<span>${data.quote}</span>`;

            // Create Edit Button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.onclick = () => editQuote(id, data.quote);

            // Create Delete Button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.onclick = () => deleteQuote(id);

            // Append buttons to the list item
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            // Append list item to the main list
            quoteList.appendChild(li);
        });
    } catch (error) {
        console.error("Error getting documents: ", error);
    }
}

// 7. UPDATE: Function to edit an existing quote
async function editQuote(id, oldQuote) {
    const newQuote = prompt("Edit your quote:", oldQuote);
    
    // If the user didn't cancel and the text isn't empty
    if (newQuote !== null && newQuote.trim() !== "") {
        const docRef = doc(db, "quotes", id);
        try {
            await updateDoc(docRef, {
                quote: newQuote
            });
            getQuotes(); // Refresh the list
        } catch (error) {
            console.error("Error updating document: ", error);
        }
    }
}

// 8. DELETE: Function to remove a quote
async function deleteQuote(id) {
    if (confirm("Are you sure you want to delete this?")) {
        try {
            await deleteDoc(doc(db, "quotes", id));
            getQuotes(); // Refresh the list
        } catch (error) {
            console.error("Error deleting document: ", error);
        }
    }
}

// 9. EVENT LISTENERS
addBtn.addEventListener("click", addQuote);

// Load quotes immediately when the page opens
getQuotes();