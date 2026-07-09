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
    countUp(counter, Number(counter.textContent), Number(countUpSection.dataset.countTarget), 2000);
  });
}

function countUp(counter, start, end, duration = 2000) {
  let startTime = null;
  let countTarget = end;

  countUpAnimation = (currentTime) => {
    if (!startTime) startTime = currentTime;
    let elapsedTime = currentTime - startTime;
    let progess = Math.min(elapsedTime / duration, 1);
    let newValue = Math.floor(progess * (countTarget - start) + start);
    counter.textContent = newValue;
    if (progess < 1) {
      requestAnimationFrame(countUpAnimation);
    } else {
      countUpSectionObserver.unobserve(counter.closest('.count-up-section'));
    }
  };
  requestAnimationFrame(countUpAnimation);
}

const countUpSectionObserver = new IntersectionObserver(countUpSectionObserverCallback);
countUpSections.forEach((countUpSection) => {
  countUpSectionObserver.observe(countUpSection);
});
