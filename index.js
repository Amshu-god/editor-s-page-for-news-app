import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth,signInWithEmailAndPassword,onAuthStateChanged,createUserWithEmailAndPassword,signOut } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore,collection, getDocs,query, orderBy } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { searchArticles } from "./search.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCypNYtpWhZGyWmx8pbJ0ve4Ed9Ti9dnqQ",
  authDomain: "news1-3a369.firebaseapp.com",
  projectId: "news1-3a369",
  storageBucket: "news1-3a369.firebasestorage.app",
  messagingSenderId: "642974669714",
  appId: "1:642974669714:web:0be080f241493226d0bf4b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginPopup = document.getElementById('loginPopup');
const signupBtn = document.getElementById('signupBtn');
const closeBtn = document.getElementById('closeBtn');
//hideing logout button initially
logoutBtn.style.display = 'none'; // Hide logout button initially
loginBtn.style.display = 'none'; // hide login button initially
signupBtn.style.display = 'none'; // hide signup button initially
//verification of user login
onAuthStateChanged(auth, (user) => {
  if (user) {
    const username = user.email.split("@")[0];
    const usernameDisplay = document.getElementById('username');
    usernameDisplay.textContent = `Hello, ${username}`;
    console.log("User logged in:", username);
    
    logoutBtn.style.display = 'block'; // Show logout button
    loginBtn.style.display = 'none'; // Hide login button
    signupBtn.style.display = 'none'; // Hide signup button
  } else {
    console.log("User NOT logged in");
    const newsContainer = document.getElementById('newsContainer');
    newsContainer.innerHTML = 'Please log in to view the news.';
    
    loginBtn.style.display = 'block'; // Show login button
    signupBtn.style.display = 'block'; // Show signup button
    logoutBtn.style.display = 'none'; // Hide logout button
  }
});
//shorthing
const q = query(
  collection(db, "news"),
  orderBy("createdAt", "asc") // ascending
);

loginBtn.onclick = () => {
  loginPopup.style.display = 'flex';
}

closeBtn.onclick = () => {
  loginPopup.style.display = 'none';
}

window.onclick = (e) => {
  if (e.target === loginPopup) {
    loginPopup.style.display = 'none';
  }
}
// signup popup
const signupPopup = document.getElementById('signupPopup');
const closeBtn1 = document.getElementById('closeBtn1');

signupBtn.onclick = () => {
  signupPopup.style.display = 'flex';
}

closeBtn1.onclick = () => {
  signupPopup.style.display = 'none';
}

window.onclick = (e) => {
  if (e.target === signupPopup) {
    signupPopup.style.display = 'none';
  }
}
//privacy policy popup
const privacyBtn = document.getElementById('privacyBtn');
const privacyPopup = document.getElementById('privacyPopup');
const closeBtn2 = document.getElementById('closeBtn2');
const agreeBtn = document.getElementById('agreeBtn');

privacyBtn.onclick = () => {
  privacyPopup.style.display = 'flex';
}

closeBtn2.onclick = () => {
  privacyPopup.style.display = 'none';
}

agreeBtn.onclick = () => {
  privacyPopup.style.display = 'none';
}

window.onclick = (e) => {
  if (e.target === privacyPopup) {
    privacyPopup.style.display = 'none';
  }
}
//terms of service popup
const termsBtn = document.getElementById('termsBtn');
const termsPopup = document.getElementById('termsPopup');
const closeBtn3 = document.getElementById('closeBtn3');
const agreeBtn1 = termsPopup.querySelector('#agreeBtn1');

termsBtn.onclick = () => {
  termsPopup.style.display = 'flex';
}

closeBtn3.onclick = () => {
  termsPopup.style.display = 'none';
}

agreeBtn1.onclick = () => {
  termsPopup.style.display = 'none';
}

