



const link = document.querySelector("#palette");
const button = document.querySelector("#theme");

button.addEventListener("click", function () {
  const dark = link.getAttribute("href") === "dark.css";
  link.setAttribute("href", dark ? "light.css" : "dark.css");

  button.textContent = dark ? "Dark Mode" : "Light Mode";

});


const type = document.querySelector("#type");
const readingButton = document.querySelector("#reading-toggle");

readingButton.addEventListener("click", function () {
  const readingMode = type.getAttribute("href") === "reading.css";

  type.setAttribute("href", readingMode ? "type.css" : "reading.css");
})

const filter = document.querySelector(".project-filter");
const projects = document.querySelectorAll(".project");

filter.addEventListener("change", function () {
  const chosen = [];

  filter.querySelectorAll("input:checked").forEach(function (box) {
    chosen.push(box.value);
  }); 

  projects.forEach(function (project) {
    const show = chosen.length === 0 || chosen.includes("all") || chosen.includes(project.dataset.category);

    project.hidden = !show;
   });

  });
