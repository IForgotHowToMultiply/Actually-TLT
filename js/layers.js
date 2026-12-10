addLayer("l", {
    name: "prestige", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "L", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new OmegaNum(0),

    }},
    color: "#4BDC13",
    requires: new OmegaNum(5), // Can be a function that takes requirement increases into account
    resource: "Leaves", // Name of prestige currency
    baseResource: "Leaf fragments", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new OmegaNum(1)
        return mult
    },
    gainExp() {
        let exp = new OmegaNum(1)
        if (hasUpgrade(this.layer, 32)) {
            exp = exp.add(0.01)
        }

        return exp
    },
    infoboxes: {
        lore: {
            title: "Introduction",
            body() {
                return "Welcome to The Life Tree (TLT for short) and this game is totally not inspired by TUTOL, anyways. There are more info in the information layer"
            },
        },
    },
clickables: {
    11: {
    title: "DEVTOOL I",
    display() { return "Double Leaf fragments" },
    canClick() { return true},
    onClick() { player.points = player.points.times(2) },
    onHold() { player.points = player.points.times(2) },
    },
    12: {
    title: "DEVTOOL II",
    display() { return "Double tree age" },
    canClick() { return true},
    onClick() { player.globalResetTime = player.globalResetTime.times(2) },
    onHold() { player.globalResetTime = player.globalResetTime.times(2) },
    },
    21: {
    title: "DEVTOOL III",
    display() { return "Square Leaf fragments" },
    canClick() { return true},
    onClick() { player.points = player.points.pow(2) },
    onHold() { player.points = player.points.pow(2) },
    },
    22: {
    title: "DEVTOOL IV",
    display() { return "Square tree age" },
    canClick() { return true},
    onClick() { player.globalResetTime = player.globalResetTime.pow(2) },
    onHold() { player.globalResetTime = player.globalResetTime.pow(2) },
    },
    31: {
    title: "DEVTOOL V",
    display() { return "Tetrate LF by 2" },
    canClick() { return true},
    onClick() { player.points = player.points.tetrate(2) },
    onHold() { player.points = player.points.tetrate(2) },
    },
    32: {
    title: "DEVTOOL VI",
    display() { return "Tetrate tree age by 2" },
    canClick() { return true},
    onClick() { player.globalResetTime = player.globalResetTime.tetrate(2) },
    onHold() { player.globalResetTime = player.globalResetTime.tetrate(2) },
    },
    41: {
    title: "DEVTOOL VII",
    display() { return "Pentate LF by 2" },
    canClick() { return true},
    onClick() { player.points = player.points.arrow(3)(2) },
    onHold() { player.points = player.points.arrow(3)(2) },
    },
    42: {
    title: "DEVTOOL VIII",
    display() { return "Pentate tree age by 2" },
    canClick() { return true},
    onClick() { player.globalResetTime = player.globalResetTime.arrow(3)(2) },
    onHold() { player.globalResetTime = player.globalResetTime.arrow(3)(2) },
    },
},


upgrades: {
    11: {
        title: "The beginning (L1)",
        description: "+1 Leaf fragments.",
        cost: new OmegaNum(1),
        
    },
    12: {
        title: "Grow I (L2)",
        description: "2x Leaf fragments.",
        cost: new OmegaNum(3),
        unlocked() {
            return hasUpgrade('l', 11)
        },
    },
    21: {
        title: "Grow II (L3)",
        description: "3x Leaf fragments.",
        cost: new OmegaNum(7),
        unlocked() {
            return hasUpgrade('l', 12)
        },
    },
    22: {
        title: "Develop I (L4)",
        description: "Tree age boosts Leaf fragments.",
        cost: new OmegaNum(30),
        tooltip: "Formula : sqrt(Tree age) + 1",
        effect() {
            let time = player.globalResetTime ? player.globalResetTime : new OmegaNum(0)
            time = new OmegaNum(time)
            let result = time.pow(0.5).add(1)
            return result.max(1)
        },
        
        effectDisplay() { 
            return format(upgradeEffect(this.layer, this.id)) + "x" 
        },
        unlocked() {
            return hasUpgrade('l', 12)
        },
    },
    13: {
        title: "Grow III (L5)",
        description: "2.2x Leaf fragments.",
        cost: new OmegaNum(100),
        unlocked() {
            return hasUpgrade('l', 21)
        },
    },
    14: {
        title: "Grow IV (L6)",
        description: "3x Leaf fragments.",
        cost: new OmegaNum(300),
        unlocked() {
            return hasUpgrade('l', 21)
        },
    },
    31: {
        title: "Grow V (L7)",
        description: "PIx Leaf fragments.",
        cost: new OmegaNum(1000),
        unlocked() {
            return hasUpgrade('l', 13)
        },
    },
    15: {
        title: "Grow VI (L8)",
        description: "1.75x Leaf fragments.",
        cost: new OmegaNum(2500),
        unlocked() {
            return hasUpgrade('l', 14)
        },
    },
    32: {
        title: "An exponent (kind of) (LE1)",
        description: "+0.01 LF to Leaves exponent. (PERMANENT)",
        cost: new OmegaNum(1.5e8),
        unlocked() {
            return hasUpgrade('l', 14)
        },
    },
    41: {
        title: "Develop II (L9)",
        description: "Tree age gives a big boost to LF.",
        cost: new OmegaNum(4800),
        tooltip: "Formula : (sqrt(Tree age) + 1) x 2",
        effect() {
            let time = player.globalResetTime ? player.globalResetTime : new OmegaNum(0)
            time = new OmegaNum(time)
            let result = time.pow(0.5).add(1).times(2)
            return result.max(1)
        },
        
        effectDisplay() { 
            return format(upgradeEffect(this.layer, this.id)) + "x" 
        },
        unlocked() {
            return hasUpgrade('l', 22)
        },
    },
    16: {
        title: "Grow 6.1 (LC0.1)",
        description: "1.5x Leaf fragments.",
        cost: new OmegaNum(5000),
        tooltip: "Upgrades with the C are upgrades made by the creator, this is to make the game more original",
        unlocked() {
            return hasUpgrade('l', 15)
        },
    },
    42: {
        title: "Grow 6.2 (LC0.2)",
        description: "1.5x Leaf fragments.",
        cost: new OmegaNum(10000),
        unlocked() {
            return hasUpgrade('l', 16)
        },
    },
    51: {
        title: "Synergy I (LC1)",
        description: "LF boosts LF.",
        cost: new ON(20000),
        effect() {
            let result = player.points.div(100).pow(0.1)
            return result.max(1)
        },
        effectDisplay() {
            return format(upgradeEffect(this.layer, this.id)) + "x"
        },
        unlocked() {
            return hasUpgrade('l', 42)
        },
    },
},
    resetDescription: "Join your Leaf fragments for ", 
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "l", description: "L: Reset for Leaves", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})

