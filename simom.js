let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "blue", "green"]
let started = false;
let level = 0;
let highlevel = 0;
let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");

// step-1
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}


// step-2

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}
// step-3

function checkAns(idx) {
    console.log("curr level :", level);
    // let idx = level-1;
    if (userSeq[idx] == gameSeq[idx]) {
        document.querySelector("body").style.backgroundColor = "green";
        if (userSeq.length == gameSeq.length) {
            setTimeout(function () {
                document.querySelector("body").style.backgroundColor = "rgb(54, 54, 54)";
            }, 500);
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over!<br> <b> your score ${level} </b><br>Press any key to restart.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "rgb(54, 54, 54)";
        }, 500);
        reset();
    }
    if (highlevel < level) {
        highlevel = level;
        h3.innerHTML = `highest score: ${highlevel}`;
    }
}

function btnPress() {
    let btn = this;
    btnFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

let hackbtns = document.querySelector(".hacker");
let hackbtn = document.querySelector("#hackbtn");
hackbtn.addEventListener("click", function () {
    if (hackbtns.value == "hari") {
        highlevel = 999;
        h2.innerText = `level ${highlevel}`;
        h3.innerHTML = `highest score: ${highlevel}`;
        alert("The system was hacked!!!");
        setTimeout(() => {
            alert(`The level has been reached '${highlevel}'`);
        }, 400);
        let h4 = document.querySelector(".hacks");
        h4.innerHTML = "THE SYSTEM WAS HACKED!!!";
    }
});