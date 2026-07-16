const countUpSections = document.querySelectorAll('.count-up-section');

/**
 *
 * @param {Array<IntersectionObserverEntry>} entries
 */
function countUpSectionObserverCallback(entries) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    console.log(entry.target);

    const countUpSection = entry.target;
    const counter = countUpSection.querySelector('.count');
    const startCount = Number(counter.textContent);
    const endCount = Number(countUpSection.dataset.countTarget);
    const countingDuration = ((endCount - startCount) / endCount) * 2000;
    countUp(counter, startCount, endCount, countingDuration);
  });
}

function countUp(counter, start, end, duration = 2000) {
  let startTime = null;
  let countTarget = end;

  countUpAnimation = (currentTime) => {
    if (!startTime) startTime = currentTime;
    let elapsedTime = currentTime - startTime;
    let progess = Math.min(elapsedTime / duration, 1);
    let easeProgress = easeOutCubic(progess);
    let newValue = Math.floor(easeProgress * (countTarget - start) + start);
    counter.textContent = newValue;
    if (progess < 1) {
      requestAnimationFrame(countUpAnimation);
    } else {
      countUpSectionObserver.unobserve(counter.closest('.count-up-section'));
    }
  };
  requestAnimationFrame(countUpAnimation);
}

const countUpSectionObserver = new IntersectionObserver(countUpSectionObserverCallback, {
  threshold: 0.1,
});
countUpSections.forEach((countUpSection) => {
  countUpSectionObserver.observe(countUpSection);
});

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

const progressBar = document.querySelector('.progress-bar');
const uploadBtn = document.querySelector('#upload-btn');

function uploadProgressUpdate() {
  const duration = 10000;
  let start = null;

  function step(current) {
    if (!start) start = current;
    const elapsed = current - start;
    const progress = Math.min(elapsed / duration, 1);
    const uploadPercent = progress * 100;
    progressBar.style.width = `${uploadPercent}%`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }
  setTimeout(() => requestAnimationFrame(step), 100);
}

uploadBtn.addEventListener('click', uploadProgressUpdate);
