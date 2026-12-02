// selection methods
let name = document.getElementById("name");
console.log(name, name.innerHTML);

let cardClass = document.getElementsByClassName("card");
console.log(cardClass, cardClass[0]);

let sectionTags = document.getElementsByTagName("section");
console.log(sectionTags, sectionTags[0]);

let h3QuerySelector = document.querySelector("h3");
console.log(h3QuerySelector, h3QuerySelector.innerHTML);

let h3QuerySelectorAll = document.querySelectorAll("h3");
console.log(h3QuerySelectorAll, h3QuerySelectorAll[0]);

// DOM traversal
let aboutSect = document.getElementById("about");
console.log("Element:", aboutSect);

let aboutSectPararent = aboutSect.parentElement;
console.log("Parent:", aboutSectPararent);

let aboutSectFirstChild = aboutSect.firstElementChild;
console.log("First Child:", aboutSectFirstChild);

let aboutSectLastChild = aboutSect.lastElementChild;
console.log("Last Child:", aboutSectLastChild);

let aboutSectNextSibling = aboutSect.nextElementSibling;
console.log("Next Sibling:", aboutSectNextSibling);

// cards
function addCard(title, body, imageUrl) {
  const card = document.createElement("article");
  card.className = "card";

  const titleEle = document.createElement("h3");
  titleEle.textContent = title;
  const bodyEle = document.createElement("p");
  bodyEle.textContent = body;
  const imageEle = document.createElement("img");
  imageEle.src = imageUrl;

  card.appendChild(titleEle);
  card.appendChild(bodyEle);
  card.appendChild(imageEle);

  const projectsSec = document.getElementById("projects");

  const lastCardId = projectsSec.lastElementChild.id;
  card.id = "card-" + (Number(lastCardId.at(-1)) + 1);

  projectsSec.appendChild(card);
  console.log("Added a card.");
}
addCard(
  "Project4: Lorem",
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad ullam facilis eos neque nostrum animi doloribus quia corporis debitis, natus sit dolore perspiciatis minus voluptates qui, placeat quod ducimus? Commodi!",
  "https://picsum.photos/id/21/200/200",
);

function removeCard(id) {
  const card = document.getElementById(id);
  card.remove();
  console.log("Removed a card.");
}
// removeCard("card-3")

function clearAllCards() {
  const cards = document.getElementsByClassName("card");
  const cardsArr = Array.from(cards);
  cardsArr.forEach((element) => {
    element.remove();
  });
  console.log("All cards removed.");
}
// clearAllCards();
