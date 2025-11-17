// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// ✅ Your Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyA23n4sXx3OSluwVt-62jgYcVAZbfg878M",
    authDomain: "fir-54afe.firebaseapp.com",
    projectId: "fir-54afe",
    storageBucket: "fir-54afe.appspot.com",
    messagingSenderId: "367019636657",
    appId: "1:367019636657:web:281abb652cba8f669aaf90",
    measurementId: "G-VJPHJMMZ7T"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Tabs switching
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
});

registerTab.addEventListener("click", () => {
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
});

// Register
document.getElementById("registerBtn").addEventListener("click", async () => {
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        document.getElementById("message").textContent = "✅ Registration successful!";
    } catch (error) {
        document.getElementById("message").textContent = "❌ " + error.message;
    }
});

// Login
document.getElementById("loginBtn").addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    try {
        await signInWithEmailAndPassword(auth, email, password);
        document.getElementById("message").textContent = "✅ Login successful!";
        window.location.href = "dashboard.html";
    } catch (error) {
        document.getElementById("message").textContent = "❌ " + error.message;
    }
});

// Auto redirect if user is already logged in
onAuthStateChanged(auth, (user) => {
    if (user) {
        if (window.location.pathname.endsWith("index.html")) {
            window.location.href = "dashboard.html";
        }
    }
});