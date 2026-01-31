//search function
function searchArticles() {
const searchInput = document.getElementById('searchInput');
const articles = document.querySelectorAll('.news-item');

searchInput.addEventListener('input', () => {
  const filter = searchInput.value.toLowerCase();
  console.log(articles);

  articles.forEach(article => {
    const title = article.querySelector('h3').innerText.toLowerCase();
    const content = article.querySelector('p').innerText.toLowerCase();

    if (title.includes(filter) || content.includes(filter)) {
      article.style.display = ''; // show
    } else {
      article.style.display = 'none'; // hide
    }
  });
});
//clezr search
const clearBtn = document.querySelector('.search-box button');
clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  articles.forEach(article => {
    article.style.display = ''; // show all articles
  });
});
}
export {searchArticles};
