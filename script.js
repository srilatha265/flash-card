const flashcards = [

{
    question: "What is HTML?",
    answer: "HTML is used to create webpages."
},

{
    question: "What is CSS?",
    answer: "CSS is used for styling webpages."
},

{
    question: "What is JavaScript?",
    answer: "JavaScript adds functionality to webpages."
},

{
    question: "What is GitHub?",
    answer: "GitHub is used to store and manage code."
}

];

let currentCard = 0;

const card = document.getElementById("card");

const question = document.getElementById("question");

function showAnswer(){

    card.classList.add("flip");

    setTimeout(() => {

        question.innerText =
            flashcards[currentCard].answer;

    }, 300);
}

function nextQuestion(){

    currentCard++;

    if(currentCard >= flashcards.length){
        currentCard = 0;
    }

    card.classList.remove("flip");

    question.innerText =
        flashcards[currentCard].question;
}