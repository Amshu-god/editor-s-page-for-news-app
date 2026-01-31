import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getFirestore,collection, getDocs,doc} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { getnews } from "./index.js";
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
const db = getFirestore(app);
// On the page with <p> links
window.addEventListener('DOMContentLoaded', () => {
  const index = localStorage.getItem('clickedNewsIndex');
  console.log("P tag clicked index:", index);

  // Optional: load details using index
  // const newsItem = news[index];
});

let news = [];
async function displayselectednews() {
    news = await getnews();
    const newscontainer = document.getElementById('newscontainer');
    const index = localStorage.getItem('clickedNewsIndex');
    const item = news[index];

    newscontainer.innerHTML = '';
    let i=0;
      const newsItem = document.createElement('article');
      newsItem.className = 'main-article';
      newsItem.innerHTML = `
        <div class="news-title">${item.title}</div>
        <img src="${item.image_url}" alt="News Image" class="news-image">
        <div class="short-description">
            ${item.short_description}
        </div>
        <div class="long-description">
            ${item.content}
        </div>
      `;
      newscontainer.appendChild(newsItem);

}
window.onload = displayselectednews();