// Word Guess — browser version
(() => {
  const WORDS = [
    "python","programming","computer","science","hangman",
    "guitar","doctor","keyboard","internet","sanatan",
    "events","bandish","galaxy","machine","learning"
  ];

  const maxWrong = 6;
  let secret = "";
  let guessed = new Set();
  let wrong = 0;
  let score = 0;
  const wordBox = document.getElementById("wordBox");
  const keyboard = document.getElementById("keyboard");
  const wrongCount = document.getElementById("wrongCount");
  const maxWrongEl = document.getElementById("maxWrong");
  const message = document.getElementById("message");
  const scoreEl = document.getElementById("score");
  const newBtn = document.getElementById("newBtn");
  const hintBtn = document.getElementById("hintBtn");
  const customWordInput = document.getElementById("customWord");
  const addWordBtn = document.getElementById("addWordBtn");

  maxWrongEl.innerText = maxWrong;

  function pickWord(){
    const words = JSON.parse(localStorage.getItem("words") || "null") || WORDS;
    secret = words[Math.floor(Math.random()*words.length)].toLowerCase();
  }

  function resetGame(){
    guessed = new Set();
    wrong = 0;
    wrongCount.innerText = wrong;
    message.innerText = "";
    pickWord();
    renderWord();
    createKeyboard();
  }

  function renderWord(){
    wordBox.innerHTML = "";
    for(const ch of secret){
      const el = document.createElement("div");
      el.className = "letter";
      el.textContent = guessed.has(ch) ? ch : "";
      wordBox.appendChild(el);
    }
  }

  function createKeyboard(){
    keyboard.innerHTML = "";
    const keys = "abcdefghijklmnopqrstuvwxyz".split("");
    for(const k of keys){
      const btn = document.createElement("div");
      btn.className = "key";
      btn.dataset.letter = k;
      btn.innerText = k;
      btn.addEventListener("click", () => handleGuess(k));
      keyboard.appendChild(btn);
    }
    updateKeyboard();
  }

  function updateKeyboard(){
    document.querySelectorAll(".key").forEach(el=>{
      const l = el.dataset.letter;
      el.classList.toggle("disabled", guessed.has(l) || wrong>=maxWrong);
    });
  }

  function handleGuess(letter){
    if(guessed.has(letter) || wrong>=maxWrong) return;
    guessed.add(letter);
    if(secret.includes(letter)){
      renderWord();
      if([...secret].every(ch => guessed.has(ch))){
        score += 1;
        scoreEl.innerText = score;
        message.innerText = "🎉 You won! Click New Word to play again.";
        markAllDisabled();
      }
    } else {
      wrong += 1;
      wrongCount.innerText = wrong;
      if(wrong >= maxWrong){
        message.innerText = `😞 You lost — the word was "${secret}". Click New Word to try again.`;
        revealWord();
        markAllDisabled();
      }
    }
    updateKeyboard();
  }

  function revealWord(){
    wordBox.innerHTML = "";
    for(const ch of secret){
      const el = document.createElement("div");
      el.className = "letter";
      el.textContent = ch;
      wordBox.appendChild(el);
    }
  }

  function markAllDisabled(){
    document.querySelectorAll(".key").forEach(k=>k.classList.add("disabled"));
  }

  // keyboard typing support
  document.addEventListener("keydown", (e) => {
    if(e.key && /^[a-zA-Z]$/.test(e.key)){
      handleGuess(e.key.toLowerCase());
    }
  });

  // Hint: reveal one correct unrevealed letter
  hintBtn.addEventListener("click", () => {
    const unrevealed = [...new Set([...secret].filter(ch => !guessed.has(ch)))];
    if(unrevealed.length === 0) return;
    const pick = unrevealed[Math.floor(Math.random()*unrevealed.length)];
    guessed.add(pick);
    renderWord();
    updateKeyboard();
    if([...secret].every(ch => guessed.has(ch))){
      score += 1;
      scoreEl.innerText = score;
      message.innerText = "🎉 You won! Click New Word to play again.";
      markAllDisabled();
    }
  });

  newBtn.addEventListener("click", resetGame);

  // Add custom word to localStorage list
  addWordBtn.addEventListener("click", addCustomWord);
  customWordInput.addEventListener("keydown", (e)=>{
    if(e.key === "Enter") addCustomWord();
  });

  function addCustomWord(){
    const w = customWordInput.value.trim().toLowerCase();
    if(!w.match(/^[a-z]+$/) || w.length < 2){
      alert("Enter a valid word (letters only, min 2 chars).");
      return;
    }
    const stored = JSON.parse(localStorage.getItem("words") || "null") || WORDS.slice();
    if(!stored.includes(w)) stored.push(w);
    localStorage.setItem("words", JSON.stringify(stored));
    customWordInput.value = "";
    alert(`Added "${w}" to word list.`);
  }

  resetGame();
})();
