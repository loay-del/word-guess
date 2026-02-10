// const words = [
//       "journey", "Achieve", "freedom", "discover",
//       "improve", "Balance", "purpose", "explore",
//       "respect", "courage","help","legend","appele","Ass","scam"
//     ];


// function getRandomWord(wordsArray) {
//   const index = Math.floor(Math.random() * wordsArray.length);
//   return wordsArray[index];
// }

// const selectedWord = getRandomWord(words).toLowerCase();
// console.log(selectedWord)
// const numOfLetters = selectedWord.length;
// let currentTry =1
// let numOfTries=5;
// let numOfHints=2

// const messageArea=document.querySelector('.message')

// const hints=document.querySelector('.hint span')
// hints.innerHTML=numOfHints
// let hintBtn=document.querySelector('.hint')
// hintBtn.addEventListener("click",getHint)




// function generateInputs(){
//     const inputsContainer= document.querySelector('.inputs')

//     for(let i=1; i <= numOfTries ;i++){
//         const tryDiv=document.createElement("div");
//         tryDiv.classList.add("tries",`try-${i}`);
//         tryDiv.innerHTML=`<span>Try ${i} :</span>`;
//         if(i!==1)tryDiv.classList.add("disable")
        
//         for(let j=1 ;j<=numOfLetters;j++){
//             const input=document.createElement("input")
//             input.type="text"
//             input.id=`guess-${i}-letter-${j}`
//             input.setAttribute('maxlength','1')
//             tryDiv.appendChild(input)
//         }

//         inputsContainer.appendChild(tryDiv);
//     }  
//     inputsContainer.children[0].children[1].focus()
//     const disableIputs=document.querySelectorAll('.disable input')
//     disableIputs.forEach((input) => input.disabled=true);

//     const inputs=document.querySelectorAll('.game .inputs input')
//     inputs.forEach((input,index) => {
//         input.addEventListener('input',function(e){

//             this.value=this.value.toUpperCase();
            
//             const nextInput=inputs[index+1]
//             if(nextInput) nextInput.focus()
            
//         })
//         input.addEventListener('keydown',function(e){

//             const currentIndex=Array.from(inputs).indexOf(e.target)
//             // console.log(e)
//             if (e.key === "Backspace") {
//             e.preventDefault()
//             if (inputs[currentIndex].value === "" && currentIndex > 0) {
//             inputs[currentIndex - 1].focus();
//             } else {
//             inputs[currentIndex].value = "";
//             }
// }

//             if(e.key=='ArrowRight'){
//                 let nextIndex=currentIndex+1
//                 if(nextIndex<inputs.length){
//                     inputs[nextIndex].focus()
//                     // console.log(nextIndex)
//                 }
//                 // if(nextIndex==5)console.log('one')   
//             }
//             if(e.key=='ArrowLeft'){
//                 const prevIndex=currentIndex-1
//                 if(prevIndex>=0)inputs[prevIndex].focus()
//             }
            
//         })
//     });    

// }
// const checkBtn=document.querySelector('.controle .check')
// checkBtn.addEventListener('click',hanndelGuess)
// function hanndelGuess(){
// let successGuess=true
// for (let i = 1; i <= numOfLetters; i++) {
//    const inputField=document.querySelector(`#guess-${currentTry}-letter-${i}`)
//    const letter = inputField.value.toLowerCase();
//    const acctualLetter = selectedWord[i-1];
//    if(letter==acctualLetter){
//     console.log(inputField.value)
//     inputField.classList.add('true-place')
//    }
//    else if(selectedWord.includes(letter) && letter !==''){
//     inputField.classList.add('false-place')
//     successGuess=false;
//    }
//    else{
//     inputField.classList.add('false-letter')
//     successGuess=false;    
//    }

// }
// if (successGuess) {
//     messageArea.innerHTML=`you get the word <br> <span>${selectedWord}</span>`
//     messageArea.classList.remove('unsuccess')
//     let alltries=document.querySelectorAll(".inputs > div")
//     alltries.forEach((tryDiv)=> tryDiv.classList.add('disable'))
//     checkBtn.disabled=true
// }
// else{
    
//     messageArea.classList.add('unsuccess')
//     document.querySelector(`.try-${currentTry}`).classList.add('disable')
//     const currentTryInput=document.querySelectorAll(`.try-${currentTry} input`)
//     currentTryInput.forEach((input)=>input.disabled=true)
    
