/* EXO 1 */

const input = document.querySelector('.input');
const text = document.querySelector('.text');

console.log(document);

input.addEventListener("input", function (event) {
    text.innerHTML = input.value;
});


/* EXO 2 */

const image = document.querySelector('.imageClass');

image.addEventListener("click", function () {
    image.src = "./image-2.jpg";
})

/* EXO 3 */

const container = document.querySelector('.container');

container.addEventListener("click", function () {
    container.classList.toggle("darkBackground");
})