window.onclick = (e) => {
  if (e.target === termsPopup) {
    termsPopup.style.display = 'none';
  }
}
//apply to become a writer popup
const applyBtn = document.getElementById('applyBtn');
const applicationPopup = document.getElementById('applicationPopup');
const closeBtn4 = applicationPopup.querySelector('.close');
const writerForm = document.getElementById('writerForm');

applyBtn.onclick = () => {
  applicationPopup.style.display = 'flex';
}

closeBtn4.onclick = () => {
  applicationPopup.style.display = 'none';
}

window.onclick = (e) => {
  if (e.target === applicationPopup) {
    applicationPopup.style.display = 'none';
  }
}

writerForm.onsubmit = (e) => {
  e.preventDefault(); // prevent page reload
  alert("Application submitted successfully!");
  applicationPopup.style.display = 'none';
  writerForm.reset();
}
//login functionality
async function login(email, password) {
  onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = 'index.html';
  }
});
  await signInWithEmailAndPassword(auth, email, password);
  console.log("Logged in");
  
}

const loginForm = document.getElementById('loginForm');
if (loginForm){

  loginForm.addEventListener('submit', (e) => {
    // 1. Stop the page from reloading
    e.preventDefault();
    
    // 2. Grab the values and put them into variables
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    const button = document.getElementById('loginSubmitButton');
    button.innerHTML = `   <div class="dots">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>`;
    // 3. You can now use these variables
    console.log("Email:", email);
    console.log("Password:", password);
    
    // This is where you would call your login function
    // performLogin(email, password); 
    login(email, password)
  });
}
  
//sognup functionality
async function signup(email, password) {
  try {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  console.log("User created:", userCred.user.uid);
} catch (err) {
  console.error(err.code, err.message);
}
}
const signupForm = document.getElementById('signupForm');
if (signupForm){
signupForm.addEventListener('submit', (e) => {
  // 1. Prevent the page from refreshing
  e.preventDefault();
  // 2. Target the inputs by their type and grab the .value
  const email = signupForm.querySelector('input[type="email"]').value;
  const password = signupForm.querySelector('input[type="password"]').value;
  const fullName = signupForm.querySelector('input[type="text"]').value;
 const button = document.getElementById('signupsubmitbutton');
    button.innerHTML = `   <div class="dots">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>`;
  // 3. Now you have your variables!
  console.log("Email variable:", email);
  console.log("Password variable:", password);
  console.log("Full Name variable:", fullName);
  
  // Call the signup function with the extracted values
  signup(email, password);
});}
//logout functionality
  function logout() {
    signOut(auth)
      .then(() => {
        console.log("User signed out");
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  }
logoutBtn.onclick = logout;
// Fetch news from Firestore (latest first)
async function getnews() {
  const newsCol = collection(db, "news");

  const q = query(
    newsCol,
    orderBy("createdAt", "desc") // latest first
  );

  const newssnapshot = await getDocs(q);
  const newsList = newssnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  console.log(newsList);
  return newsList;
}
//update the news on the page
let news = []; //no i caan use news globlalli
async function displayNews() {
   news = await getnews();
    const newsContainer = document.getElementById('newsContainer');
    newsContainer.innerHTML = '';
    let i=0;
    news.forEach(item => {
      const newsItem = document.createElement('article');
      newsItem.className = 'news-item';
      newsItem.innerHTML = `
        <img src="${item.image_url}" alt="News Image">
        <div class="news-text">
          <h3><p class="news-link" id="news-link"><span style="display:none">${i}</span>${item.title}</p></h3>
          <p>${item.short_description}</p>
        </div>
      `;
      newsContainer.appendChild(newsItem);
      i++;
      searchArticles();
    });
}
function debug() {
// On the page with <p> links
document.querySelectorAll('.news-link').forEach((p, index) => {
  p.addEventListener('click', () => {
    // Save which P tag was clicked
    localStorage.setItem('clickedNewsIndex', index);
    
    // Redirect to the other page
    window.location.href = 'spnews.html';
  });
});

}
export {getnews};
export {debug};
export {displayNews};