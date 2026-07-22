let URL = `https://opentdb.com/api.php?amount=10&type=multiple&category=19`;

//------------------------------------------------------------assiging started ----------------------------------------------------------------

let startscreen = document.querySelector("#start-screen");
let quizscreen = document.querySelector("#quiz-screen");
let resultscreen = document.querySelector("#result-screen");
let historyscreen = document.querySelector("#history-screen");

//------------------------------- assigning start screen js -------------------------------

let startbtn = document.querySelector("#start");
let historybtn = document.querySelector("#score-history");

// -------------------------------assigning quiz screen js -------------------------------

//---------------------top row------------------------------
let questioncount = document.querySelector("#question-count");

let currentscore = document.querySelector("#score");
let timer = document.querySelector("#timer");

//------------------question container------------------------

let questiontext = document.querySelector("#question-text");
let option = document.querySelector("#option");

//--------------- next btn ------------------------------
let nextbtn = document.querySelector("#next-btn");

// -------------------------------assigning result screen js -------------------------------

let finalscore = document.querySelector("#final-score");
let playagainbtn = document.querySelector("#play-again");
let homebtn = document.querySelector("#home");

// -------------------------------assigning history screen js -------------------------------

let historylist = document.querySelector("#history");
let clearbtn = document.querySelector("#clear-all");
let homebtnfromhistory = document.querySelector("#home-from-history");

//------------------------------------------------------------assiging completed ----------------------------------------------------------------

let question = [];
let currentindex = 0;
let score = 0;

//-------------------------------------------------------------start screen ----------------------------------------------------------------------------------//
function start() {
  startscreen.hidden = true;
  quizscreen.hidden = false;
}

function scorehistory() {
  startscreen.hidden = true;
  historyscreen.hidden = false;
}

function home() {
  historyscreen.hidden = true;
  quizscreen.hidden = true;
  resultscreen.hidden = true;
  startscreen.hidden = false;
}

startbtn.addEventListener("click", async () => {
  start();
  await data();
 reset();
  showquestion();

});

historybtn.addEventListener("click", () => {
  scorehistory();
  showhistory();
});


function showhistory(){
    historylist.innerHTML ="" 
    let pastattempt =JSON.parse(localStorage.getItem("quizhistory")) ||[]

    if(pastattempt.length===0){
        historylist.innerHTML = `<p>No quizzes played yet</p>`
        return;
    }

    pastattempt.forEach((attempt,index)=>{

        let row = document.createElement("div")

        let text = document.createElement("span")
        text.textContent = `${attempt.date} Score : ${attempt.score}/${attempt.total}`

        let deletbtn = document.createElement("button");
        deletbtn.textContent = "Delete"
        deletbtn.addEventListener("click",()=>{
            deletattempt(index)
        })
        row.append(text);
        row.append(deletbtn);
        historylist.appendChild(row);
    })
}

function deletattempt(index){
    let pastattempt = JSON.parse(localStorage.getItem("quizhistory")) || []
    pastattempt.splice(index,1)
    localStorage.setItem("quizhistory",JSON.stringify(pastattempt));
    showhistory();
}
clearbtn.addEventListener("click",()=>{
    localStorage.removeItem("quizhistory");
    showhistory();
})


//----------------------------------------------------------quiz screen ----------------------------------------------------------------------------/

function decodehtml(str) {
  let div = document.createElement("div");
  div.innerHTML = str;
  return div.textContent;
}

async function data() {
  let response = await fetch(URL);
  let data = await response.json();
  question = data.results;
}

function showquestion() {
  let incodedquestion = question[currentindex].question;
  let decodedquestion = decodehtml(incodedquestion);
  questiontext.innerHTML = decodedquestion;
  questioncount.innerHTML = currentindex + 1;
  showoption();
}

function showoption() {
  option.innerHTML = "";

  let optionlist = [
    ...question[currentindex].incorrect_answers,
    question[currentindex].correct_answer,
  ];

  optionlist.sort(() => Math.random() - 0.5);

  optionlist.forEach((opt, index) => {
    let label = document.createElement("label");
    label.classList.add(`option`);

    let radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = opt;
    radio.id = `option-${index}`;
    let span = document.createElement("span");
    span.innerHTML = decodehtml(opt);

    label.appendChild(radio);
    label.appendChild(span);

    option.appendChild(label);

    radio.addEventListener("click", () => {
      checkanswer(opt);
    });
  });
}

function checkanswer(opt) {
  let allradio = option.querySelectorAll('input[type="radio"]');
  allradio.forEach((radio) => {
    radio.disabled = true;
  });

  let correctanswer = question[currentindex].correct_answer;
  if (correctanswer === opt) {
    console.log("correct answer");
    score++;
    currentscore.innerHTML = score;
  } else {
    console.log("incorrect answer the correct answer is :  ", correctanswer);
  }
}

nextbtn.addEventListener("click", () => {
  currentindex++;
  if (currentindex < question.length) {
    showquestion();
  } else {
    quizscreen.hidden = true;
    resultscreen.hidden = false;
    updatfinalscore();
  }
});

//----------------------------------------------------result-----------------------------------------------------//

function updatfinalscore() {
  finalscore.innerHTML = score;
  saveattempt()
}

playagainbtn.addEventListener("click", () => {
  resultscreen.hidden = true;
  quizscreen.hidden = false;
  reset();
  showquestion();
});

function reset() {
  currentindex = 0;
  score = 0;
  currentscore.innerHTML = 0;
}

homebtn.addEventListener("click", () => {
  home();
  reset();
});


function saveattempt(){

    let attempt = {
        score : score,
        total : question.length,
        date : new Date().toLocaleDateString()
    };
    
    let history = JSON.parse(localStorage.getItem("quizhistory")) || []

    history.push(attempt);
    
    localStorage.setItem("quizhistory",JSON.stringify(history))

}




//-------------------------history ------------------------------------------//
homebtnfromhistory.addEventListener("click", () => {
  home();

});


