function countWords() {
  let textValue = document.getElementById("text").value;
  let count = textValue.split(" ").length-1;
  document.getElementById("result").textContent = count + " words";
}
