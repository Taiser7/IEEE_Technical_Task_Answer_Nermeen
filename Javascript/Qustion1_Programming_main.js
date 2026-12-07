function repeatLetters(word, num) {
  if (typeof word !== "string" || typeof num !== "number" || num < 1) {
    throw new Error("invalid input");
  }

  let newWord = "";
  for (let i = 0; i < word.length; i++) {
    newWord += word[i].repeat(num);
  }
  return newWord;
} 
console.log(repeatLetters("Hi",3));
console.log(repeatLetters("AB",2));
