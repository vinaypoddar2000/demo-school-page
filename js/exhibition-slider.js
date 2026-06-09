const exhibitionTrack =
 document.querySelector(
   ".preschedule__track"
 );

let exhibitionIndex = 0;

function moveExhibition() {

  exhibitionIndex++;

  exhibitionTrack.style.transform =
   `translateX(-${exhibitionIndex * 100}%)`;

}

setInterval(moveExhibition, 6000);