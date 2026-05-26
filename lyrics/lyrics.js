function setup() {
    createCanvas(windowWidth, windowHeight);
    background(255);
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight, true);
}

function getTime() {
    // let milliseconds = millis();
    // let seconds = (milliseconds / 1000);
    // let minutes = seconds % 60;
    // let hours = minutes % 60

    let milliseconds = millis() % 1000;

    let seconds = (millis() / 1000) % 60;
    seconds = Math.floor(seconds)

    let minutes = floor((millis() / 1000) / 60);
    minutes = Math.floor(minutes);

    return new timestamp(minutes, seconds, milliseconds);
}

class timestamp {
    constructor(minutes, seconds, milliseconds) {
        this.milliseconds = milliseconds;
        this.seconds = seconds;
        this.minutes = minutes;
    }

    toString() {
        return `${this.minutes < 10 ? '0' : ''}${this.minutes}:${this.seconds < 10 ? '0' : ''}${this.seconds}.${this.milliseconds}`
    }
}

let lyrics = [
    { "timestamp": new timestamp("00", "18", "831"), "lyric": "(Here, deploy)" },
    { "timestamp": new timestamp("00", "22", "461"), "lyric": "(Here, ooh, deploy)" },
    { "timestamp": new timestamp("00", "23", "631"), "lyric": "Tear squeezed out the petrified" },
    { "timestamp": new timestamp("00", "26", "381"), "lyric": "Mouth said that a love won't die" },
    { "timestamp": new timestamp("00", "28", "904"), "lyric": "Between those teeth is a rotten lie" },
    { "timestamp": new timestamp("00", "31", "786"), "lyric": "Exasperation hit me like a thousand sighs" },
    { "timestamp": new timestamp("00", "35", "004"), "lyric": "Suggest that I whack your light" },
    { "timestamp": new timestamp("00", "37", "840"), "lyric": "Complex intellectualite" },
    { "timestamp": new timestamp("00", "40", "362"), "lyric": "Behind that smack is a simple pain" },
    { "timestamp": new timestamp("00", "43", "246"), "lyric": "But simple is wrong inside of your noble brain" },
    { "timestamp": new timestamp("00", "46", "096"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("00", "51", "814"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("00", "57", "480"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("01", "03", "207"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("01", "54", "630"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("02", "00", "309"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("02", "06", "032"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("02", "11", "817"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("03", "28", "923"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("03", "34", "653"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("03", "40", "373"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("03", "46", "024"), "lyric": "Rolling in the nonsense, deploy the fantasy" },
    { "timestamp": new timestamp("00", "48", "880"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("00", "54", "602"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("01", "00", "322"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("01", "06", "045"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("01", "57", "416"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("02", "03", "147"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("02", "08", "882"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("03", "31", "761"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("03", "37", "460"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("03", "43", "180"), "lyric": "For the horrors I find hard to believe" },
    { "timestamp": new timestamp("01", "09", "112"), "lyric": "It's over, no need to take cover" },
    { "timestamp": new timestamp("01", "14", "921"), "lyric": "It's over, no need to take cover" },
    { "timestamp": new timestamp("01", "20", "651"), "lyric": "It's over, no need to take cover" },
    { "timestamp": new timestamp("01", "26", "380"), "lyric": "It's over, no need to take cover" },
    { "timestamp": new timestamp("01", "11", "846"), "lyric": "I know what the psyche means (Huh)" },
    { "timestamp": new timestamp("01", "17", "398"), "lyric": "I know what the psyche means (Huh)" },
    { "timestamp": new timestamp("01", "23", "302"), "lyric": "I know what the psyche means (Huh)" },
    { "timestamp": new timestamp("01", "30", "066"), "lyric": "I know what the psyche means (Huh)" },
    { "timestamp": new timestamp("01", "32", "117"), "lyric": "I know what the psyche means (Huh)" },
    { "timestamp": new timestamp("01", "35", "001"), "lyric": "Sophisticate since I turned sixteen (Huh-whoa)" },
    { "timestamp": new timestamp("01", "37", "464"), "lyric": "Read that book 'til my face turned blue" },
    { "timestamp": new timestamp("01", "40", "360"), "lyric": "And ran down the street, screaming \"Look what I can do\"" },
    { "timestamp": new timestamp("01", "43", "766"), "lyric": "Go ahead, try to catch me now" },
    { "timestamp": new timestamp("01", "46", "427"), "lyric": "Run faster than the past (Wow!)" },
    { "timestamp": new timestamp("01", "48", "808"), "lyric": "Every little glimpse I get, I knock a notch on the bed" },
    { "timestamp": new timestamp("01", "51", "455"), "lyric": "Close my eyes, deny it just like my mama did" },
    { "timestamp": new timestamp("02", "14", "570"), "lyric": "For the horrors I find hard to believe (Oh)" },
    { "timestamp": new timestamp("03", "48", "919"), "lyric": "For the horrors I find hard to believe (Oh)" },
    { "timestamp": new timestamp("02", "17", "823"), "lyric": "It's over, no need to take cover (Ah, oh, wow)" },
    { "timestamp": new timestamp("02", "23", "208"), "lyric": "It's over, no need to take cover (Wow, ah)" },
    { "timestamp": new timestamp("02", "28", "887"), "lyric": "It's over, no need to take cover (Wow, oh, ah)" },
    { "timestamp": new timestamp("03", "57", "617"), "lyric": "It's over, no need to take cover (Wow, oh, ah)" },
    { "timestamp": new timestamp("04", "03", "112"), "lyric": "It's over, no need to take cover (Wow, oh, ah)" },
    { "timestamp": new timestamp("02", "35", "005"), "lyric": "It's over, no need to take cover (Wow)" },
    { "timestamp": new timestamp("02", "40", "308"), "lyric": "But, I-I-I" },
    { "timestamp": new timestamp("02", "41", "615"), "lyric": "Live so simple, on the si-i-ide" },
    { "timestamp": new timestamp("02", "44", "640"), "lyric": "Takin' my love up on a ri-i-ide" },
    { "timestamp": new timestamp("02", "47", "484"), "lyric": "Hidin' the part nobody hi-i-ides" },
    { "timestamp": new timestamp("02", "58", "935"), "lyric": "Hidin' the part nobody hi-i-ides" },
    { "timestamp": new timestamp("02", "50", "319"), "lyric": "I wonder why, I wonder why-oh-y" },
    { "timestamp": new timestamp("02", "53", "066"), "lyric": "I keep my secrets outsi-i-ide" },
    { "timestamp": new timestamp("02", "56", "050"), "lyric": "Airin' em out, now open wi-i-de" },
    { "timestamp": new timestamp("03", "01", "776"), "lyric": "Am I a lie?" },
    { "timestamp": new timestamp("03", "26", "501"), "lyric": "I'm not the same (I'm the same)" },
    { "timestamp": new timestamp("03", "52", "095"), "lyric": "It's over, no need to take cover (Wow, oh, wow)" },
    { "timestamp": new timestamp("04", "09", "270"), "lyric": "It's over, no need to take cover (Wow, deploy)" },
];

function draw() {
    fill(25);

    textFont("Helvetica");
    textSize(60);

    let currentLyric;
    let lastLyric;

    lyrics.forEach(lyric => {
        if (
            lyric.timestamp.milliseconds <= getTime().milliseconds
            && lyric.timestamp.milliseconds >= getTime().milliseconds
            && lyric.timestamp.seconds <= getTime().seconds
            && lyric.timestamp.seconds >= getTime().seconds
            && lyric.timestamp.minutes <= getTime().minutes
            && lyric.timestamp.minutes >= getTime().minutes
        ) {
            lastLyric = currentLyric;
            currentLyric = lyric.lyric;
        }
    });

    if (currentLyric != undefined) {
        if (currentLyric != lastLyric) {
            background(255);
        }

        text(currentLyric, 20, 80);
    }
}