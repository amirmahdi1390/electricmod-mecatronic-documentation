let suggestions = [
	"arduino nano",
	"arduino mega",
	"arduino uno",
	"arduino unor3",
	"rasberyPi",
	"nodemcu",
	"nodemcu365",
	"digispark board",
	"arduino tiny",
	"arduino.cc",
	"arduino store",
	"arduino blog",
	"rasberypi blog",
	"arduino shematic",
	"arduino project",
	"rasberypi project",
	"nodemcu project",
	"arduino tiny project",
	"c++ in arduino",
	"python in node mcu",
	"how to larn arduino",
	"learning arduino",
	"python in rasberypi",
	"learning nudemcu",
	"learning Iot",
	"how to make priject bu using arduino",
	"how to make project by using rasberypi",
	"how to make project by using nodemcu",
	"arduino shilds",
	"arduino maduls",
	"rasberypi maduls",
	"what is arduino",
	"what is rasberypi",
	"what is node mcu",
	"learning c++ for arduino",
	"learning python for rasberypi",
	"learning python for nodemcu",
	"what are computer boards",
	"the kind of arduino",
	"the kind of rasberypi",
	"kind of node mcu",
	"arduino ide",
	"how to work by arduino ide",
];
let d = document;
let responsiveMenuBtn = d.querySelector(".responsive-menu");
let responsiveCloseBtn = d.querySelector(".responsive-close");
let backToTopBtn = d.querySelector(".back");
let progress = d.querySelector(".progress");
let darkModeBtn = d.querySelector(".darkbtn");
let darkSection = d.querySelectorAll(".darkMode");
let darkSpan = d.querySelectorAll(".dark-span");
let darkScroll = d.querySelector(".style-dark");
let signIn = d.querySelectorAll(".sign-in3nd");
let searchInpt = d.querySelector(".search-on-Chrom");
let community = d.querySelector(".community");
let socialWhiteIcons = d.querySelectorAll(".darkIco");
let ruleModalItems = d.querySelectorAll(".rule-div");
let ruleModal = d.querySelector(".rul");
let iframeLink = d.querySelector(".iframe-link");
let IframeModl = d.querySelector(".modal-back");
let closeIframerbtn = d.querySelector(".close-iframe");
let webmodal = d.querySelector(".iframe-modal");
let linksElem = d.querySelectorAll(".clickLinks");
let searchSuggestions = d.querySelector(".search-suggest");
let loader = d.querySelector(".loader-back");
let randomSuggestion = true;
if (localStorage.getItem("dark") === "true") {
	darkMode();
}
searchInpt.addEventListener("mouseenter", () => {
	if (randomSuggestion === true) {
		randomSug();
	}
});

searchInpt.addEventListener("keyup", (e) => {
	searchOnChrome(e);
	let searchInptValue = searchInpt.value;
	if (searchInptValue) {
		console.log("no");

		searchSuggestions.style.display = "block";

		let suggestionsArr = suggestions.filter((word) => {
			return word.toLowerCase().includes(searchInptValue.toLowerCase());
		});
		suggestionswords(suggestionsArr);
	} else {
		console.log("mo");

		searchSuggestions.style.display = "none";
	}
});
function randomSug() {
	randomSuggestion = false;
	searchSuggestions.classList.add("active");
	let suggestarr = [];
	for (let i = 0; i < 5; i++) {
		suggestarr.push(
			suggestions[Math.trunc(Math.random() * suggestions.length)]
		);
	}
	searchSuggestions.innerHTML = suggestarr
		.map((text) => `<li>${text}</li>`)
		.join("");
	liSelect();
}
function suggestionswords(wordArr) {
	let liArr = wordArr.map((word) => {
		return `<li>${word}</li>`;
	});
	let suggestLi;
	if (!wordArr.length) {
		suggestLi = `<li>${searchInpt.value}</li>`;
	} else {
		suggestLi = liArr.join("");
	}
	searchSuggestions.innerHTML = suggestLi;

	liSelect();
}

