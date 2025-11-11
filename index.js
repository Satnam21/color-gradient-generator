let button1 = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let copyDiv = document.querySelector(".copycode");
let rgb1 = "#000";
let rgb2 = "#fff";

const hexValues = () => {
  let hexValues = "0123456789abcdef";
  let colors = "#";

  for (let i = 0; i < 6; i++) {
    colors = colors + hexValues[Math.floor(Math.random() * 16)];
  }
  return colors;
};


const handleButton1 = () => {
    rgb1 = hexValues();
    // console.log(rgb1);
    document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
    copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
    button1.innerText = rgb1;
};

const handleButton2 = () => {
    rgb2 = hexValues();
    // console.log(rgb2);
    document.body.style.backgroundImage = `linear-gradient(to right, ${rgb2}, ${rgb2})`;
    copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
    button2.innerText = rgb2 ;
}
 
button1.addEventListener("click", handleButton1);
button2.addEventListener("click", handleButton2);

copyDiv.addEventListener('click', () => {
    navigator.clipboard.writeText(copyDiv.innerText);
})