function entryAnimation(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const article = entry.target;
      article.classList.add('visible');
    } else {
      const article = entry.target;
      article.classList.remove('visible');
    }
  });
}

// const options = {
//   root: null,
//   rootMargin: '0px',
//   threshold: 0.1,
// };

const observer = new IntersectionObserver(entryAnimation);
let blogArticles = document.querySelectorAll('#blogs article');
blogArticles.forEach((article) => observer.observe(article));

// reading progress
function readingProgress(event) {
  requestAnimationFrame(readingProgressUpdate);
}
function readingProgressUpdate() {
  const progressBar = document.querySelector('.progress-bar');

  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  const scrollPercent = (scrollY / docHeight) * 100;
  progressBar.style.width = `${scrollPercent}%`;
}

window.addEventListener('scroll', readingProgress);

// back-to-top
const backToTopBtn = document.getElementById('back-to-top');

backToTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

function backToTop(event) {
  const scrollY = window.scrollY;

  if (scrollY > 300) {
    backToTopBtn.style.display = 'block';
  } else {
    backToTopBtn.style.display = '';
  }
}

window.addEventListener('scroll', backToTop);