function liSelect() {
	let allLi = searchSuggestions.querySelectorAll("li");
	allLi.forEach((wordLi) => {
		wordLi.addEventListener("click", (e) => {
			searchInpt.value = e.target.textContent;
			searchSuggestions.classList.remove("active");
			window.open(
				"https://www.google.com/search?q=" +
					encodeURIComponent(searchInpt.value)
			);
			searchInpt.value = "";
		});
	});
}
function darkMode() {
	document.body.classList.toggle("dark");
	progress.classList.toggle("dark-progress");
	darkSection.forEach((e) => {
		e.classList.toggle("dark-mode");
	});
	darkSpan.forEach((e) => {
		e.classList.toggle("dark-gray");
	});
	if (document.body.className === "dark") {
		localStorage.removeItem("dark");
		localStorage.setItem("dark", "true");
		closeIframerbtn.style.color = "white";
		socialWhiteIcons.forEach((e) => {
			e.style.color = "white";
		});
		darkModeBtn.innerHTML = '<i class="fa-regular fa-moon"></i>';
		darkScroll.innerHTML = `::-webkit-scrollbar {
			width: 0.6rem;
		}
		
		/* Track */
		::-webkit-scrollbar-track {
			box-shadow: inset 1px 1px #008184;
			border-top-left-radius: 0.5rem;
			border-bottom-left-radius: 0.5rem;
		}
		
		/* Handle */
		::-webkit-scrollbar-thumb {
			background: #111618;
			border-top-left-radius: 0.5rem;
			border-bottom-left-radius: 0.5rem;
		}
		
		/* Handle on hover */
		::-webkit-scrollbar-thumb:hover {
			background: #171e21;
		}`;
	} else {
		localStorage.removeItem("dark");
		localStorage.setItem("dark", "false");
		closeIframerbtn.style.color = "black";
		socialWhiteIcons.forEach((e) => {
			e.style.color = "black";
		});
		darkModeBtn.innerHTML = `<i class="fa-regular fa-sun"></i>`;
		darkScroll.innerHTML = "";
	}
}
function searchOnChrome(e) {
	if (e.key === "Enter" && searchInpt.value.trim() != "") {
		let searchValue = searchInpt.value.trim();
		searchInpt.value = "";
		window.open(
			"https://www.google.com/search?q=" + encodeURIComponent(searchValue)
		);
	}
}
function iframeModalClose(link) {
	try {
		webmodal.src = link;
		console.log(iframeLink);
	} catch (err) {
		console.log(err);

		webmodal.style.display = "none";
	}
	webmodal.addEventListener("load", () => {
		loader.style.display = "none";
	});
	loader.style.display = "flex";
	IframeModl.style.display = "flex";
	document.body.style.overflow = "hidden";
	closeIframerbtn.addEventListener("click", () => {
		loader.style.display = "felx";
		IframeModl.style.display = "none";
		console.log(loader);
		document.body.style.overflow = "";
	});
	iframeLink.addEventListener("click", () => {
		window.location.href = `${link}`;
		loader.style.display = "flex";
	});
}

function href(link) {
	window.location.href = `${link}`;
}
let signInLink = signIn.forEach((e) => {
	e.addEventListener("click", () => {
		window.location.href =
			"https://login.arduino.cc/login?state=hKFo2SBadjdEb1RmYndhdjlZbDV4RmJReWFfTDhlNXYwdTNsQqFupWxvZ2luo3RpZNkgVHp5YWowd21XcTBLRzRQa3N6OGdYWU1xZWN4SE5GR0OjY2lk2SAzMHNVSTFQSHNvWHp3SjlLaURxWUlkTW1JanNxeGlIWA&client=30sUI1PHsoXzwJ9KiDqYIdMmIjsqxiHX&protocol=oauth2&authorizeTimeoutInSeconds=5&redirect_uri=https%3A%2F%2Fwww.arduino.cc&audience=https%3A%2F%2Fapi.arduino.cc&scope=openid+profile+email&skipAutoLogin=true&response_type=code&response_mode=query&nonce=ZDZoZ2hwVVp0ekZHTlpQc1NaNW9%2Bb2JjSH5Xd05GbHd4Mlpoc2JoTGpxYg%3D%3D&code_challenge=GunMB90Pmvo8rD-EJt0qaG7Bq5lWXU-Nlh-zop3ZmZk&code_challenge_method=S256&auth0Client=eyJuYW1lIjoiYXV0aDAtc3BhLWpzIiwidmVyc2lvbiI6IjEuMTIuMSJ9#/sso/login";
	});
});
document.addEventListener("scroll", () => {
	let height =
		document.documentElement.scrollHeight -
		document.documentElement.clientHeight;
	let scroll = (document.documentElement.scrollTop / height) * 100;
	progress.style.width = `${scroll}%`;
});
backToTopBtn.addEventListener("click", () => [
	window.scrollTo({
		top: 0,
		behavior: "smooth",
	}),
]);
darkModeBtn.addEventListener("click", (e) => {
	darkMode();
});
responsiveMenuBtn.addEventListener("click", () => {
	d.querySelector(".responsive-menu").style.display = "none";
	d.querySelector(".responsive-close").style.display = "flex";
	d.querySelector(".responsive-option").style.display = "flex";
});
responsiveCloseBtn.addEventListener("click", () => {
	document.querySelector(".responsive-menu").style.display = "block";
	document.querySelector(".responsive-close").style.display = "none";
	document.querySelector(".responsive-option").style.display = "none";
});

