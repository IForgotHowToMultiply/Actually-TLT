// ************ Themes ************
const themes = {
	1: "aqua",
	2: "forest"
};

const theme_names = {
	aqua: "Aqua",
	forest: "Forest"
};

const theme_colors = {
	default: {
		background: "#0f0f0f",
		background_tooltip: "rgba(0, 0, 0, 0.75)",
		color: "#dfdfdf",
		points: "#ffffff",
		locked: "#bf8f8f"
	},
	aqua: {
		background: "#001f3f",
		background_tooltip: "rgba(0, 15, 31, 0.75)",
		color: "#bfdfff",
		points: "#dfefff",
		locked: "#c4a7b3"
	},
	forest: {
		background: "#091c0b",
		background_tooltip: "rgba(5, 20, 7, 0.85)",
		color: "#76e07b",
		points: "#a8ffac",
		locked: "#6e4747"
	}
};

function changeTheme() {
	let current = options.theme || "default";
	colors_theme = colors[current] || colors["default"];
	let t = theme_colors[current] || theme_colors["default"];

	document.body.style.setProperty('--background', t.background);
	document.body.style.setProperty('--background_tooltip', t.background_tooltip);
	document.body.style.setProperty('--color', t.color);
	document.body.style.setProperty('--points', t.points);
	document.body.style.setProperty("--locked", t.locked);
}

function getThemeName() {
	return options.theme ? theme_names[options.theme] : "Default";
}

function switchTheme() {
	let keys = Object.keys(themes);
	if (options.theme === null) {
		options.theme = themes[keys[0]];
	} else {
		let currentIndex = keys.findIndex(k => themes[k] === options.theme);
		let nextKey = keys[currentIndex + 1];
		options.theme = nextKey ? themes[nextKey] : null;
	}
	changeTheme();
	resizeCanvas();
}