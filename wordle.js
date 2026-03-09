let point = 0
score = 0;
let keyBoard = document.getElementById("keyboard");
keyBoard.innerHTML = `<div id="score-box">
            <h1 class="sco" id="highScore"></h1>
            <h1 class="sco" id="score"></h1>
        </div>
        <div class="container-1">
            <button class="key" id="q" value="Q">Q</button>
            <button class="key" id="w" value="W">W</button>
            <button class="key" id="e" value="E">E</button>
            <button class="key" id="r" value="R">R</button>
            <button class="key" id="t" value="T">T</button>
            <button class="key" id="y" value="Y">Y</button>
            <button class="key" id="u" value="U">U</button>
            <button class="key" id="i" value="I">I</button>
            <button class="key" id="o" value="O">O</button>
            <button class="key" id="p" value="P">P</button>
        </div>
        <div class="container-2">
            <button class="key" id="a" value="A">A</button>
            <button class="key" id="s" value="S">S</button>
            <button class="key" id="d" value="D">D</button>
            <button class="key" id="f" value="F">F</button>
            <button class="key" id="g" value="G">G</button>
            <button class="key" id="h" value="H">H</button>
            <button class="key" id="j" value="J">J</button>
            <button class="key" id="k" value="K">K</button>
            <button class="key" id="l" value="L">L</button>
        </div>
        <div class="container-3">
            <button class="key" id="delete" value="X" style="position: relative"><i class="fa-solid fa-delete-left"></i><div id="top-delete" style="position: absolute; top:0; left: 0; height: 100%; width: 100%; z-index:9"></div></button>
            <button class="key" id="z" value="Z">Z</button>
            <button class="key" id="x" value="X">X</button>
            <button class="key" id="c" value="C">C</button>
            <button class="key" id="v" value="V">V</button>
            <button class="key" id="b" value="B">B</button>
            <button class="key" id="n" value="N">N</button>
            <button class="key" id="m" value="M">M</button>
        </div>`
