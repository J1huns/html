
let computerNumber = 53;
let nGuesses = 0;

let WORD_LIST =  ["obdurate", "verisimilitude", "defenestrate", "obsequious", "dissonant", 
	"today", "idempotent"];
	let MAX_GUESSES = 6;

	let guesses= "";
	let guessCount = MAX_GUESSES;
	let word;


	function calc() {

		let x = parseInt(document.getElementById("x").value);
		let y = parseInt(document.getElementById("y").value);
		let sum;
		sum = x + y;
		document.getElementById("sum").value = sum;
	}


	function numGuess() {
		let result="";
		let number = parseInt(document.getElementById("user").value);
		nGuesses++;

		if (number == computerNumber) result = "성공입니다.";
		else if(number < computerNumber) result = "낮습니다.";
		else result = "높습니다.";

		document.getElementById("result").value = result;
		document.getElementById("guesses").value = nGuesses;

	}

	function replay() {
		nGuesses = 0;
		computerNumber = Math.floor(Math.random() * 100) + 1;
		document.getElementById("user").value = "";
		document.getElementById("guesses").value = "";
		document.getElementById("result").value = "";

	}

	function setCTime() {

		let now = new Date();
		let s = "";

		if (now.getMonth() == 0) s = "January";
		else if (now.getMonth() == 1) s = "February";
		else if (now.getMonth() == 2) s = "March";
		else if (now.getMonth() == 3) s = "April";
		else if (now.getMonth() == 4) s = "May";
		else if (now.getMonth() == 5) s = "June";
		else if (now.getMonth() == 6) s = "July";
		else if (now.getMonth() == 7) s = "August";
		else if (now.getMonth() == 8) s = "September";
		else if (now.getMonth() == 9) s = "October";
		else if (now.getMonth() == 10) s = "November";
		else if (now.getMonth() == 11) s = "December";


		let date = now.getDate();
		let hour = now.getHours();

		let minute = now.getMinutes()


		let second = now.getSeconds();

		let nowTime = s + "." + date + " " 
		+ hour + ":" + minute + ":" + second;

		document.getElementById("ctime").innerHTML = nowTime;
		setTimeout(setCTime, 1000);

	}

	window.onload = setCTime;

	function showWordList() {

		
		WORD_LIST.join(" ");
		document.getElementById("wordList").innerHTML = WORD_LIST.join(", ");

	}

	function addWord() {
		WLen = WORD_LIST.length;


		let newWord = prompt("새로 추가할 단어를 입력하세요: ");
		for(let i = 0; i < WLen; i++ ){

			if (WORD_LIST[i] == newWord) {
				alert("이미 존재합니다.");
				!isAdd;
				return 0;
			}
		}

		WORD_LIST.push(newWord);
		

		showWordList();
	}

	function sortWord() {

		WORD_LIST.sort();
		showWordList();
	}


	function shuffleWord() {

		for(let i = WORD_LIST.length - 1; i > 0; i--){
			let j = Math.floor(Math.random() * (i+1));
			let k = WORD_LIST[i];
			WORD_LIST[i] = WORD_LIST[j];
			WORD_LIST[j] = k;
		}

		
		showWordList();

	}

	function newGame(){

		let randomIndex=parseInt(Math.random() * WORD_LIST.length);
		word = WORD_LIST[randomIndex];
		guessCount=MAX_GUESSES;
		guesses ="";
		document.getElementById("hguess").value="";
		document.getElementById("guessbutton").disabled=false;
		
		updatePage();


	}

	function guessLetter(){


		let letter = document.getElementById("hguess").value;
		

		if(guesses.indexOf(letter) >= 0){
			return 0;
		}


		guesses += letter;
		if(word.indexOf(letter)<0) {
			guessCount--;
		}


		updatePage();


	}

function updatePage(){
    let clueString = "";

    for (let i = 0; i < word.length; i++) {
        if (guesses.indexOf(word.charAt(i)) >= 0) {
            clueString += word.charAt(i) + " ";
        } else {
            clueString += "_ ";
        }
    }

    let clue = document.getElementById("clue");
    clue.innerHTML = clueString;

    let guessArea = document.getElementById("guessstr");
    let image = document.getElementById("hangmanpic");
    image.src = `hangman${guessCount}.gif`;

    if (guessCount == 0) {
        guessArea.innerHTML = "you lose";
    }
    else if (clueString.indexOf("_") < 0) {
        guessArea.innerHTML = "you win";
    }
    else {
        guessArea.innerHTML = `Guesses: ${guesses}`;
    }
    
}

