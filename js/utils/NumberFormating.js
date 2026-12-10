function exponentialFormat(num, precision, mantissa = true) {
  
    return num.toStringWithDecimalPlaces(precision)
}

function commaFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    let zeroCheck = num.array == undefined ? num : num.array[0]
    if (zeroCheck < 0.001) return (0).toFixed(precision)
    let init = num.toFixed(precision)
    let portions = init.split(".")
    portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
    return portions.join(".")
}

function formatSmall(x, precision=2) { 
    return format(x, precision, true)    
}

function formatArrow(x) { 
    if (x < 4) return "^".repeat(x);
    return `{${x}}`
}

function regularFormat(num, precision) {
    if (isNaN(num)) return "NaN"
    let zeroCheck = num.array == undefined ? num : num.array[0]
    if (zeroCheck < 0.001) return (0).toFixed(precision)
    return num.toFixed(precision)
}

function fixValue(x, y = 0) {
    return x || new ExpantaNum(y)
}

function sumValues(x) {
    x = Object.values(x)
    if (!x[0]) return new ExpantaNum(0)
    return x.reduce((a, b) => ExpantaNum.add(a, b))
}

// https://gist.github.com/cloudytheconqueror/10dc9c5698de3a630a01e53bb968a63e
function polarize(array, smallTop = false) {
    if (array[0] == Number.POSITIVE_INFINITY) return [array[0], array[array.length-1], array.length-1]
    do {
        while (array[0] >= 10) {
            array[0] = Math.log10(array[0])
            array[1] = (array[1]||0) + 1
        }
        let l = array.length
        for (i=1;i<l-1;++i) {
            if (array[i] == 0) continue
            array[0] = Math.log10(array[0])+array[i]
            array[i] = 0
            array[i+1] += 1
            if (array[0] >= 10) break
        }
        if (array[0] < 10 && array[l-1] >= 10 && smallTop) {
            array[0] = Math.log10(array[0])+array[l-1]
            array[l-1] = 0
            array[l] = 1
        }
    } while (array[0] >= 10)
    return [array[0], array[array.length-1], array.length-1]
}

function format(decimal, precision = 2, small = false, verbose = false) {
    if (EN.isNaN(decimal)) return "NaN"
    small = small || modInfo.allowSmall
    let precision2 = Math.max(3, precision)
    decimal = new ExpantaNum(decimal)
    let array = decimal.array
    let fmt = decimal.toString()
    if (decimal.abs().lt(1e-308)) return (0).toFixed(precision)
    if (decimal.sign < 0) return "-" + format(decimal.neg(), precision)
    if (decimal.lt("0.0001")) { return format(decimal.rec(), precision) + "⁻¹" }
    else if (decimal.lt(1)) return regularFormat(decimal, precision + (small ? 2 : 0))
    else if (decimal.lt(1000)) return regularFormat(decimal, precision)
    else if (decimal.lt(1e9)) return commaFormat(decimal, 0)
    else if (decimal.lt("10^^6")) {
        let rep = (array[1]||0)-1
        if (array[0] >= 1000000000) {
            array[0] = Math.log10(array[0])
            rep += 1
        }
        let m = 10**(array[0]-Math.floor(array[0]))
        let e = Math.floor(array[0])
        let p = array[0] < 1000 ? precision2 : 0
        return "e".repeat(rep) + regularFormat(m, p) + "e" + commaFormat(e)
    }

    let layers = "FGH"
    let pol = polarize(array)

    if (typeof options == "undefined" || options.notation == "hypere") {
        let e = EN(fmt).toHyperE()
        let sp = e.split("#")
        sp[0] = "E" + format(sp[0].substring(1), precision2)
        return sp.join("#")
    } else if (options.notation == "default") {
        for (let a = 0; a < layers.length; a++) {
            if (decimal.lt(EN.arrow(10, a + 2, 1000000))) {
                let p = pol[1] < 1000 ? precision2 : 0
                return regularFormat(pol[0], p) + layers[a] + commaFormat(pol[1])
            }
            if (decimal.lt(EN.arrow(10, a + 3, 6))) {
                if ((array[a + 2] || 0) >= 1){
                    let rep = array[a + 2]
                    array[a + 2] = 0
                    return layers[a].repeat(rep) + format(array, precision2)
                }
                let n = array[a + 1] + 1
                if (decimal.gte(EN.arrow(10, a + 2, (n + 1)))) n += 1
                return layers[a] + format(n, precision2)
            }
        }
        return regularFormat(Math.log10(pol[0]) + pol[1], precision2) + "J" + commaFormat(pol[2])
    } else if (options.notation == "chained") {
        return `(10→${commaFormat(pol[0], precision2)}→${pol[2]})→${regularFormat(pol[1])}→${pol[2]+1}`
    }

    return `(10${formatArrow(pol[2])}${commaFormat(pol[0], precision2)})${formatArrow(pol[2]+1)}${regularFormat(pol[1])}`
} // w- what 

function formatWhole(decimal) {
    return format(decimal,0)
}

