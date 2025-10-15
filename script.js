var form = document.querySelector('#add-form');
var inputTitle = document.querySelector('#title');
var inputMinutes = document.querySelector('#minutes');
var filmList = document.querySelector('#film-list');
var totalP = document.querySelector('#total');

// Räkna initialt om det redan finns li (valfritt)
var rutorInit = document.querySelectorAll('#film-list li');
var initialSumma = 0;
rutorInit.forEach(function(item){
  initialSumma += Number(item.dataset.minutes || item.textContent) || 0;
});
totalP.textContent = initialSumma;

form.addEventListener('submit', function(e) {
  e.preventDefault();

  var title = inputTitle.value.trim();
  var minutes = inputMinutes.value.trim();

  if (title !== '' && minutes !== '') {
    var minTal = Number(minutes);
    if (Number.isNaN(minTal)) {
      return;
    }

    var li = document.createElement('li');
    li.textContent = title + ' — ' + minTal; 
    li.dataset.minutes = minTal;             
    filmList.appendChild(li);

    inputTitle.value = '';
    inputMinutes.value = '';

    var rutorLi = document.querySelectorAll('#film-list li');
    var summa = 0;
    rutorLi.forEach(function(item){
      summa += Number(item.dataset.minutes) || 0;
    });

    totalP.textContent = 'Total tid:' + summa;
  }
});


