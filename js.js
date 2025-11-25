// Dados do carrossel
const carouselImages = [
 
];


let currentIndex = 0;


const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicators');


// Criar slides
carouselImages.forEach((src, index) => {
 const slide = document.createElement('img');
 slide.src = src;
 slide.alt = `Destaques ${index + 1}`;
 carousel.appendChild(slide);
});


// Criar indicadores
carouselImages.forEach((_, index) => {
 const dot = document.createElement('div');
 dot.classList.add('indicator');
 if (index === 0) dot.classList.add('active');
 dot.addEventListener('click', () => goToSlide(index));
 indicatorsContainer.appendChild(dot);
});


function updateCarousel() {
 carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
 document.querySelectorAll('.indicator').forEach((dot, i) => {
   dot.classList.toggle('active', i === currentIndex);
 });
}


function goToSlide(index) {
 currentIndex = index;
 updateCarousel();
}


function nextSlide() {
 currentIndex = (currentIndex + 1) % carouselImages.length;
 updateCarousel();
}


function prevSlide() {
 currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
 updateCarousel();
}


nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);
setInterval(nextSlide, 5000);


// Botão voltar ao topo
const backToTopButton = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
 if (window.scrollY > 300) {
   backToTopButton.classList.add('show');
 } else {
   backToTopButton.classList.remove('show');
 }
});
backToTopButton.addEventListener('click', () => {
 window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Jogo da memória
document.addEventListener('DOMContentLoaded', () => {
  //list all card options
  const cardArray = [
    {
      name: 'fries',
      img: 'images/fries.png'
    },
    {
      name: 'cheeseburger',
      img: 'images/cheeseburger.png'
    },
    {
      name: 'ice-cream',
      img: 'images/ice-cream.png'
    },
    {
      name: 'pizza',
      img: 'images/pizza.png'
    },
    {
      name: 'milkshake',
      img: 'images/milkshake.png'
    },
    {
      name: 'hotdog',
      img: 'images/hotdog.png'
    },
    {
      name: 'fries',
      img: 'images/fries.png'
    },
    {
      name: 'cheeseburger',
      img: 'images/cheeseburger.png'
    },
    {
      name: 'ice-cream',
      img: 'images/ice-cream.png'
    },
    {
      name: 'pizza',
      img: 'images/pizza.png'
    },
    {
      name: 'milkshake',
      img: 'images/milkshake.png'
    },
    {
      name: 'hotdog',
      img: 'images/hotdog.png'
    }
  ]

  cardArray.sort(() => 0.5 - Math.random())

  const grid = document.querySelector('.grid')
  const resultDisplay = document.querySelector('#result')
  let cardsChosen = []
  let cardsChosenId = []
  let cardsWon = []

  //create your board
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', 'images/blank.png')
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      grid.appendChild(card)
    }
  }

  //check for matches
  function checkForMatch() {
    const cards = document.querySelectorAll('img')
    const optionOneId = cardsChosenId[0]
    const optionTwoId = cardsChosenId[1]
    
    if(optionOneId == optionTwoId) {
      cards[optionOneId].setAttribute('src', 'images/blank.png')
      cards[optionTwoId].setAttribute('src', 'images/blank.png')
      alert('You have clicked the same image!')
    }
    else if (cardsChosen[0] === cardsChosen[1]) {
      alert('You found a match')
      cards[optionOneId].setAttribute('src', 'images/white.png')
      cards[optionTwoId].setAttribute('src', 'images/white.png')
      cards[optionOneId].removeEventListener('click', flipCard)
      cards[optionTwoId].removeEventListener('click', flipCard)
      cardsWon.push(cardsChosen)
    } else {
      cards[optionOneId].setAttribute('src', 'images/blank.png')
      cards[optionTwoId].setAttribute('src', 'images/blank.png')
      alert('Sorry, try again')
    }
    cardsChosen = []
    cardsChosenId = []
    resultDisplay.textContent = cardsWon.length
    if  (cardsWon.length === cardArray.length/2) {
      resultDisplay.textContent = 'Congratulations! You found them all!'
    }
  }

  //flip your card
  function flipCard() {
    let cardId = this.getAttribute('data-id')
    cardsChosen.push(cardArray[cardId].name)
    cardsChosenId.push(cardId)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsChosen.length ===2) {
      setTimeout(checkForMatch, 500)
    }
  }

  createBoard()
})