community.addEventListener("mouseenter", (e) => {
	ruleModal.style.display = "flex";
	e.target.querySelector("i").style.transform = `rotate(180deg)`;
	ruleModalItems.forEach((e) => {
		e.addEventListener("click", (e) => {
			ruleModal.style.display = "none";
			if (e.target.className === "forum") {
				console.log("ma");

				window.location.href =
					"https://forum.arduino.cc/?_gl=1*1v25m4s*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM1NTk5MC4zLjEuMTcyNzM1NjAzOS4wLjAuMTUzNzMzNzc0OA..*_fplc*N250UktmV0c1VVVqV1lKUmZZZE9qYkE5NHZ4VlQxVGVRQzRjOExqSFNKRUJsdnRZdkVoWXhHa2ZOUU9SM3RDSXNNdE5qQ2NUVHFpblZsY3lLZGhXV052aGxDQ0p5UmxtWWlVdjB3U0g2V1U4amR0STlxMnZyUk5pZ1FwZ3JnJTNEJTNE";
			} else if (e.target.className === "discord") {
				window.location.href = "https://discord.com/invite/jQJFwW7";
			} else if (e.target.className === "project") {
				window.location.href =
					"https://projecthub.arduino.cc/?_gl=1*z57fwu*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM1NTk5MC4zLjEuMTcyNzM1NzA2Ny4wLjAuMTUzNzMzNzc0OA..*_fplc*R1VhdW00TXlHdE1RN1FFdWVCY3pWR1pCVGJMYWlKVjdxTmMybjRYcWh1NFBGOUw4QlZXek5wSUJLRkd0dHNHSE9aTGFjT09rVnlQZlZjZ0RhSmE5VUt2VVl5VXNNQnFSQ05ZelJTRTc4eU1JY3FHb3FzeUJzcHI3d3drS1pnJTNEJTNE";
			} else if (e.target.className === "arduino") {
				window.location.href = "https://days.arduino.cc/about";
			} else if (e.target.className === "user") {
				window.location.href =
					"https://sites.arduino.cc/user-groups?_gl=1*ylnpxc*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM1NTk5MC4zLjEuMTcyNzM1NzM3OC4wLjAuMTUzNzMzNzc0OA..*_fplc*c3AlMkJMWVRFZzFzViUyQjhtSCUyRkp2UDVEa0VQTGZFUzBDUTB6Zk83Z0xBeVhkSGptSHhMdmIxQyUyRjNUaTR0dUZsMUNtS20yQXlzS0FQb1daNHdJTnZlWGxUQmtBdkUydnpGMFElMkI5dUZWYzFMN3Y4ZlJhYnp0N3YxQTc4T3Z0TldyZyUzRCUzRA..";
			}
		});
	});
});
ruleModal.addEventListener("mouseleave", (e) => {
	community.querySelector("i").style.transform = `rotate(360deg)`;
	ruleModal.style.display = "none";
});

document.addEventListener("click", () => {
	community.querySelector("i").style.transform = `rotate(360deg)`;
	if (randomSuggestion === false) {
		searchSuggestions.classList.remove("active");
		randomSuggestion = true;
	}
	ruleModal.style.display = "none";
});