//     currentTry++;
    
//     const nextTryInput=document.querySelectorAll(`.try-${currentTry} input`)
//     nextTryInput.forEach((input)=>input.disabled=false)
//     const el=document.querySelector(`.try-${currentTry}`)
//     if(el){
//     document.querySelector(`.try-${currentTry}`).classList.remove('disable')
//     el.children[1].focus()
//     }
//     else{
//         checkBtn.disabled=true;
//         messageArea.innerHTML=` كسمك غلط <br> <span>${selectedWord}</span>`
//     }
    
//     // enableNextTry(currentTry)
// }
// }
// // function enableNextTry(tryNumber){
// //     const elements=Array.from (document.querySelectorAll('.tries'))
// //     
// //     for (let i = 0; i < elements.length; i++) {
// //         if (i === tryNumber - 1) {
// //             elements[i].classList.remove('disable'); 
// //             const nextInputs = elements[i].querySelectorAll('input');
// //             nextInputs.forEach(input => input.disabled = false);
// //             nextInputs[0].focus();
// //             break;
// //         }
// //     }
// //     //دا صح بس ممكن نعملها ف ال else علطول

// // }
// function getHint(){
//     if(numOfHints>0){
//     numOfHints--;
//     hints.innerHTML=numOfHints
// }
// if(numOfHints==0){
//     hintBtn.disabled=true
// }
// const enableInputs=Array.from(document.querySelectorAll(`.try-${currentTry} input:not([disabled])`))
// const emptyEnableInputs=enableInputs.filter((input)=>input.value=="")
// // console.log(emptyEnableInputs)
// if(emptyEnableInputs.length>0)
// {
//     const randomIdex=Math.floor(Math.random()*emptyEnableInputs.length);
//     const randomInput=emptyEnableInputs[randomIdex];
//     // const indexToFill=enableInputs.indexOf(randomInput);
//     const letterIndex =Number(randomInput.id.split("-").pop()) - 1;
//     console.log(randomIdex,randomInput,letterIndex)
//     if(letterIndex!==-1){
//     randomInput.value=selectedWord[letterIndex].toUpperCase()
//     randomInput.disabled = true;
//     randomInput.classList.add("true-place");
//     }
// }
// }

// window.onload=function(){
//     generateInputs();

// }
const nameUser=document.getElementById('name');
const passwordUser=document.getElementById('password')
const mainBtn=document.getElementById('mainBtn')
const layer=document.querySelector('.layer')
const restartBtn=document.getElementById('restart')
const messageArea=document.querySelector('#resultMessage')
// const messageToEnter=document.getElementById('messageToEnter')



let wins=Number(localStorage.getItem('wins'))||0;
let streak=Number(localStorage.getItem('streak'))||0;




mainBtn.addEventListener("click",hiddenLayer)
function hiddenLayer(){
if(!nameUser.checkValidity()){
// messageToEnter.innerHTML='please enter your name and password'
nameUser.reportValidity();
return;
}
if(!passwordUser.checkValidity()){
// messageToEnter.innerHTML='please enter your name and password'
passwordUser.reportValidity();
return;
}
layer.classList.add('hidden-layer')
localStorage.setItem('gameStarted','true')
localStorage.setItem('userName',nameUser.value)
}
    if(localStorage.getItem('gameStarted')=='true'){
        layer.classList.add('hidden-layer')
    }
    else{
      layer.classList.remove('hidden-layer')  
    }


const words = [
      "journey", "Achieve", "freedom", "discover",
      "improve", "Balance", "purpose", "explore",
      "respect", "courage","help","legend","appele","Ass","scam","framework","algorithm","developer","debugging",
  "component","condition","iteration","responsive","validation",
  "persistent","encryption","performance","animation",
  "simulation","generation","complexity","architecture","dependency",
  ,"banana","orange","planet","silver","golden","random","filter",
  "object","string","number","coding","gaming","button","window",
  "border","player","result","memory","screen","mobile","laptop",
  "signal","bridge","castle","dragon","forest","rocket","energy",
  "future","system","method","visual","status","process","network"
];

function getRandomWord(wordsArray) {
  const index = Math.floor(Math.random() * wordsArray.length);
  return wordsArray[index];
}

