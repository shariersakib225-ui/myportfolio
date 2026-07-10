window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {

loader.classList.add("hide");

setTimeout(() => {

loader.remove();

},600);

},1200);

});