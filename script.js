const startBtn = document.getElementById("startBtn");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const hintBtn = document.getElementById("hintBtn");
const retryBtn = document.getElementById("retryBtn");

const bgMusic = document.getElementById("bgMusic");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const clickSound = document.getElementById("clickSound");

let player1 = "Pemain 1", player2 = "Pemain 2"; // Ambil dari Pos 1 nanti
let scores = {p1:0, p2:0};
let lives = {p1:3, p2:3};
let hints = {p1:3, p2:3};
let currentPlayer = 1;
let currentQuestion = 0;

const questions = [
  {q:"Kamu menemukan 10 buah strawberry dan menjual seharga Rp2000 per buah. Harga beli Rp1500. Berapa keuntunganmu?", 
   answer:[5000,"Rp5000"], hint:"Untung per buah = jual - beli, kalikan jumlah buah"},
  {q:"Di pos istirahat, 5 botol minuman seharga Rp4000 per botol dijual Rp3500. Berapa kerugianmu?", 
   answer:[2500,"Rp2500"], hint:"Kerugian per botol = beli - jual, kalikan jumlah botol"},
  {q:"Kamu membeli 6 snack bar Rp3000 per batang dan dijual Rp4000. Total untung?", 
   answer:[6000,"Rp6000"], hint:"Untung per snack x jumlah snack"},
  {q:"3 tenda mini Rp150000, 1 rusak dijual Rp100000. Total kerugian?", 
   answer:[50000,"Rp50000"], hint:"Kerugian = beli - jual untuk barang rusak"},
  {q:"Jual 2 cokelat Rp5000 → Rp6000 dan 3 jus Rp4000 → Rp3500. Total untung/rugi?", 
   answer:[500,"Rp500"], hint:"Hitung untung/kerugian masing-masing, lalu jumlahkan"}
];

function playSound(sound){ sound.currentTime=0; sound.play(); }

startBtn.addEventListener("click", ()=>{
  playSound(clickSound);
  document.getElementById("introSlide").classList.add("hidden");
  document.getElementById("quizSlide").classList.remove("hidden");
  bgMusic.play();
  loadQuestion();
});

function loadQuestion(){
  const q = questions[currentQuestion];
  document.getElementById("turnPlayer").textContent = currentPlayer===1?player1:player2;
  document.getElementById("questionText").textContent = q.q;
  document.getElementById("answerInput").value = "";
  document.getElementById("feedback").textContent = "";
  nextBtn.classList.add("hidden");
}

checkBtn.addEventListener("click", ()=>{
  const input = document.getElementById("answerInput").value.replace(/\s|Rp/gi,"");
  const q = questions[currentQuestion];
  const feedback = document.getElementById("feedback");
  if(q.answer.includes(parseInt(input)) || q.answer.includes("Rp"+input)){
    feedback.textContent = "✅ Jawaban benar!";
    feedback.style.color = "green";
    playSound(correctSound);
    if(currentPlayer===1) scores.p1+=10; else scores.p2+=10;
    updateStatus();
    nextBtn.classList.remove("hidden");
  } else {
    feedback.textContent = "❌ Salah!";
    feedback.style.color = "red";
    playSound(wrongSound);
    if(currentPlayer===1){ lives.p1--; if(hints.p1>0) hints.p1--; }
    else{ lives.p2--; if(hints.p2>0) hints.p2--; }
    updateStatus();
  }
});

hintBtn.addEventListener("click", ()=>{
  const q = questions[currentQuestion];
  const player = currentPlayer===1?"p1":"p2";
  if(hints[player]>0){
    alert("💡 Hint: "+q.hint);
    hints[player]--;
    updateStatus();
  } else {
    alert("⚠️ Hint sudah habis!");
  }
});

nextBtn.addEventListener("click", ()=>{
  currentPlayer = currentPlayer===1?2:1;
  currentQuestion++;
  if(currentQuestion<questions.length) loadQuestion();
  else showResult();
});

function updateStatus(){
  document.getElementById("p1Score").textContent = scores.p1;
  document.getElementById("p2Score").textContent = scores.p2;
  document.getElementById("p1Life").textContent = lives.p1;
  document.getElementById("p2Life").textContent = lives.p2;
  document.getElementById("p1Hint").textContent = hints.p1;
  document.getElementById("p2Hint").textContent = hints.p2;
}

function showResult(){
  document.getElementById("quizSlide").classList.add("hidden");
  document.getElementById("resultSlide").classList.remove("hidden");
  let resultText = "";
  if(scores.p1>scores.p2) resultText=`🏆 ${player1} menang! Skor: ${scores.p1}`;
  else if(scores.p2>scores.p1) resultText=`🏆 ${player2} menang! Skor: ${scores.p2}`;
  else resultText="🤝 Seri!";
  document.getElementById("resultText").textContent = resultText;
}

retryBtn.addEventListener("click", ()=>{
  location.reload();
});