let selectedWord = getRandomWord(words).toLowerCase();
console.log(selectedWord)
let numOfLetters = selectedWord.length;
let currentTry =1
let numOfTries=5;
let numOfHints=2


const hints=document.querySelector('.hint span')
hints.innerHTML=numOfHints
if(selectedWord.length<5){
        numOfHints=1;
        hints.innerHTML=numOfHints;
}
let hintBtn=document.querySelector('.hint')
hintBtn.addEventListener("click",getHint)

function generateInputs(){
    const inputsContainer= document.querySelector('.inputs')
    if(numOfLetters>8){
        document.querySelector('.inputs').classList.add('larg-word')
    }
    if(numOfLetters>9){
        document.querySelector('.inputs').classList.add('very-larg-word')
    }
    for(let i=1; i <= numOfTries ;i++){
        const tryDiv=document.createElement("div");
        tryDiv.classList.add("tries",`try-${i}`);
        tryDiv.innerHTML=`<span>Try ${i} :</span>`;
        if(i!==1)tryDiv.classList.add("disable")
        
        for(let j=1 ;j<=numOfLetters;j++){
            const input=document.createElement("input")
            input.type="text"
            input.id=`guess-${i}-letter-${j}`
            input.setAttribute('maxlength','1')
            tryDiv.appendChild(input)
        }

        inputsContainer.appendChild(tryDiv);
    }  
    inputsContainer.children[0].children[1].focus()
    const disableIputs=document.querySelectorAll('.disable input')
    disableIputs.forEach((input) => input.disabled=true);

    const inputs=document.querySelectorAll('.game .inputs input')
    inputs.forEach((input,index) => {
        input.addEventListener('input',function(e){

            this.value=this.value.toUpperCase();
            
            const nextInput=inputs[index+1]
            if(nextInput) nextInput.focus()
            
        })
        input.addEventListener('keydown',function(e){

            const currentIndex=Array.from(inputs).indexOf(e.target)
            if (e.key === "Backspace") {
                e.preventDefault()
                if (inputs[currentIndex].value === "" && currentIndex > 0) {
                    inputs[currentIndex - 1].focus();
                } else {
                    inputs[currentIndex].value = "";
                }
            }

            if(e.key=='ArrowRight'){
                let nextIndex=currentIndex+1
                if(nextIndex<inputs.length){
                    inputs[nextIndex].focus()
                }
            }
            if(e.key=='ArrowLeft'){
                const prevIndex=currentIndex-1
                if(prevIndex>=0)inputs[prevIndex].focus()
            }
            
        })
    });    

}


function enableTry(tryNumber){
    const tryDiv = document.querySelector(`.try-${tryNumber}`);
    if(tryDiv){
        tryDiv.classList.remove("disable");
        const inputs = tryDiv.querySelectorAll("input");
        inputs.forEach(input => input.disabled = false);
        inputs[0].focus();
    }
    
}


const checkBtn=document.querySelector('.controle .check')
checkBtn.addEventListener('click',hanndelGuess)

