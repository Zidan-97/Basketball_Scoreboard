let homePoints = 0
let homePointResult = document.getElementById("points-of-home")
homePointResult.textContent = homePoints

function add1home() {
	homePoints += 1
	homePointResult.textContent = homePoints
}

function add2home() {
	homePoints += 2
	homePointResult.textContent = homePoints
}

function add3home() {
	homePoints += 3
	homePointResult.textContent = homePoints
}

let guestPoints = 0
let guestPointResult = document.getElementById("points-of-guest")
guestPointResult.textContent = guestPoints

function add1guest() {
	guestPoints += 1
	guestPointResult.textContent = guestPoints
}

function add2guest() {
	guestPoints += 2
	guestPointResult.textContent = guestPoints
}

function add3guest() {
	guestPoints += 3
	guestPointResult.textContent = guestPoints
}

function reset() {
	homePoints = 0
	homePointResult.textContent = homePoints
	guestPoints = 0
	guestPointResult.textContent = guestPoints
}