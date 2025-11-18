const openBtn = document.getElementById('openBtn');
const card = document.getElementById('card');
const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('audio');
const currentTitle = document.getElementById('currentTitle');

openBtn.addEventListener('click', () => {
    card.style.display = "block";
    openBtn.style.display = "none";
    loadSong();
});

function loadSong(){
    audio.src = "audio/loversong.mp3";
}

playBtn.addEventListener('click', () => {
    if(audio.paused){
        audio.play();
        playBtn.textContent = "⏸ Pausar";
    } else {
        audio.pause();
        playBtn.textContent = "▶ Reproducir Canción";
    }
});
