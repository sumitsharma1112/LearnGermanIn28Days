
function toggleDay(el){
  const card = el.closest('.day-card');
  card.classList.toggle('open');
}
function checkQ(btn, type){
  const opts = btn.parentElement.querySelectorAll('.quiz-option');
  opts.forEach(o=>o.disabled=true);
  btn.classList.add(type);
}
function checkFill(inputId, ans, revealId){
  const val = document.getElementById(inputId).value.trim().toLowerCase();
  if(val===ans.toLowerCase()){
    document.getElementById(revealId).classList.add('show');
  } else {
    alert("Try again!");
  }
}

function finishDay(day){
 localStorage.setItem("day"+day,"done");
 alert("🔥 Aaj ka kaam complete! Kal Day "+(day+1));
}

function haptic(){
 if(navigator.vibrate){navigator.vibrate(10);}
}
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('service-worker.js');
}
