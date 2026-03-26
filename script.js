const slides = [
  {
    city: "Rostov-on-Don LCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon Request",
    image: "./img/r-o-d-admiral.jpeg"
  },

  {
    city: "Sochi Thieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon Request",
    image: "./img/sochi-thieves.jpeg"
  },

  {
    city: "Rostov-on-Don Patriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon Request",
    image: "./img/r-o-d-patronic.jpeg"
  }
];

const image = document.querySelector("#sliderImage");

const city = document.querySelector(".city");
const area = document.querySelector(".area");
const time = document.querySelector(".time");
const cost = document.querySelector(".cost");

const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

const options = document.querySelectorAll(".slider-option");
const dots = document.querySelectorAll(".dot");

let index = 0;

function renderSlide() {

  const slide = slides[index];

  image.src = slide.image;

  city.textContent = slide.city;
  area.textContent = slide.area;
  time.textContent = slide.time;
  cost.textContent = slide.cost;

  options.forEach(o => o.classList.remove("slider-option--colored"));
  dots.forEach(d => d.classList.remove("active"));

  options[index].classList.add("slider-option--colored");
  dots[index].classList.add("active");

}

next.addEventListener("click", () => {

  index = (index + 1) % slides.length;
  renderSlide();

});

prev.addEventListener("click", () => {

  index = (index - 1 + slides.length) % slides.length;
  renderSlide();

});

options.forEach((option, i) => {

  option.addEventListener("click", () => {

    index = i;
    renderSlide();

  });

});

dots.forEach((dot, i) => {

  dot.addEventListener("click", () => {

    index = i;
    renderSlide();

  });

});

renderSlide();