const schoolCards =
 document.querySelector(
   ".choose-school__grid"
 );

if(window.innerWidth < 768){

  schoolCards.classList.add(
    "choose-school__grid--slider"
  );

}