function formatTime(s) {
	s = new ExpantaNum(s);

	// 1. Sub-minute: Seconds (0s - 59.99s)
	if (s.lt(60)) return format(s) + "s";

	// 2. Minutes: MM:SS (60s - 3,599s)
	if (s.lt(3600)) {
		let totalSec = Math.floor(s.toNumber());
		let mins = Math.floor(totalSec / 60);
		let secs = totalSec % 60;
		return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	}

	// 3. Hours: HH:MM:SS (3,600s - 86,399s)
	if (s.lt(86400)) {
		let totalSec = Math.floor(s.toNumber());
		let hrs = Math.floor(totalSec / 3600);
		let mins = Math.floor((totalSec % 3600) / 60);
		let secs = totalSec % 60;
		return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	}

	// 4. Days: d (1d - 364.99d)
	if (s.lt(31536000)) {
		return format(s.div(86400)) + "d";
	}

	// 5. Linear Geological Tiers (Yr -> QuadEon)
	if (s.lt("1e308")) {
		const linearTiers = [
			{ name: "Yr", val: new ExpantaNum(31536000) },
			{ name: "Mi", val: new ExpantaNum("3.1536e10") },
			{ name: "Ma", val: new ExpantaNum("3.1536e13") },
			{ name: "Eon", val: new ExpantaNum("3.1536e16") },
			{ name: "DuoEon", val: new ExpantaNum("1e36") },
			{ name: "TriEon", val: new ExpantaNum("1e72") },
			{ name: "QuadEon", val: new ExpantaNum("1e144") }
		];

		for (let i = linearTiers.length - 1; i >= 0; i--) {
			if (s.gte(linearTiers[i].val)) {
				return format(s.div(linearTiers[i].val)) + " " + linearTiers[i].name;
			}
		}
	}

	// Extract ExpantaNum/OmegaNum hyper-operation layers safely
	let array = s.array || [];
	let topVal = array[0] || 0;
	let tetrationHeight = array[1] || 0;
	let pentationHeight = array[2] || 0;

	// 6. Eternity (Pentational Tier: starts at E(E303)10 -> 10^^(10^303))
	if (pentationHeight >= 1 || tetrationHeight >= 1e303) {
		if (pentationHeight === 0) {
			let eternityProgress = Math.log10(tetrationHeight) - 303 + 1;
			return format(new ExpantaNum(eternityProgress)) + " Eternity";
		} else {
			let fractionalTower = tetrationHeight > 0 ? Math.log10(tetrationHeight) / 303 : 0;
			let eternityAmount = new ExpantaNum(pentationHeight).add(fractionalTower);
			return format(eternityAmount) + " Eternity";
		}
	}

	// 7. Abyss (Tetrational Tier: tetrationHeight >= 12, starting after DecaVoid)
	if (tetrationHeight >= 12) {
		let fractionalLayer = topVal > 1 ? Math.log10(topVal) / 10 : 0;
		let abyssAmount = new ExpantaNum(tetrationHeight - 11).add(fractionalLayer);
		return format(abyssAmount) + " Abyss";
	}

	// 8. Void Tiers (tetrationHeight 2 through 11)
	if (pentationHeight === 0 && tetrationHeight >= 2 && tetrationHeight <= 11) {
		const voidNames = [
			"Void",       // 2: 10^10^x
			"DuoVoid",    // 3: 10^^3
			"TriVoid",    // 4: 10^^4
			"QuadVoid",   // 5: 10^^5
			"PentaVoid",  // 6: 10^^6
			"HexaVoid",   // 7: 10^^7
			"HeptaVoid",  // 8: 10^^8
			"OctoVoid",   // 9: 10^^9
			"NonaVoid",   // 10: 10^^10
			"DecaVoid"    // 11: 10^^11
		];
		return format(new ExpantaNum(topVal)) + " " + voidNames[tetrationHeight - 2];
	}

	// 9. Exponential Uni Tiers (1e308 up to tetrationHeight === 1)
	let exp = s.log10();
	const uniTiers = [
		{ name: "Uni", baseExp: new ExpantaNum(308), step: new ExpantaNum(1) },
		{ name: "MultiUni", baseExp: new ExpantaNum(1000), step: new ExpantaNum(1000) },
		{ name: "YoctoUni", baseExp: new ExpantaNum("1e6"), step: new ExpantaNum("1e6") },
		{ name: "ZeptoUni", baseExp: new ExpantaNum("1e9"), step: new ExpantaNum("1e9") },
		{ name: "AttoUni", baseExp: new ExpantaNum("1e12"), step: new ExpantaNum("1e12") },
		{ name: "FemtoUni", baseExp: new ExpantaNum("1e15"), step: new ExpantaNum("1e15") },
		{ name: "PicoUni", baseExp: new ExpantaNum("1e18"), step: new ExpantaNum("1e18") },
		{ name: "NanoUni", baseExp: new ExpantaNum("1e21"), step: new ExpantaNum("1e21") },
		{ name: "MicroUni", baseExp: new ExpantaNum("1e24"), step: new ExpantaNum("1e24") },
		{ name: "MilliUni", baseExp: new ExpantaNum("1e27"), step: new ExpantaNum("1e27") },
		{ name: "MegaUni", baseExp: new ExpantaNum("1e30"), step: new ExpantaNum("1e30") },
		{ name: "UniUni", baseExp: new ExpantaNum("1e33"), step: new ExpantaNum("1e33") }
	];

	for (let i = uniTiers.length - 1; i >= 0; i--) {
		if (exp.gte(uniTiers[i].baseExp)) {
			let uniAmount = exp.sub(uniTiers[i].baseExp).div(uniTiers[i].step).add(1);
			return format(uniAmount) + " " + uniTiers[i].name;
		}
	}

	return format(s) + "s";
}



function toPlaces(x, precision, maxAccepted) {
    x = new ExpantaNum(x)
    let result = x.toString(precision)
    if (new ExpantaNum(result).gte(maxAccepted)) {
        result = new ExpantaNum(maxAccepted - Math.pow(0.1, precision)).toString(precision)
    }
    return result
}