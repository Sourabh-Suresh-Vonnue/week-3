async function get10Posts(start) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=10`
  );
  if (!response.ok) {
    throw new Error('Unable to fetch');
  }
  const posts = await response.json();
  return posts;
}

// get10Posts(0);

const postsDOM = document.getElementById('posts');

let postCount = 0;
async function updatePosts() {
  loadingSpinner.style.display = 'block';

  try {
    let posts = await get10Posts(postCount);
    posts.forEach((post) => {
      const newPost = document.createElement('div');
      newPost.classList.add('post');
      newPost.innerHTML = `<h2></h2>
          <p></p>
          <span class="count">${post.id}</span>`;
      newPost.querySelector('h2').textContent = post.title;
      newPost.querySelector('p').textContent = post.body;
      postsDOM.appendChild(newPost);
    });
    postCount += 10;
  } catch (err) {
    console.log(err.message);
    retryBtn.style.display = 'block';
  } finally {
    loadingSpinner.style.display = 'none';
  }
}

const sentinelDOM = document.querySelector('.sentinel');
const loadingSpinner = document.querySelector('.loading-spinner');
const enbDiv = document.querySelector('#end');
const retryBtn = document.querySelector('.retry-btn');

retryBtn.addEventListener('click', (event) => {
  updatePosts();
  retryBtn.style.display = 'none';
});

function callback(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      if (postCount < 100) {
        updatePosts();
      } else {
        enbDiv.style.display = 'flex';
        sentinelDOM.style.display = 'none';
      }
    }
  });
}

const options = {
  root: null,
  rootMargin: '0px',
  threshold: 0.4,
};
const observer = new IntersectionObserver(callback, options);
observer.observe(sentinelDOM);
