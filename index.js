let homeScore = 0

let guestScore = 0

let homeEl = document.getElementById("home-score")

let guestEl = document.getElementById("guest-score")

function updateLeader(){

    homeEl.style.boxShadow =
    `inset 0px 0px 15px rgba(255,0,60,0.15),
     0px 8px 20px rgba(0,0,0,0.35)`

    guestEl.style.boxShadow =
    `inset 0px 0px 15px rgba(255,0,60,0.15),
     0px 8px 20px rgba(0,0,0,0.35)`

    if(homeScore > guestScore){

        homeEl.style.boxShadow =
        "0px 0px 25px gold"
    }

    else if(guestScore > homeScore){

        guestEl.style.boxShadow =
        "0px 0px 25px gold"
    }
}

function add1Home(){

    homeScore += 1

    homeEl.textContent = homeScore

    updateLeader()
}

function add2Home(){

    homeScore += 2

    homeEl.textContent = homeScore

    updateLeader()
}

function add3Home(){

    homeScore += 3

    homeEl.textContent = homeScore

    updateLeader()
}

function add1Guest(){

    guestScore += 1

    guestEl.textContent = guestScore

    updateLeader()
}

function add2Guest(){

    guestScore += 2

    guestEl.textContent = guestScore

    updateLeader()
}

function add3Guest(){

    guestScore += 3

    guestEl.textContent = guestScore

    updateLeader()
}

function newGame(){

    homeScore = 0

    guestScore = 0

    homeEl.textContent = homeScore

    guestEl.textContent = guestScore

    updateLeader()
}