function start() {
    length = 1;
    let key = 2;
    preInput = 0
    for (let i = 0; i <= 4; i++) {
        idName = "letter-" + key;
        letter = "letter-" + length;
        idPre = "letter-" + preInput;
        let parentElement = document.getElementsByTagName("form")[0];
        let newItemElement = document.createElement("input");
        if (key < 7) {
            if (key == 6) {
                idName = ""
            }
            if (preInput == 0) {
                idPre = ""
            }
            newItemElement.setAttribute("onkeyup", `moveToNext(event,this,'${idName}','${idPre}')`,);
            key++;
            preInput++
        }
        newItemElement.setAttribute("class", "word-1");
        newItemElement.setAttribute("id", letter);
        newItemElement.setAttribute("type", "text");
        newItemElement.setAttribute("autofocus", "true")
        newItemElement.setAttribute("maxlength", "1");
        newItemElement.setAttribute("autocomplete", "off")
        parentElement.append(newItemElement);
        if (i == 4) {
            newItemElement = document.createElement("br");
            parentElement.append(newItemElement);
        }
        length++;
    }
    let containRemove = document.getElementById("container");
    let remove = containRemove.parentNode;
    remove.removeChild(containRemove);
    let keyBoard = document.getElementById("keyboard");
    keyBoard.style.display = "grid";
    keyBoard.style.position = "absolute";
    keyBoard.style.marginLeft = "618px";
    keyBoard.style.marginTop = "650px";
    document.body.append(keyBoard);
    let title = document.getElementById("title")
    title.style.display = "inline-block";
    title.style.color = "#70AD69";
    title.style.fontSize = "4.9em";
    title.style.marginLeft = "668px"
    document.body.append(title);
    // console.log(key)
    let scoreElement = document.getElementById("score");
    scoreElement.innerText = "Score:" + score;
    document.getElementById("highScore").innerText = "High Score: " + localStorage.getItem("highest");
    return key;
}
let myButton = document.getElementById("click");

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        on();
    }
});
let maxNum = 775;
let minNum = 0;
let choice = Number(Math.floor((Math.random() * maxNum - minNum) + minNum));
let answerList = ["aback", "abash", "abate", "abide", "abled", "abler", "abode", "abort", "about", "above", "abuse", "abyss", "ached", "aches", "acids", "acing", "acorn", "acres", "acted", "actor", "acute", "adapt", "added", "adept", "admin", "admit", "adobe", "adopt", "adore", "adorn", "adult", "affix", "after", "again", "agape", "agave", "agent", "agers", "agile", "aging", "agony", "agree", "ahead", "ahold", "aided", "aimed", "aioli", "aired", "aisle", "alarm", "alibi", "alien", "align", "alley", "allot", "allow", "alloy", "alone", "along", "aloof", "aloud", "alpha", "altar", "alter", "amass", "amaze", "amber", "amend", "amino", "amiss", "amity", "among", "ample", "angel", "anger", "angle", "angry", "angst", "ankle", "annoy", "antsy", "anvil", "apart", "aphid", "apple", "apply", "apron", "arbor", "areas", "arena", "argue", "array", "arrow", "arson", "artsy", "ashes", "aside", "asked", "asker", "askew", "aspen", "asset", "atlas", "atoms", "atone", "attic", "audio", "audit", "auras", "avoid", "avows", "await", "awake", "award", "aware", "awful", "awoke", "axiom", "bacon", "badge", "badly", "bagel", "baggy", "bails", "baker", "bakes", "balls", "bands", "bangs", "banjo", "banks", "based", "basic", "basil", "basin", "basis", "basks", "baton", "beard", "beast", "began", "begin", "beige", "being", "belay", "belch", "below", "bezel", "bicep", "bidet", "biked", "biker", "binge", "bingo", "birch", "birds", "birth", "bison", "biter", "black", "blade", "blame", "bland", "blank", "bleep", "blend", "blimp", "blind", "bling", "blink", "blitz", "bloat", "block", "blogs", "blood", "bloom", "blown", "blues", "blunt", "blurb", "blurt", "blush", "board", "boast", "boats", "bonds", "bones", "bongo", "books", "booth", "boots", "bored", "botch", "bound", "bowed", "bowel", "bowls", "boxer", "boxes", "brace", "braid", "brain", "brake", "brand", "brass", "brats", "brawl", "brawn", "bread", "break", "brews", "bribe", "brick", "bride", "brief", "brine", "bring", "brink", "brisk", "broad", "broil", "broke", "brood", "brook", "broth", "brown", "brows", "brunt", "brush", "brute", "buddy", "budge", "bugle", "build", "built", "bulbs", "bulge", "bulky", "bunch", "bundt", "bunny", "burly", "burns", "burnt", "burps", "buses", "bushy", "busts", "busty", "buyer", "buzzy", "bytes", "cabin", "cable", "cacao", "cache", "cacti", "caddy", "cadet", "caged", "cages", "cakes", "cakey", "calls", "calms", "camel", "canal", "candy", "canes", "canny", "canoe", "canon", "caper", "capri", "carat", "cared", "cares", "caret", "cargo", "carry", "carts", "carve", "cases", "casks", "caste", "catch", "cater", "cause", "cedar", "cello", "cells", "cents", "chain", "chair", "chalk", "champ", "chant", "chaos", "charm", "chart", "chase", "cheap", "cheat", "check", "cheek", "cheer", "chess", "chest", "chews", "chewy", "chick", "chief", "child", "chill", "chime", "chimp", "chips", "chive", "choir", "choke", "chomp", "chord", "chore", "chose", "chuck", "chugs", "chump", "chunk", "churn", "chute", "cider", "cigar", "cinch", "circa", "cited", "cites", "civic", "civil", "clack", "claim", "clamp", "clams", "clank", "claps", "clash", "clasp", "class", "claws", "clays", "clean", "clear", "cleat", "cleft", "clerk", "click", "cliff", "climb", "clink", "cloak", "clock", "close", "cloth", "clots", "cloud", "clout", "clove", "clown", "cluck", "clued", "clues", "clump", "clunk", "coach", "coast", "cocoa", "coded", "coder", "codes", "coils", "coins", "colic", "colon", "color", "combo", "comes", "comfy", "comic", "comma", "conch", "condo", "coned", "cones", "coney", "conga", "conic", "cooks", "coped", "corgi", "corky", "corny", "costs", "couch", "could", "count", "court", "coven", "cover", "crack", "craft", "cramp", "crane", "crank", "crash", "crass", "crate", "crave", "crawl", "craze", "crazy", "creak", "cream", "creek", "creep", "crept", "crest", "cribs", "cried", "cries", "crime", "crimp", "crisp", "croak", "crook", "cross", "crowd", "crown", "crude", "cruel", "crumb", "crush", "crust", "crypt", "cubby", "cubed", "cubic", "cuffs", "cumin", "cupid", "curbs", "cured", "cures", "curls", "curly", "curry", "curse", "curve", "curvy", "cushy", "cusps", "cuter", "cutie", "cycle", "cynic", "daddy", "daily", "dairy", "daisy", "dance", "dandy", "dared", "dares", "dated", "dates", "daunt", "dazed", "dealt", "death", "debug", "debut", "decaf", "yield", "young", "youth", "yummy", "zesty", "zippy", "zoned", "zones", "zooms", "grant", "input", "empty", "floor", "grass", "issue", "enemy", "fluid", "great", "irony", "enjoy", "focus", "green", "juice", "enter", "force", "gross", "joint", "judge", "metal", "media", "newly", "known", "local", "might", "noise", "label", "logic", "minor", "north", "large", "loose", "minus", "noted", "laser", "lower", "mixed", "novel", "later", "lucky", "model", "nurse", "laugh", "lunch", "money", "occur", "layer", "lying", "month", "ocean", "learn", "magic", "moral", "offer", "lease", "major", "motor", "often", "least", "maker", "mount", "order", "leave", "march", "mouse", "other", "legal", "music", "mouth", "ought", "level", "match", "movie", "paint", "light", "mayor", "needs", "paper", "limit", "meant", "never", "party", "peace", "power", "radio", "round", "panel", "press", "raise", "route", "phase", "price", "range", "royal", "phone", "pride", "rapid", "rural", "photo", "prime", "ratio", "scale", "piece", "print", "reach", "scene", "pilot", "prior", "ready", "scope", "pitch", "prize", "refer", "score", "place", "proof", "right", "sense", "plain", "proud", "rival", "serve", "plane", "prove", "river", "seven", "plant", "queen", "quick", "shall", "plate", "sixth", "stand", "shape", "point", "quiet", "roman", "share", "pound", "quite", "rough", "sharp", "sheet", "spare", "style", "times", "shelf", "speak", "sugar", "tired", "shell", "speed", "suite", "title", "shift", "spend", "super", "today", "shirt", "spent", "sweet", "topic", "shock", "split", "table", "total", "shoot", "spoke", "taken", "touch", "short", "sport", "taste", "tough", "shown", "staff", "taxes", "tower", "sight", "stage", "teach", "track", "since", "stake", "teeth", "trade", "sixty", "start", "texas", "treat", "sized", "state", "thank", "trend", "skill", "steam", "theft", "trial", "sleep", "steel", "their", "tried", "slide", "stick", "theme", "tries", "small", "still", "there", "truck", "smart", "stock", "these", "truly", "smile", "stone", "thick", "trust", "smith", "stood", "thing", "truth", "smoke", "store", "think", "twice", "solid", "storm", "third", "under", "solve", "story", "those", "undue", "sorry", "strip", "three", "union", "sound", "stuck", "threw", "unity", "south", "study", "throw", "until", "space", "stuff", "tight", "upper", "upset", "whole", "waste", "wound", "urban", "whose", "watch", "write", "usage", "woman", "water", "wrong", "usual", "train", "wheel", "wrote", "valid", "world", "where", "yield", "value", "worry", "which", "young", "video", "worse", "while", "youth", "virus", "worst", "white", "worth", "visit", "would", "vital", "voice"]
let ans = answerList[choice];
console.log(answerList);
console.log(ans);
count = 2;
idCount = 1;
number = 1;
let times = 0;
let rule = 0;
let win = 0
key = 7;
async function on() {

    if (win != 5 && rule == 5) {
        console.log("result function triggered!!!!!!");
        let newResult = document.getElementById("result-page");
        newResult.style.display = "inline-block";
        newResult.style.width = "100%";
        newResult.style.height = "100%";
        newResult.style.backgroundColor = "white";
        newResult.style.position = "absolute";
        newResult.style.marginLeft = "-1224px"
        newResult.style.zIndex = 11;
        document.body.append(newResult);

        if (win != 5) {
            document.getElementById("head").innerText = "you lose the match"
        }
        document.getElementById("guess").innerText = "Guess : " + ans;
        document.getElementById("attempt").innerText = "Attempt : " + rule;
    }
    if (win == 5) {
        const allInputs = document.querySelectorAll('input');
        allInputs.forEach(input => {
            if (input.parentNode) {
                input.parentNode.removeChild(input);
            }
        });
        const allBr = document.querySelectorAll('br');
        allBr.forEach(br => {
            if (br.parentNode) {
                br.parentNode.removeChild(br);
            }
        });
        choice = Number(Math.floor((Math.random() * maxNum - minNum) + minNum))
        ans = answerList[choice];
        console.log(ans)
        count = 2;
        idCount = 1;
        number = 1;
        let times = 0;
        rule = 0;
        win = 0;
        length = 1;
        key = 2;
        preInput = 0;
        for (let i = 0; i <= 4; i++) {
            letter = "letter-" + length;
            let parentElement = document.getElementsByTagName("form")[0];
            let newItemElement = document.createElement("input");
            idName = "letter-" + key;
            idPre = "letter-" + preInput;
            if (key < 7) {
                if (key == 6) {
                    idName = "";
                }
                if (preInput == 0) {
                    idPre = "";
                }
                newItemElement.setAttribute("onkeyup", `moveToNext(event,this,'${idName}','${idPre}')`,);
                key++;
                preInput++;
            }
            newItemElement.setAttribute("class", "word-1");
            newItemElement.setAttribute("id", letter);
            newItemElement.setAttribute("type", "text");
            newItemElement.setAttribute("autocomplete", "off");
            newItemElement.setAttribute("maxlength", "1");
            parentElement.append(newItemElement);
            if (i == 4) {
                newItemElement = document.createElement("br");
                parentElement.append(newItemElement);
            }
            length++;
        }
        let newResult = document.getElementById("result");
        newResult.style.display = "none"
        document.body.append(newResult);
        let keyStyle = document.querySelectorAll(".key");
        keyStyle.forEach(dele => {
            dele.removeAttribute("style");
        });

        return;
    }


    className = "word-" + number;
    let word = document.getElementsByClassName(className);
    let userInput = "";
    let arr = {};
    for (let i = 0; i < word.length; i++) {
        let val = word[i].value.trim();
        userInput += val;
    }
    console.log(arr);
    console.log(word1 = userInput.toLowerCase());
    async function isValidWord(word, callback) {
        let url = `https://api.dictionaryapi.dev/api/v2/entries/en/` + word;
        await fetch(url)
            .then((response) => response.json())
            .then((data) => {
                console.log("data", data);
                if (data.title === "No Definitions Found") {
                    callback(false)
                }
                else {
                    callback(true)
                }
            })
            .catch(() => callback(false));
    }
    let m = 1;
    if (userInput.length !== 5) {

        return;
    }
    else {
        await isValidWord(word1, function (valid) {
            if (valid) {
                console.log("true")
            } else {
                m = 3;
            }

        });
        console.log(m);
        if (m === 3) {
            return
        }
    }
    console.log(m);

    times = 0
    let used = {};
    let start = idCount;
    for (let i = 0; i < ans.length; i++) {
        let id = "letter-" + idCount;
        let model = document.getElementById(id);
        let alphabet = word1[i]
        let button = document.getElementById(alphabet)
        console.log(button.style.backgroundColor)
        if (word1[i] === ans[i]) {
            model.style.backgroundColor = "#70AD69";
            button.style.backgroundColor = "#70AD69";
            used[i] = true;
            times++;
            if (times == 5) {
                point += 1;
                console.log("point", point);
            }
        }
        idCount++;
    }
    idCount = start;
    console.log(m);
    for (let i = 0; i < ans.length; i++) {
        let id = "letter-" + idCount;
        let model = document.getElementById(id);
        let alphabet = word1[i]
        let button = document.getElementById(alphabet)
        if (model.style.backgroundColor !== "rgb(112, 173, 105)") {
            let found = false;
            console.log(button.style.backgroundColor)
            for (let j = 0; j < word1.length; j++) {
                if (!used[j] && word1[i] === ans[j]) {
                    model.style.backgroundColor = "orange";
                    if (button.style.backgroundColor !== "rgb(112, 173, 105)") {
                        button.style.backgroundColor = "orange";
                    }
                    used[j] = true;
                    found = true;
                    break;
                }
            }
            if (!found) {
                model.style.backgroundColor = "grey";
                console.log(button.style.backgroundColor)
                if (button.style.backgroundColor !== "rgb(112, 173, 105)" && button.style.backgroundColor !== "rgb(255, 165, 0)") {
                    button.style.backgroundColor = "grey";
                }
            }
        }
        idCount++;
    }
    number++;
    if (times !== 5 && rule !== 4) {
        let name = "word-" + count;
        key += 0;
        for (let i = 0; i <= 4; i++) {
            letter = "letter-" + length;
            idName = "letter-" + key;
            idPre = "letter-" + preInput;
            let parentElement = document.getElementsByTagName("form")[0];
            let newItemElement = document.createElement("input");
            if (i < 5) {
                if (i == 4) {
                    idName = ""
                }
                if (i == 0) {
                    idPre = ""
                }
                newItemElement.setAttribute("onkeyup", `moveToNext(event,this,'${idName}','${idPre}')`,);
                key++;
                preInput++
            }
            newItemElement.setAttribute("class", name);
            newItemElement.setAttribute("id", letter);
            newItemElement.setAttribute("type", "text");
            newItemElement.setAttribute("autocomplete", "off")
            newItemElement.setAttribute("maxlength", "1");
            parentElement.append(newItemElement);
            if (i == 4) {
                newItemElement = document.createElement("br");
                parentElement.append(newItemElement);
            }
            length++;
        }
        count++;

    }
    else {
        let keyBoard = document.getElementById("keyboard");
        keyBoard.innerHTML = `<div id="score-box">
            <h1 class="sco" id="highScore"></h1>
            <h1 class="sco" id="score"></h1>
        </div>
        <div class="container-1">
            <button class="key" id="q" value="Q">Q</button>
            <button class="key" id="w" value="W">W</button>
            <button class="key" id="e" value="E">E</button>
            <button class="key" id="r" value="R">R</button>
            <button class="key" id="t" value="T">T</button>
            <button class="key" id="y" value="Y">Y</button>
            <button class="key" id="u" value="U">U</button>
            <button class="key" id="i" value="I">I</button>
            <button class="key" id="o" value="O">O</button>
            <button class="key" id="p" value="P">P</button>
        </div>
        <div class="container-2">
            <button class="key" id="a" value="A">A</button>
            <button class="key" id="s" value="S">S</button>
            <button class="key" id="d" value="D">D</button>
            <button class="key" id="f" value="F">F</button>
            <button class="key" id="g" value="G">G</button>
            <button class="key" id="h" value="H">H</button>
            <button class="key" id="j" value="J">J</button>
            <button class="key" id="k" value="K">K</button>
            <button class="key" id="l" value="L">L</button>
        </div>
        <div class="container-3">
            <button class="key" id="delete" value="X" style="position: relative"><i class="fa-solid fa-delete-left"></i><div id="top-delete" style="position: absolute; top:0; left: 0; height: 100%; width: 100%; z-index:9"></div></button>
            <button class="key" id="z" value="Z">Z</button>
            <button class="key" id="x" value="X">X</button>
            <button class="key" id="c" value="C">C</button>
            <button class="key" id="v" value="V">V</button>
            <button class="key" id="b" value="B">B</button>
            <button class="key" id="n" value="N">N</button>
            <button class="key" id="m" value="M">M</button>
        </div>`
        console.log("you win")
    }
    rule++
    if (times == 5) {
        console.log(win = 5)
    }
    let dis = document.getElementsByClassName(className)
    for (let i = 0; i < dis.length; i++) {
        dis[i].setAttribute("disabled", "true")
    }

    console.log(rule)
    let highScore = parseInt(localStorage.getItem("highest")) || 0;
    let score = point
    console.log(score)
    if (score >= highScore) {
        highScore = score;
        localStorage.setItem("highest", highScore);
    }
    document.getElementById("score").innerText = "Score:" + score;
    document.getElementById("highScore").innerText = "High score: " + highScore;

    console.log("score", score);
    console.log("hScore", highScore);
    clearColor();
}
function moveToNext(event, currentInput, nextInput, prevInput) {
    console.log(event, currentInput, nextInput, prevInput);
    if (currentInput.value.length === currentInput.maxLength && nextInput) {
        document.getElementById(nextInput).focus();
    }
    else if (event.key === "Backspace" && currentInput.value.length === 0 && prevInput) {
        document.getElementById(prevInput).focus();
    }
}
function again() {
    win = 5;
    score = 0;
    resultpage = document.getElementById("result-page");
    resultpage.style.display = "none";
    document.body.append(resultpage);
    on()
}
let cursor = 1;
keyboard.addEventListener('click', (e) => {
    let value = (e.target.innerText).trim();

    if (value.length == 1 && e.target != document.getElementById("top-delete")) {
        let ele = document.getElementById('letter-' + cursor++);
        if (ele != null) {
            ele.value = value;
        } else { cursor-- }

    } else if (e.target == document.getElementById("top-delete") && cursor != 1) {
        document.getElementById("letter-" + (--cursor)).value = "";
    }
});
function home() {
    location.reload(true);
}