addLayer("a", {
    startData() { return {
        unlocked: true,
        points: new OmegaNum(0), // Tracks total achievements earned
    }},
    color: "yellow",
    resource: "achievements!",
    row: "side", // Places the icon on the side of the screen instead of the main tree
    tooltip() {
        return ("Achievements")
    },
    achievementPopups: true, // Shows a banner popup when unlocked
    hasAchievements() { return true }, 
    achievements: {
        11: {
            name: "The beginning?",
            done() { return player.l.points.gte(1) }, // Condition to unlock
            tooltip: "Get 1 Leaf.", // Text shown on hover
            unlocked() { return true }, 
            onComplete() { 
                // Optional: Add 1 to your achievement counter
                player[this.layer].points = player[this.layer].points.add(1) 
            }
        },
        12: {
            name: "This is the beginning",
            done() { return hasUpgrade('l', 11) },
            tooltip: "Buy L1.",
            unlocked() { return true }, 
            onComplete() { 
                player[this.layer].points = player[this.layer].points.add(1) 
            }
        },
        13: {
            name: "Growing",
            done() { return hasUpgrade('l', 12) },
            tooltip: "Buy Grow I (L2).",
            unlocked() { return true }, 
            onComplete() { 
                player[this.layer].points = player[this.layer].points.add(1) 
            }
        },
        14: {
            name: "Synergism",
            done() { return hasUpgrade('l', 22) },
            tooltip: "Buy Develop I (L4).",
            unlocked() { return true }, 
            onComplete() { 
                player[this.layer].points = player[this.layer].points.add(1) 
            }
        },
        15: {
            name: "Finally something that isn't a copy of TUTOL",
            done() { return hasUpgrade('l', 16) },
            tooltip: "Buy Grow 6.1 (LC1 (L9.1)).",
            unlocked() { return true }, 
            onComplete() { 
                player[this.layer].points = player[this.layer].points.add(1) 
            }
        },
    },
    update(diff) {
        // Ensures it is ALWAYS a valid OmegaNum object, even after loading a save
        if (!(player.globalResetTime instanceof OmegaNum)) {
            player.globalResetTime = new OmegaNum(player.globalResetTime || 0)
        }

        let timeSpeed = new OmegaNum(1)

        player.globalResetTime = player.globalResetTime.add(timeSpeed.times(diff))
    },

    doReset(resettingLayer) {
        player.globalResetTime = new OmegaNum(0)
    },
})

addLayer("i", {
    startData() { return {
        unlocked: true,
        points: new ON(0), // Tracks total achievements earned
    }},
    color: "blue",
    resource: "Nope",
    row: "side", // Places the icon on the side of the screen instead of the main tree
    tooltip() {
        return ("Info")
    },
    infoboxes: {
        lore: {
            title: "Introduction",
            body() {
                return "Welcome to The Life Tree (TLT for short) and this game is totally not inspired by TUTOL, anyways. There are more info in the information layer"
            },
        },
    },
})

addLayer("s", {
    name: "Decomplize",
    symbol: "S",
    row: 1,
    position: 0,
    branches: ["l"],
    color: "#E29C00",
    startData() { return {
        unlocked: false,
        points: new OmegaNum(0),
    }},
    requires: new OmegaNum(1e7),
    resource: "Seeds",
    baseResource: "Leaves",
    baseAmount() { return player.l.points },
    type: "normal",
    exponent: 0.333333333,
    gainMult() { return new OmegaNum(1) },
    gainExp() { return new OmegaNum(1) },
    upgrades: {
        11: {
            title: "Branches I (S1)",
            description: "6x Leaf fragments.",
            cost: new OmegaNum(1),
        },
        12: {
            title: "Prestige Pulse",
            description: "Double prestige point gain.",
            cost: new OmegaNum(3),
        },
        13: {
            title: "Deep Energy",
            description: "Super points boost their own gain.",
            cost: new OmegaNum(10),
            effect() {
                return player[this.layer].points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
    resetDescription: "Decomplize your Leaves for ",
    unlocked() { return hasUpgrade('l', 31) }
    
})


