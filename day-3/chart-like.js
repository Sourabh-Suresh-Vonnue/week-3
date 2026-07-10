const chartLike = document.querySelector('.chart-like');

const dummyDataBars = [
  { barId: 'b1', heightValue: 250 },
  { barId: 'b2', heightValue: 400 },
  { barId: 'b3', heightValue: 150 },
];

/**
 *
 * @param {Array<ResizeObserverEntry>} entries
 */
function changeSize(entries) {
  entries.forEach((entry) => {
    const width = entry.contentRect.width;
    const height = entry.contentRect.height;

    chartLike.innerHTML = '';
    dummyDataBars.forEach((dummyDataBar) => {
      const barDiv = document.createElement('div');
      barDiv.classList.add('bar-chart-bar');
      barDiv.style.width = width / 10 + 'px';
      barDiv.style.height = (dummyDataBar.heightValue / 500) * height + 'px';
      chartLike.appendChild(barDiv);
    });
  });
}

const chartLikeResizeObserver = new ResizeObserver(changeSize);
chartLikeResizeObserver.observe(chartLike);

function tempChangeContainerSize() {
  chartLike.style.width = '700px';
  chartLike.style.height = '700px';
}

// matchMedia
mediaQueryListLT768px = matchMedia('(width < 768px)');

function isLT768px(event) {
  if (event.matches) {
    console.log('viewport crossed 768px');
  }
}
mediaQueryListLT768px.addEventListener('change', isLT768px);
isLT768px(mediaQueryListLT768px);

mediaQueryListGT1024px = matchMedia('(width > 1024px)');

function isGT1024px(event) {
  if (event.matches) {
    console.log('viewport crossed 1024px');
  }
}
mediaQueryListGT1024px.addEventListener('change', isGT1024px);
isGT1024px(mediaQueryListGT1024px);
