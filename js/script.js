// script.js
import { db } from "./firebase.js";
import { ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// ----------------------
// PHARMACY ADD MEDICINE
// ----------------------
const medicineForm = document.getElementById("medicineForm");

if (medicineForm) {
  medicineForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim().toLowerCase();
    const price = document.getElementById("price").value.trim();
    const pharmacy = document.getElementById("pharmacy").value.trim();
    const location = document.getElementById("location").value.trim();

    // Validation
    if (!name || !price || !pharmacy || !location) {
      alert("❌ Error: Please fill all fields!");
      return;
    }

    // Validate price is a number
    if (isNaN(price) || parseFloat(price) <= 0) {
      alert("❌ Error: Please enter a valid price!");
      return;
    }

    // Validate name length
    if (name.length < 2) {
      alert("❌ Error: Medicine name must be at least 2 characters!");
      return;
    }

    try {
      const medicinesRef = ref(db, "medicines");
      const newMedicineRef = push(medicinesRef);

      await set(newMedicineRef, {
        name: name,
        price: parseFloat(price),
        pharmacy: pharmacy,
        location: location,
        addedAt: new Date().toISOString()
      });

      alert("✅ Medicine Added Successfully!");
      medicineForm.reset();
      
    } catch (error) {
      console.error("Error adding medicine:", error);
      alert("❌ Error adding medicine: " + error.message);
    }
  });
}

// ----------------------
// USER SEARCH MEDICINE
// ----------------------
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
  searchBtn.addEventListener("click", function () {
    const searchInput = document.getElementById("searchInput").value.trim().toLowerCase();
    const resultsDiv = document.getElementById("results");

    // Validation
    if (!searchInput) {
      resultsDiv.innerHTML = '<div style="background: #fee; color: #c33; padding: 15px; border-radius: 8px; border-left: 4px solid #c33;">⚠️ Please enter a medicine name to search!</div>';
      return;
    }

    if (searchInput.length < 2) {
      resultsDiv.innerHTML = '<div style="background: #fee; color: #c33; padding: 15px; border-radius: 8px; border-left: 4px solid #c33;">⚠️ Please enter at least 2 characters to search.</div>';
      return;
    }

    resultsDiv.innerHTML = '<div style="text-align: center; padding: 20px; color: #667eea;">🔍 Searching for "' + searchInput + '"...</div>';

    const medicinesRef = ref(db, "medicines");

    onValue(medicinesRef, (snapshot) => {
      resultsDiv.innerHTML = "";
      
      if (!snapshot.exists()) {
        resultsDiv.innerHTML = '<div style="background: #e3f2fd; color: #1976d2; padding: 15px; border-radius: 8px; border-left: 4px solid #1976d2;">ℹ️ No medicines found in the database.</div>';
        return;
      }

      let found = false;
      let resultsHTML = "";

      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();
        
        // Check if medicine name exists and matches
        if (data.name && data.name.toLowerCase().includes(searchInput)) {
          found = true;
          resultsHTML += `
            <div style="border:1px solid #e0e0e0; padding:15px; margin:15px 0; border-radius: 10px; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin: 0 0 10px 0;">${capitalizeWords(data.name)}</h3>
              <p style="margin: 5px 0;"><strong>💰 Price:</strong> ₹${data.price || 'N/A'}</p>
              <p style="margin: 5px 0;"><strong>🏪 Pharmacy:</strong> ${data.pharmacy || 'N/A'}</p>
              <p style="margin: 5px 0;"><strong>📍 Location:</strong> ${data.location || 'N/A'}</p>
            </div>
          `;
        }
      });

      if (!found) {
        resultsDiv.innerHTML = `
          <div style="background: #e3f2fd; color: #1976d2; padding: 15px; border-radius: 8px; border-left: 4px solid #1976d2;">
            ℹ️ No matching medicine found for "${searchInput}".
            <br><br>
            <strong>Suggestions:</strong>
            <ul style="margin-top: 10px; margin-left: 20px;">
              <li>Check your spelling</li>
              <li>Try a different medicine name</li>
              <li>Search for generic name instead of brand name</li>
            </ul>
          </div>
        `;
      } else {
        resultsDiv.innerHTML = resultsHTML;
      }
    }, (error) => {
      console.error("Database error:", error);
      resultsDiv.innerHTML = `
        <div style="background: #fee; color: #c33; padding: 15px; border-radius: 8px; border-left: 4px solid #c33;">
          ❌ Error fetching medicines: ${error.message}
          <br><br>
          Please try again or contact support if the problem persists.
        </div>
      `;
    });
  });
}

// Helper function to capitalize words
function capitalizeWords(str) {
  if (!str) return '';
  return str.split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}