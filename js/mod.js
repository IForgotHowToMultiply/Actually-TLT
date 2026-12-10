function getPointBoosts() {
    let add = new Decimal(0)   // Starts at 0 (+ is additive)
    let mult = new Decimal(1)  // Starts at 1 (x is multiplicative)
    let exp = new Decimal(1)   // Starts at 1 (^ is multiplicative)
    let tet = new Decimal(1)   // Starts at 1 (^^ is multiplicative)

    // 1. Add all '+' boosts together
    if (hasUpgrade('l', 11)) add = add.add(1)

    // 2. Multiply all 'x' boosts together (e.g., x2 * x1.5 = x3)
    if (hasUpgrade('l', 12)) mult = mult.times(2)
    if (hasUpgrade('l', 21)) mult = mult.times(3)
    if (hasUpgrade('l', 22)) mult = mult.times(upgradeEffect('l', 22))
    if (hasUpgrade('l', 13)) mult = mult.times(2.2)
    if (hasUpgrade('l', 14)) mult = mult.times(3)
    if (hasUpgrade('l', 31)) mult = mult.times(PI)

    // 3. Multiply all '^' boosts together (e.g., ^1.1 * ^1.2 = ^1.32)
    if (hasUpgrade('l', 21)) exp = exp.times(1.1)
    if (hasUpgrade('l', 22)) exp = exp.times(1.2)

    // 4. Multiply all '^^' boosts together
    if (hasUpgrade('l', 31)) tet = tet.times(1.05)

    return { add, mult, exp, tet }
}


let modInfo = {
	name: "The life tree",
  id: "TLT_OMEGA",
	author: "S7AR_MAL3",
	pointsName: "Leaf fragments",
	modFiles: ["layers.js", "tree.js"],

	discordName: "DON'T TAP!!!",
	discordLink: "https://youtu.be/dQw4w9WgXcQ?si=Nk8LHjATgTmhJkQI",
	initialStartPoints: new OmegaNum (5), // Used for hard resets and new players
	offlineLimit: 1,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "1.0",
	name: "Literally the release",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.0</h3><br>
		- Nothing new yet.<br>
		- Literally, nothing new.`

let winText = `Congratulations on reaching the endgame, now uhh idk do something cool`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new OmegaNum(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new OmegaNum(0)

	let gain = new OmegaNum(0)
  if (hasUpgrade('l', 11)) gain = gain.add(1)
  if (hasUpgrade('l', 12)) gain = gain.times(2)
  if (hasUpgrade('l', 21)) gain = gain.times(3)
  if (hasUpgrade('l', 22)) gain = gain.times(upgradeEffect('l', 22))
  if (hasUpgrade('l', 13)) gain = gain.times(2.2)
  if (hasUpgrade('l', 14)) gain = gain.times(3)
  if (hasUpgrade('l', 31)) gain = gain.times(3.1415) // pretend this is pi
  if (hasUpgrade('l', 15)) gain = gain.times(1.75)
  if (hasUpgrade('l', 41)) gain = gain.times(upgradeEffect('l', 41))
  if (hasUpgrade('s', 11)) gain = gain.times(6)
  if (hasUpgrade('l', 16)) gain = gain.times(1.5)
  if (hasUpgrade('l', 42)) gain = gain.times(1.5)
  if (hasUpgrade('l', 51)) gain = gain.times(upgradeEffect('l', 51))
  
	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
}}

// Display extra things at the top of the page
var displayThings = [ function() { return "Tree age: " + formatTime(player.globalResetTime) }, "Reports bugs in the comments or by dm'ing me (in galaxy)"]

// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new OmegaNum("1e33"))
}

function addedPlayerData() { return {
    globalResetTime: new OmegaNum(0),
}}




// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
}