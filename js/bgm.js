const bgmDatabase = {
    title: { title: "The Infinite Canopy", file: "audio/1.The_Infinite_Canopy.mp3", unlocked: () => true },
    a:     { title: "The Core Unfolding", file: "audio/2.The_Core_Unfolding.mp3", unlocked: () => player.a.unlocked },
    b:     { title: "The Geometry of Creationr", file: "audio/3.The_Geometry_of_Creation.mp3", unlocked: () => player.b && player.b.unlocked },
};

let currentAudio = null;
let currentTrackId = "";
let manualTrackId = null;
let bgmVolume = 0.5;

function playBGM(trackId) {
    if (!bgmDatabase[trackId] || currentTrackId === trackId) return;
    
    if (currentAudio) {
        currentAudio.pause();
    }
    currentTrackId = trackId;
    currentAudio = new Audio(bgmDatabase[trackId].file);
    currentAudio.loop = true;
    currentAudio.volume = bgmVolume;
    currentAudio.play().catch(() => {});
}

function updateBGM() {
    if (manualTrackId) {
        playBGM(manualTrackId);
        return;
    }
    let target = bgmDatabase[player.tab] ? player.tab : "title";
    playBGM(target);
}

function getCurrentBGMTitle() {
    return bgmDatabase[currentTrackId] ? bgmDatabase[currentTrackId].title : "None";
}

document.addEventListener("click", () => {
    if (currentAudio && currentAudio.paused) {
        currentAudio.play().catch(() => {});
    }
});

setInterval(updateBGM, 100);

document.addEventListener("click", () => {
    if (currentAudio && currentAudio.paused) {
        currentAudio.play().catch(() => {});
    }
});

function setBGMVolume(val) {
    bgmVolume = parseFloat(val);
    if (currentAudio) {
        currentAudio.volume = bgmVolume;
    }
    let label = document.getElementById("bgm-vol-label");
    if (label) {
        label.innerText = Math.round(bgmVolume * 100) + "%";
    }
}
