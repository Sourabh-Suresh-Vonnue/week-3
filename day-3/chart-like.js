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

if (mediaQueryListLT768px.matches) {
  console.log('viewport crossed 768px');
}

mediaQueryListGT1024px = matchMedia('(width > 1024px)');
if (mediaQueryListGT1024px.matches) {
  console.log('viewport crossed 1024px');
}
