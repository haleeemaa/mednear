// auth.js
import { auth } from "./firebase.js";
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ---------------- SIGN UP ----------------
export async function signup(email, password) {
    // Validation
    if (!email || !password) {
        return { success: false, message: "❌ Email and password are required." };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { success: false, message: "❌ Please enter a valid email address." };
    }

    // Password validation
    if (password.length < 6) {
        return { success: false, message: "❌ Password must be at least 6 characters long." };
    }

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        return { success: true, message: "✅ Signup successful! Welcome!" };
    } catch (error) {
        console.error("Signup error:", error);
        
        // Friendly error messages
        let errorMessage = "❌ ";
        switch (error.code) {
            case 'auth/email-already-in-use':
                errorMessage += "This email is already registered. Please login instead.";
                break;
            case 'auth/invalid-email':
                errorMessage += "Invalid email address format.";
                break;
            case 'auth/operation-not-allowed':
                errorMessage += "Email/password accounts are not enabled. Please contact support.";
                break;
            case 'auth/weak-password':
                errorMessage += "Password is too weak. Please use a stronger password.";
                break;
            case 'auth/network-request-failed':
                errorMessage += "Network error. Please check your internet connection.";
                break;
            default:
                errorMessage += error.message || "Signup failed. Please try again.";
        }
        
        return { success: false, message: errorMessage };
    }
}

// ---------------- LOGIN ----------------
export async function login(email, password) {
    // Validation
    if (!email || !password) {
        return { success: false, message: "❌ Email and password are required." };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { success: false, message: "❌ Please enter a valid email address." };
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true, message: "✅ Login successful! Welcome back!" };
    } catch (error) {
        console.error("Login error:", error);
        
        // Friendly error messages
        let errorMessage = "❌ ";
        switch (error.code) {
            case 'auth/invalid-credential':
            case 'auth/user-not-found':
            case 'auth/wrong-password':
                errorMessage += "Invalid email or password. Please try again.";
                break;
            case 'auth/invalid-email':
                errorMessage += "Invalid email address format.";
                break;
            case 'auth/user-disabled':
                errorMessage += "This account has been disabled. Please contact support.";
                break;
            case 'auth/too-many-requests':
                errorMessage += "Too many failed login attempts. Please try again later.";
                break;
            case 'auth/network-request-failed':
                errorMessage += "Network error. Please check your internet connection.";
                break;
            default:
                errorMessage += error.message || "Login failed. Please try again.";
        }
        
        return { success: false, message: errorMessage };
    }
}

// ---------------- LOGOUT ----------------
export async function logout() {
    try {
        await signOut(auth);
        return { success: true, message: "✅ Logged out successfully!" };
    } catch (error) {
        console.error("Logout error:", error);
        
        let errorMessage = "❌ ";
        switch (error.code) {
            case 'auth/network-request-failed':
                errorMessage += "Network error. Please check your internet connection.";
                break;
            default:
                errorMessage += error.message || "Logout failed. Please try again.";
        }
        
        return { success: false, message: errorMessage };
    }
}

// ---------------- CHECK AUTH STATE ----------------
export function checkAuth(callback) {
    onAuthStateChanged(auth, (user) => {
        callback(user);
    }, (error) => {
        console.error("Auth state error:", error);
        callback(null);
    });
}

// ---------------- GET CURRENT USER ----------------
export function getCurrentUser() {
    return auth.currentUser;
}

// ---------------- CHECK IF USER IS LOGGED IN ----------------
export function isLoggedIn() {
    return auth.currentUser !== null;
}