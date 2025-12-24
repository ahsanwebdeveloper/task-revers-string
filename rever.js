
function transformString(input) {
  const reversedWords = input.split(" ").reverse();
  const transformedWords = reversedWords.map(word => {
    if (word.length >= 3) {
      return word[2] + word.slice(0, 2) + word.slice(3);
    } else if (word.length === 2) {
      return word[1] + word[0];
    } else {
      return word;
    }
  });
  return transformedWords.join(" ") + " ";
}
function handlesubmit() {
      const input = document.getElementById("inputString").value;
      const result = transformString(input);
      document.getElementById("output").textContent = result;
    }