linksElem.forEach((e) => {
	e.addEventListener("click", (e) => {
		console.log(e.target.className);
		if (e.target.classList.contains("pro")) {
			href("https://www.arduino.cc/pro/");
		} else if (e.target.classList.contains("edu")) {
			href("https://www.arduino.cc/education");
		} else if (e.target.classList.contains("store")) {
			href("https://store.arduino.cc/");
		} else if (e.target.classList.contains("logo")) {
			href("https://www.arduino.cc/");
		} else if (e.target.classList.contains("hardware")) {
			href("https://www.arduino.cc/en/hardware/");
		} else if (e.target.classList.contains("software")) {
			href("https://www.arduino.cc/en/software");
		} else if (e.target.classList.contains("cloud")) {
			href(
				"https://cloud.arduino.cc/?_gl=1*a3cq2k*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2MzMxOS4wLjAuMTk0ODcxODk4NA..*_fplc*M2IlMkI1SVJGJTJGb2xYJTJCZWVLQlVSWFY3a21jS2VqNUlINVdBM1hrVWxJSVp3SjIzZ3BqcEhIZmhHRG5nSVhtc2NVNElrV0xOM2QxWWkyRkxwcURQZFdBNWUwQXNxTXFZYzBuZiUyQnV5NGhScjR1Tnk1eHQ4cjNESmdQMkZWUll0c0ElM0QlM0Q."
			);
		} else if (e.target.classList.contains("dacumentation")) {
			href("https://docs.arduino.cc/");
		} else if (e.target.classList.contains("blog")) {
			href(
				"https://blog.arduino.cc/?_gl=1*zoaopy*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2MzUyOS4wLjAuMTk0ODcxODk4NA..*_fplc*cXFGc2JtN2Rmbkl2OXMxdmZGUzNqWkhtZDRwVW1JMERRS0Q4a3VnSWg4UmxqeW14aWFwazBLMmgwNTFSdHpGSVlqayUyQkZwTllyYUdGZHljbWpvbDBpU1JkVXNwUWJqUHZVMFRybDRIcEZnbUltSnNmeERxcUpiczRxNmZZdnclM0QlM0Q."
			);
		} else if (e.target.classList.contains("about")) {
			href("https://www.arduino.cc/en/about");
		} else if (e.target.classList.contains("buylinks")) {
			href(
				"https://store.arduino.cc/?_gl=1*3qmw8u*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2MzY2OC4wLjAuMTk0ODcxODk4NA..*_fplc*bm5PZ2Q1NnB4MnZHZmo5U3BaSEZGcHR2SzZnNm5tRzlGQWtyJTJCZnJHMkZxRWIxQlpMbzRDQlFkMUx5ZklVRmg3SlM4N24xR28yWVRBSndEZnhZams5JTJGT0JHWkloVm9tU2YlMkZmb3ZMM29hcE15UHBzc0t3NnNzUDdRTFBKbHlBJTNEJTNE"
			);
		} else if (e.target.classList.contains("learnlinks")) {
			href("https://www.arduino.cc/en/Guide");
		} else if (e.target.classList.contains("donatelinks")) {
			href("https://www.arduino.cc/en/donate/");
		} else if (e.target.classList.contains("arduino-cloudlinks")) {
			href("https://cloud.arduino.cc/");
		} else if (e.target.classList.contains("sareerslinks")) {
			href("https://careers.arduino.cc/");
		} else if (e.target.classList.contains("xlink")) {
			href("https://x.com/arduino");
		} else if (e.target.classList.contains("facebooklink")) {
			href("https://www.facebook.com/official.arduino");
		} else if (e.target.classList.contains("youtubelink")) {
			href("https://www.youtube.com/arduinoteam");
		} else if (e.target.classList.contains("instagramlink")) {
			href("https://www.instagram.com/arduino.cc/");
		} else if (e.target.classList.contains("linkedinlink")) {
			href("https://www.linkedin.com/company/arduino");
		} else if (e.target.classList.contains("githublink")) {
			href("https://github.com/arduino/");
		} else if (e.target.classList.contains("img1")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/09/05/arduino-cli-1-0-is-out/?_gl=1*1rl4z8r*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzQyMjU2Ny44LjEuMTcyNzQyNDE2Mi4wLjAuNTMzMDIzMjYx*_fplc*M1lsWTNjMjRhdG5paDh4c3NPeTZwRk4yaGpRVmFjSXowbUROT2lSRmVZd3VUYVhkbDUwWnlGR3BmaFgyJTJGdGtjVHRVZnh5eDY1RmcyQ1RQd3dxWHFkSFozUDlMWGdURGppTEMzVU5Sek9XYTZnc2NidyUyRnpYUG1wdUxjcnVoUSUzRCUzRA.."
			);
		} else if (e.target.classList.contains("img2")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/07/24/the-end-of-mbed-marks-a-new-beginning-for-arduino/?_gl=1*15madeg*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzQyMjU2Ny44LjEuMTcyNzQyNDIzMy4wLjAuNTMzMDIzMjYx*_fplc*ckRoeFRHS3UwamVYeHhjRXU0RCUyRkVRVmFiMkZ5OWJ4YkVMcVl2SkZIS24xWXVFMUlId2RGYml3ZHNHRFY1ZGdCeHVCT1dKSzZpYjlHV3ZDVHVvcE5DMlNvR2VLRmN4cTBLQXpNT3JCdmJiVDlyN3VWZm95aCUyRkpZRyUyQkR2bXZRJTNEJTNE"
			);
		} else if (e.target.classList.contains("img3")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/06/20/project-hubs-new-featured-pages-are-your-gateway-to-inspiration/?_gl=1*do2gmq*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2Njk2Ni4wLjAuMTk0ODcxODk4NA..*_fplc*anNWSzM2dlFtbHlUN05xckFZVWZIOUFxNkxmT3hhY0JPMVFtaTZDam5vUnR4JTJGYTBaSngyNVBRUE5NRk80ZFlJbiUyRnR6MVlkJTJGRk02NGM1QTBsJTJCc0diSFFqak53b3dTcXhhS1AlMkZaTHpHQmxxVlRBTDcyWEN0VnpPR3RWWVZYUSUzRCUzRA.."
			);
		} else if (e.target.classList.contains("img4")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/06/13/why-do-ota-updates-matter-in-iot/?_gl=1*38k36p*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2Njc1MS4wLjAuMTk0ODcxODk4NA..*_fplc*bm5PZ2Q1NnB4MnZHZmo5U3BaSEZGcHR2SzZnNm5tRzlGQWtyJTJCZnJHMkZxRWIxQlpMbzRDQlFkMUx5ZklVRmg3SlM4N24xR28yWVRBSndEZnhZams5JTJGT0JHWkloVm9tU2YlMkZmb3ZMM29hcE15UHBzc0t3NnNzUDdRTFBKbHlBJTNEJTNE"
			);
		} else if (e.target.classList.contains("img5")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/07/30/clone-your-iot-projects-with-arduino-cloud-custom-templates/?_gl=1*1xyr45l*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzQyMjU2Ny44LjEuMTcyNzQyNDMzNS4wLjAuNTMzMDIzMjYx*_fplc*MmY4VXpQQkxuJTJGdENOdDJxb0tQMzM5SDJJTTlpU0FCV2ZhMGZDQ29nWW5TYjB5QUlJV1hCc1pKeEtHb1dVc1ZXcEthMEVUN1VzU0FvOGh5UnVuYm52ZjMlMkJLeE1JV1IlMkYyclNka3hVcFIlMkJFVXZmanN1RmFKRzcyQ1oyMWN6JTJGQSUzRCUzRA.."
			);
		} else if (e.target.classList.contains("img6")) {
			iframeModalClose("https://docs.arduino.cc/hardware/opta/");
		} else if (e.target.classList.contains("img7")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/09/10/two-new-arduino-plug-and-make-kit-projects-recreate-iconic-vintage-games/?_gl=1*1j2rljv*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2NjgzOS4wLjAuMTk0ODcxODk4NA..*_fplc*SWg3bmlJeEQ2UnhOMEpSUFBWYVkzZ3dCQWhJcXVUZlJHUHNxRTdyeERoQWJpODIlMkJHMlRQJTJGaWJsZmp1NHdXR1NBc0xQWUpiYjl2bWpLcXNPRlgzVWZNMER5JTJGY0tXQ3RHcmlTS2Q3QUdhb1RCN3IzemQ1SUt1dFlJZE5qRk5nJTNEJTNE"
			);
		} else if (e.target.classList.contains("img8")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/08/01/web-serial-camera-stream-with-arduino/?_gl=1*1r593hv*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2Njg4Mi4wLjAuMTk0ODcxODk4NA..*_fplc*OG1hODBUJTJCclpDdEYzb3p0aThESXg4RnRCQ1IyY0NuSSUyRlE4UEdyWnMlMkZUTlloczhjcGVyMnhTZTNiYzFlJTJGVCUyRk9COUlKdnNEZVNUMHFUcW5Od1lyJTJCJTJGb3g2OUFFaVdHdWJEZGE5QXhTZ2RHcTVvNElSeWJETCUyQjJjZ2RSMDNndyUzRCUzRA.."
			);
		} else if (e.target.classList.contains("img9")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/07/11/kickstart-your-tech-journey-with-the-new-arduino-plug-and-make-kit/?_gl=1*jht30j*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2NjkyMS4wLjAuMTk0ODcxODk4NA..*_fplc*cnNNMFZHQXc4REw3ZndyYUo0MkxSSVE1OHFITm1vbEhQdkcyQnNOc2dLd2lmcjYlMkJsN1hwdVU5QiUyRlBNWW16STZveWdCYzZJMWtiOWJ0bDBkNlRuc2JieG1EcEJuckpXdUVhSjhEJTJGOCUyQlFINm12ak1VJTJCcFpIdG5xJTJGdW1PJTJCU1ElM0QlM0Q."
			);
		} else if (e.target.classList.contains("img10")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/06/20/project-hubs-new-featured-pages-are-your-gateway-to-inspiration/?_gl=1*do2gmq*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2Njk2Ni4wLjAuMTk0ODcxODk4NA..*_fplc*anNWSzM2dlFtbHlUN05xckFZVWZIOUFxNkxmT3hhY0JPMVFtaTZDam5vUnR4JTJGYTBaSngyNVBRUE5NRk80ZFlJbiUyRnR6MVlkJTJGRk02NGM1QTBsJTJCc0diSFFqak53b3dTcXhhS1AlMkZaTHpHQmxxVlRBTDcyWEN0VnpPR3RWWVZYUSUzRCUzRA.."
			);
		} else if (e.target.classList.contains("img11")) {
			iframeModalClose(
				"https://blog.arduino.cc/2024/06/05/track-the-location-history-of-your-devices-in-arduino-cloud-iot-dashboards/?_gl=1*v6lr7k*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM2MjAyNi40LjEuMTcyNzM2Njk4MC4wLjAuMTk0ODcxODk4NA..*_fplc*Nm02SWw1YnM5TzhONzZzNnRDMlFqRHlUWGdwNGlxT3VyemJLNlU0WlFRUXRKJTJGNnNoOThxUEVHdTdtRlBDJTJGZ1NZJTJCQ0dpQWdDbzlGZ0hxdXZ6JTJGc2IyQ3clMkI1NEthM29HTXRaQ2IweVVYVVpyZm5qZkhDbU5ZJTJGMCUyQnN5UGN1Q0ElM0QlM0Q."
			);
		} else if (e.target.classList.contains("img12")) {
			iframeModalClose("https://docs.arduino.cc/hardware/pro-4g-module/");
		} else if (e.target.classList.contains("helplsec")) {
			href("https://support.arduino.cc/hc/en-us");
		} else if (e.target.classList.contains("Trademark")) {
			href("https://www.arduino.cc/en/trademark");
		} else if (e.target.classList.contains("Contact")) {
			href("https://www.arduino.cc/en/contact-us/");
		} else if (e.target.classList.contains("Distributors")) {
			href("https://store.arduino.cc/pages/distributors");
		} else if (e.target.classList.contains("careers")) {
			href(
				"https://careers.arduino.cc/?_gl=1*gd1cpv*_gcl_au*MTUwODA0NTc5OC4xNzI3MTkyNzgy*FPAU*MTUwODA0NTc5OC4xNzI3MTkyNzgy*_ga*MTQ4OTIwNjgyNi4xNzI3MTkyNzcx*_ga_NEXN8H46L5*MTcyNzM3NTQxOC43LjEuMTcyNzM3Njg5Ni4wLjAuMTcwODQ5NzEwMg..*_fplc*M1lsWTNjMjRhdG5paDh4c3NPeTZwRk4yaGpRVmFjSXowbUROT2lSRmVZd3VUYVhkbDUwWnlGR3BmaFgyJTJGdGtjVHRVZnh5eDY1RmcyQ1RQd3dxWHFkSFozUDlMWGdURGppTEMzVU5Sek9XYTZnc2NidyUyRnpYUG1wdUxjcnVoUSUzRCUzRA.."
			);
		} else if (e.target.classList.contains("Whistleblowing")) {
			href("https://whistleblowersoftware.com/secure/GruppoArduino");
		} else if (e.target.classList.contains("TermsService")) {
			href("https://www.arduino.cc/en/terms-conditions");
		} else if (e.target.classList.contains("Privacy")) {
			href("https://www.arduino.cc/en/privacy-policy");
		} else if (e.target.classList.contains("Security")) {
			href("https://www.arduino.cc/en/security/");
		}
	});
});
