var audio = document.getElementById("song");
var playbtn = document.getElementById("playpause");
var prevBtn = document.getElementById("prev");
var nextBtn = document.getElementById("next");
var progressbar = document.getElementById("progressbar");
var songImage = document.getElementById("song-img");
var artistName = document.getElementById("song-artist");
var songTitle = document.getElementById("song-title");
var thumb  = document.getElementById("thumb");
var slider = document.getElementById("range-slider");

var startTime = document.getElementById("start-time");
var totalTime = document.getElementById("total-time");

let songPlaying = false;
let songId = 0;

const Images = [
                "gulimata-song.jpg",
                "isq-ka-raja.jpg",
                "kalaastar-yoyo-honey-singh.jpg",
                "kalank-by-arjit-singh.jpg",
                "Rihaayi Hustle 2.0.jpg"
            ];

const Songs = [
                "gulimata.mp3",
                "ishq_ka_raja.mp3",
                "Kalaastar.mp3",
                "kalank.mp3",
                "rihaayi_by_paradox.mp3"    
            ];

const Artists = [
                "Saad Lamjarred",
                "Addy Nagar",
                "Yo Yo Honey Singh",
                "Arijit Singh",
                "Paradox"
            ];

const Titles = [
                "Gulimata Arabic Song",
                "Ishq Ka Raja",
                "KalaaStar By Honey Singh",
                "Kalank",
                "Rihaayi"
            ];
// function for playing the song
playbtn.addEventListener('click',()=>{

    songPlaying ? audio.pause():audio.play();
    playbtn.innerHTML = songPlaying ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>'
    songPlaying ? songImage.classList.remove("spin-img") : songImage.classList.add("spin-img");
    songPlaying = !songPlaying;
})

function loadSongData(){
    audio.load();
    audio.src = "media/" + Songs[songId];
    songImage.src = "images/" + Images[songId];
    songTitle.innerText = Titles[songId];
    artistName.innerText = Artists[songId];

    audio.addEventListener('loadeddata',()=>{
        setTime(totalTime, audio.duration);
    })
}



// next button function
nextBtn.addEventListener('click', ()=>{
    songId++;
    if(songId > Songs.length - 1)
    {
      songId = 0;  
    }
    
    loadSongData();
    switchSong();
})

prevBtn.addEventListener('click', ()=>{
    songId--;
    if(songId < 0)
    {
        songId = Songs.length - 1;
    }
    
    loadSongData();
    switchSong();
})

function switchSong(){
    if(songPlaying==true)
    {
        audio.play();
    }
}

audio.addEventListener('timeupdate',()=>{
    var currentAudioTime = Math.floor(audio.currentTime);
    var currentTimePercent = (currentAudioTime/audio.duration) * 100 + "%";

    setTime(startTime, currentAudioTime);
    setTime(totalTime,audio.duration);

    thumb.style.left = currentTimePercent;
    slider.style.width = currentTimePercent;
    // console.log(currentTimePercent);
})

function setTime(output, input){
    var minutes = Math.floor(input/60);
    var seconds = Math.floor(input%60);
    if(seconds<10)
    {
        output.innerHTML = minutes + ":0" + seconds;
    }
    else{
        output.innerHTML = minutes + ":" + seconds;
    }
}

loadSongData();