function hanndelGuess(){
    let successGuess=true
    const currentInputs = document.querySelectorAll(`.try-${currentTry} input`);
    const savedName=localStorage.getItem('userName')
    // خزن الحروف الصح
    const correctLetters = [];

    for (let i = 1; i <= numOfLetters; i++) {
        const inputField=document.querySelector(`#guess-${currentTry}-letter-${i}`)
        const letter = inputField.value.toLowerCase();
        const acctualLetter = selectedWord[i-1];

        if(letter==acctualLetter){
            inputField.classList.add('true-place')
            correctLetters[i-1] = inputField.value.toUpperCase();
        }
        else if(selectedWord.includes(letter) && letter !==''){
            inputField.classList.add('false-place')
            successGuess=false;
            correctLetters[i-1] = '';
        }
        else{
            inputField.classList.add('false-letter')
            successGuess=false;    
            correctLetters[i-1] = '';
        }
    }

    if (successGuess) {
        handleWin();
        // messageArea.innerHTML=`you get the word <br> <span>${selectedWord}</span>`
        // messageArea.classList.remove('unsuccess')
        // let alltries=document.querySelectorAll(".inputs > div")
        // alltries.forEach((tryDiv)=> tryDiv.classList.add('disable'))
        // checkBtn.disabled=true
    }
    else{
        messageArea.innerHTML=`Wrong guess, try again`
        messageArea.classList.add('unsuccess')
        document.querySelector(`.try-${currentTry}`).classList.add('disable')
        currentInputs.forEach((input)=>input.disabled=true)

        currentTry++;

        const nextTryInputs=Array.from(document.querySelectorAll(`.try-${currentTry} input`))
        nextTryInputs.forEach((input, idx)=>{
            input.disabled=false
            // حط الحروف الصح اللي اتخدت من المحاولة السابقة
            input.value = correctLetters[idx] || '';
            if(correctLetters[idx]) {
                input.classList.add("true-place"); // اللون الأخضر
         }
           else {
                input.classList.remove("true-place"); // تأكد انه فاضي لو مش صح
            }
        });

        const el=document.querySelector(`.try-${currentTry}`)
        if(el){
            el.classList.remove('disable')
            // فوكس على أول input فاضي
            const firstEmpty = nextTryInputs.find(input => input.value === "");
            if(firstEmpty) firstEmpty.focus();
        }
        else{
            handleLose(savedName)
            // checkBtn.disabled=true;
            // hintBtn.disabled=true;
            // messageArea.innerHTML=` يبن العبيطة غلط ${savedName} <br> <span>${selectedWord.toUpperCase()}</span>`
        }
    }
}

function getHint(){

    if(numOfHints>0){
        numOfHints--;
        hints.innerHTML=numOfHints
    }
    if(numOfHints==0){
        hintBtn.disabled=true
    }

    const enableInputs=Array.from(document.querySelectorAll(`.try-${currentTry} input:not([disabled])`))
    const emptyEnableInputs=enableInputs.filter((input)=>input.value=="")
    if(emptyEnableInputs.length>0)
    {
        const randomIndex=Math.floor(Math.random()*emptyEnableInputs.length);
        const randomInput=emptyEnableInputs[randomIndex];
        const letterIndex =Number(randomInput.id.split("-").pop()) - 1;

        randomInput.value=selectedWord[letterIndex].toUpperCase()
        randomInput.disabled = true;
        randomInput.classList.add("true-place");
    }
}
// Game result handling
function handleWin(){
    wins++;
    streak++;
    localStorage.setItem("wins", wins);
    localStorage.setItem("streak", streak);
    messageArea.innerHTML=`you get the word <br> <span>${selectedWord}</span>`
     messageArea.classList.remove('unsuccess')
     let alltries=document.querySelectorAll(".inputs > div")
     alltries.forEach((tryDiv)=> tryDiv.classList.add('disable'))
     checkBtn.disabled=true

    showResult(`🎉 You Win!`);
}

function handleLose(user){
    streak = 0;
    localStorage.setItem("streak", streak);
     checkBtn.disabled=true;
     hintBtn.disabled=true;
    //  messageArea.innerHTML=` يبن العبيطة غلط ${user} <br> <span>${selectedWord.toUpperCase()}</span>`

    showResult(`😢 Game Over ${user} <br> Correct Word: <span>${selectedWord.toUpperCase()}</span>`);
}

function showResult(message){
    resultMessage.innerHTML = message;
    winsCount.textContent = wins;
    streakCount.textContent = streak;
    gameResult.classList.remove("hidden");
}

// Play Again
playAgainBtn.addEventListener("click",()=>{
    gameResult.classList.add("hidden");
    resetGame();
})

function resetGame(){
    // اختر كلمة جديدة
    selectedWord = getRandomWord(words).toLowerCase();
    console.log(selectedWord)
    numOfLetters = selectedWord.length;  // عدل عدد الحروف
    currentTry = 1;
    numOfHints = 2;
    hints.textContent = numOfHints;

    checkBtn.disabled=false;
    hintBtn.disabled = false;
    messageArea.innerHTML = "";

    // مسح كل الـ tries القديمة
    const inputsContainer = document.querySelector(".inputs");
    inputsContainer.innerHTML = "";

    // إعادة إنشاء الـ inputs للكلمة الجديدة
    generateInputs();

    // تفعيل أول try
    enableTry(currentTry);
}




restartBtn.addEventListener('click',()=>{
    localStorage.removeItem('gameStarted');
    location.reload();
})
window.onload=function(){

    generateInputs();
    

}
