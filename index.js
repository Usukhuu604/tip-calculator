let percentaged5 = document.getElementById("five-percentage");
let percentaged10 = document.getElementById("ten-percentage");
let percentaged15 = document.getElementById("fifteen-percentage");
let percentaged25 = document.getElementById("twentyfive-percentage");
let percentaged35 = document.getElementById("thirtyfive-percentage");
let percentaged50 = document.getElementById("fifty-percentage");
let percentaged65 = document.getElementById("sixtyfive-percentage");
let percentaged80 = document.getElementById("eighty-percentage");

let result = document.getElementById("result");

const getBillInput = () => {
  const billInput = Number(document.getElementById("bill-input").value);
  return billInput;
};

percentaged5.addEventListener("click", () => {
  let billInput = getBillInput();
  let tip = billInput * 0.05;
  result.textContent = tip.toFixed(2);
});

percentaged10.addEventListener("click", () => {
  let billInput = getBillInput();
  let tip = billInput * 0.1;
  result.textContent = tip.toFixed(2);
});

percentaged15.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.15;
  result.textContent = tip.toFixed(2);
});

percentaged25.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.25;
  result.textContent = tip.toFixed(2);
});

percentaged35.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.35;
  result.textContent = tip.toFixed(2);
});

percentaged50.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.5;
  result.textContent = tip.toFixed(2);
});

percentaged65.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.65;
  result.textContent = tip.toFixed(2);
});

percentaged80.addEventListener("click", () => {
  const billInput = getBillInput();
  let tip = billInput * 0.8;
  result.textContent = tip.toFixed(2);
});

let reset = document.getElementById("reset-button");
reset.addEventListener("click", () => {
  result.textContent = "0.00";
  document.getElementById("bill-input").value = "";
});
