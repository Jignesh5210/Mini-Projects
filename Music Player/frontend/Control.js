const songs = [
    "../assets/audio/Dhurandhar_Title_Track.mp3",
    "../assets/audio/aari_aari.mp3",
    "../assets/audio/Gehra_Hua.mp3",
    "../assets/audio/Jaan_Se_Guzarte_Hain.mp3",
    "../assets/audio/Vaari_Jaavan.mp3"
];

const songImages = ["../assets/images/Dhurandhar.jpg",
    "../assets/images/Aari Aari.jpg",
    "../assets/images/Gehra Hua.jpg",
    "../assets/images/Jaan Se Guzarte hain.jpg",
    "../assets/images/Vaari jaavan.jpg"];



const previousButton = document.querySelector(".controls button:nth-child(1)");
const playButton = document.querySelector(".controls button:nth-child(2)");
const nextButton = document.querySelector(".controls button:nth-child(3)");

const imageBox = document.querySelector(".image")

const musicName = document.querySelector(".musicName h2")

const currentTimeElement = document.querySelector(".currentTime");
const totalTimeElement = document.querySelector(".totalTime");

const progressBar = document.querySelector(".progressBar");
const progressCircle = document.querySelector(".progressBar .circle");


let indexNumber = 0;
const myAudio = new Audio(songs[indexNumber])

let myImage = songImages[indexNumber];

let songName = songs[indexNumber].split("audio/")[1]



// Play or Pause Song
playButton.addEventListener("click", () => {

    if (playButton.textContent === "Play") {
        imageBox.src = myImage
        musicName.textContent = songName
        myAudio.play()
        playButton.textContent = "Pause"
    } else {
        myAudio.pause()
        playButton.textContent = "Play"
    }

})



// Play Next Song
nextButton.addEventListener("click", () => {

    indexNumber++
    if (indexNumber >= songs.length) {
        indexNumber = 0;
    }


    songName = songs[indexNumber].split("audio/")[1]
    myImage = songImages[indexNumber]
    imageBox.src = myImage
    musicName.textContent = songName

    myAudio.src = songs[indexNumber]
    myAudio.play()
    console.log(indexNumber)


})



// Play Previous Song
previousButton.addEventListener("click", () => {

    indexNumber--

    if (indexNumber < 0) {
        indexNumber = 4;
    }

    songName = songs[indexNumber].split("audio/")[1]
    myImage = songImages[indexNumber]
    imageBox.src = myImage
    musicName.textContent = songName

    myAudio.src = songs[indexNumber]
    myAudio.play()
    console.log(indexNumber)



})



// Music Real-Time Timer
const formatTime = (time) => {
    if (isNaN(time)) return "0:00"
    let minutes = Math.floor(time / 60)
    let seconds = Math.floor(time % 60)
    return `${minutes} : ${seconds < 10 ? "0" : ""}${seconds}`;
}


// Music Real-Time Timer and Progress Bar :- 
myAudio.addEventListener("timeupdate", () => {

    // Raw Seconds and Total Seconds :-
    const currentRaw = myAudio.currentTime;
    const TotalRaw = myAudio.duration;

    const formatedTime = formatTime(currentRaw);
    const formatedTotalTime = formatTime(TotalRaw)


    // Progress Bar :- 
    let check = Math.trunc(currentRaw)
    console.log(check)

    let splitRaw = Math.trunc(TotalRaw)
    console.log(splitRaw)

    let calculate = currentRaw / TotalRaw * 100

    progressBar.style.width = `${calculate}%`


    // Current and Total Time :-
    currentTimeElement.textContent = `${formatedTime}`
    totalTimeElement.textContent = `${formatedTotalTime}`

    console.log(`${formatedTime}`)
})


const progressContainer = progressBar.parentElement;

progressContainer.addEventListener("click", (event) => {

    // 1. Get the exact size and position of the progress container on the screen
    const containerDetails = progressContainer.getBoundingClientRect();
    const width = containerDetails.width;
    const leftOffset = containerDetails.left;

    // 2. Calculate exactly where you clicked inside the bar
    const clickX = event.clientX - leftOffset;

    // 3. Get the total duration of the current song
    const duration = myAudio.duration;

    // 4. Calculate the new time and update the audio!
    myAudio.currentTime = (clickX / width) * duration;
});