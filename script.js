
const movies = [
  { id:1, title:"Qahramonlar So‘ngi", genre:"Action", img:"https://picsum.photos/id/1011/600/400" },
  { id:2, title:"Yurakdagi Sir", genre:"Drama", img:"https://picsum.photos/id/1012/600/400" },
  { id:3, title:"Kulgi Kechasi", genre:"Comedy", img:"https://picsum.photos/id/1015/600/400" },
  { id:4, title:"Sehrli Olis", genre:"Fantasy", img:"https://picsum.photos/id/1016/600/400" },
  { id:5, title:"Chaqmoq Yo‘li", genre:"Action", img:"https://picsum.photos/id/1020/600/400" },

  { id:6, title:"Oila Bahori", genre:"Drama", img:"https://picsum.photos/id/1024/600/400" },
  { id:7, title:"Bilag‘on Kulgi", genre:"Comedy", img:"https://picsum.photos/id/1025/600/400" },
  { id:8, title:"Afsona Tosh", genre:"Fantasy", img:"https://picsum.photos/id/1027/600/400" },
  { id:9, title:"Qizil Iz", genre:"Action", img:"https://picsum.photos/id/1031/600/400" },
  { id:10, title:"Dardli Kunlar", genre:"Drama", img:"https://picsum.photos/id/1033/600/400" },

  { id:11, title:"Komediyachi 11", genre:"Comedy", img:"https://picsum.photos/id/1035/600/400" },
  { id:12, title:"Xayoliy Dunyo", genre:"Fantasy", img:"https://picsum.photos/id/1036/600/400" },
  { id:13, title:"Ziddiyat", genre:"Action", img:"https://picsum.photos/id/1037/600/400" },
  { id:14, title:"So‘nggi Kecha", genre:"Drama", img:"https://picsum.photos/id/1040/600/400" },
  { id:15, title:"Yengil Hazil", genre:"Comedy", img:"https://picsum.photos/id/1041/600/400" },

  { id:16, title:"Chiroq Ostida", genre:"Fantasy", img:"https://picsum.photos/id/1042/600/400" },
  { id:17, title:"Qorong‘u Yo‘l", genre:"Action", img:"https://picsum.photos/id/1043/600/400" },
  { id:18, title:"Sevgi Hikoyasi", genre:"Drama", img:"https://picsum.photos/id/1050/600/400" },
  { id:19, title:"Kichik Yolg‘on", genre:"Comedy", img:"https://picsum.photos/id/1056/600/400" },
  { id:20, title:"O‘rmon Sehrlari", genre:"Fantasy", img:"https://picsum.photos/id/1060/600/400" },

  { id:21, title:"Tezkor Operatsiya", genre:"Action", img:"https://picsum.photos/id/1062/600/400" },
  { id:22, title:"Umid Nuri", genre:"Drama", img:"https://picsum.photos/id/1063/600/400" },
  { id:23, title:"Stand-up Kecha", genre:"Comedy", img:"https://picsum.photos/id/1064/600/400" },
  { id:24, title:"Sehrli Quloqchin", genre:"Fantasy", img:"https://picsum.photos/id/1065/600/400" },
  { id:25, title:"Oxirgi Bahs", genre:"Action", img:"https://picsum.photos/id/1074/600/400" }
];


const carouselItems = [
  { title:"Premyera", subtitle:"Eng yangi filmlar", img:"https://picsum.photos/id/1018/1000/350" },
  { title:"Tavsiya", subtitle:"Sizga yoqishi mumkin", img:"https://picsum.photos/id/1024/1000/350" },
  { title:"Drama haftasi", subtitle:"Hissiyotlar olami", img:"https://picsum.photos/id/1035/1000/350" },
  { title:"Komediya marafoni", subtitle:"Kayfiyatni ko‘taring", img:"https://picsum.photos/id/1050/1000/350" }
];

const sidebar = document.getElementById("sidebar");
const burger = document.getElementById("burger");
const closeSidebar = document.getElementById("closeSidebar");
const genreList = document.getElementById("genreList");
const clearFilterBtn = document.getElementById("clearFilter");
const cardsGrid = document.getElementById("cardsGrid");

const carouselTrack = document.getElementById("carouselTrack");
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");

burger.addEventListener("click", () => {
  sidebar.classList.add("open");
});
closeSidebar.addEventListener("click", () => {
  sidebar.classList.remove("open");
});

function renderGenres() {
  const genres = [...new Set(movies.map(m => m.genre))];
  genreList.innerHTML = "";

  genres.forEach(g => {
    const item = document.createElement("li");
    item.className = "genre-item";
    item.textContent = g;

    item.addEventListener("click", () => {
      filterByGenre(g);
      sidebar.classList.remove("open");
    });

    genreList.appendChild(item);
  });
}

clearFilterBtn.addEventListener("click", () => {
  renderCards();
});

function renderCards(filter = null) {
  cardsGrid.innerHTML = "";

  const list = filter ? movies.filter(m => m.genre === filter) : movies;

  list.forEach(m => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${m.img}" class="poster-img" alt="${m.title}">
      <div class="card-body">
        <div class="title">${m.title}</div>
        <div class="genre">${m.genre}</div>
      </div>
    `;

    cardsGrid.appendChild(card);
  });
}

function filterByGenre(genre) {
  renderCards(genre);
}

function renderCarousel() {
  carouselTrack.innerHTML = "";

  carouselItems.forEach(item => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.style.backgroundImage = `url('${item.img}')`;

    slide.innerHTML = `
      <div class="carousel-text">
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
      </div>
    `;

    carouselTrack.appendChild(slide);
  });
}

carouselPrev.addEventListener("click", () => {
  carouselTrack.scrollBy({ left: -350, behavior: "smooth" });
});

carouselNext.addEventListener("click", () => {
  carouselTrack.scrollBy({ left: 350, behavior: "smooth" });
});

/* ==== AUTOPLAY ==== */
let autoSlide = setInterval(() => {
  carouselTrack.scrollBy({ left: 350, behavior: "smooth" });
}, 4000);

carouselTrack.addEventListener("mouseenter", () => clearInterval(autoSlide));
carouselTrack.addEventListener("mouseleave", () => {
  autoSlide = setInterval(() => {
    carouselTrack.scrollBy({ left: 350, behavior: "smooth" });
  }, 4000);
});

renderGenres();
renderCards();
renderCarousel();
