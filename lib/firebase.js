// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {
  getFirestore,
  collection,
  getDocs,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  getDoc,
  updateDoc,
  where,
  query
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAzvYowGVQqpG2x1M8omnoUHq880E2U4vE",
    authDomain: "todos-1f3a7.firebaseapp.com",
    databaseURL: "https://todos-1f3a7-default-rtdb.firebaseio.com",
    projectId: "todos-1f3a7",
    storageBucket: "todos-1f3a7.appspot.com",
    messagingSenderId: "363946583835",
    appId: "1:363946583835:web:98b8641ab7dbbb1dd615be"
  };

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// export const app = initializeApp(firebaseConfig);
// export const db = getDatabase(app); // Create a reference to the database

/**
 * Save a New Task in Firestore
 * @param {string} title the title of the Task
 * @param {string} description the description of the Task
 */
export const saveTask = (title, description) =>
  addDoc(collection(db, "tasks"), { title, description });

const q = query(
  collection(db, "tasks"),
  where("title", ">", "i"),
  where("title", "<", "k")
);


export const onGetTasks = (callback) =>
  onSnapshot(q, callback);

/**
 *
 * @param {string} id Task ID
 */
export const deleteTask = (id) => deleteDoc(doc(db, "tasks", id));

export const getTask = (id) => getDoc(doc(db, "tasks", id));

export const updateTask = (id, newFields) =>
  updateDoc(doc(db, "tasks", id), newFields);

//export const getTasks = () => getDocs(collection(db, "tasks"));

export const getTasks = () => getDocs(q);
