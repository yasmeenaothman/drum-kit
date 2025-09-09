//handle click event on the buttons
document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", function () {
    let audioPath;

    //u can use this instead button
    this.classList.toggle("color");
    makeSoundWithAnimation(button.innerHTML);
  });
});

//handle keydown event
window.addEventListener("keydown", (event) => {
  makeSoundWithAnimation(event.key);
});

//function to make a sound
function makeSoundWithAnimation(char) {
  switch (char) {
    case "w":
      playAudio("./sounds/crash.mp3");
      break;
    case "a":
      playAudio("./sounds/kick-bass.mp3");
      break;
    case "s":
      playAudio("./sounds/snare.mp3");
      break;
    case "d":
      playAudio("./sounds/tom-1.mp3");
      break;
    case "j":
      playAudio("./sounds/tom-2.mp3");
      break;
    case "k":
      playAudio("./sounds/tom-3.mp3");
      break;
    case "l":
      playAudio("./sounds/tom-4.mp3");

    default:
      console.log(char);
  }
  makeAnimation(char);
}

//function to play audio
function playAudio(path) {
  let audio = new Audio(path);
  audio.play();
}

//function to make like animation when click on btn or press on key
function makeAnimation(char) {
  let activeBtn = document.querySelector("." + char);
  activeBtn.classList.add("pressed");
  setTimeout(() => activeBtn.classList.remove("pressed"), 100);
}
