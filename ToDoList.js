var input = document.getElementById('tache');
var bouton = document.getElementById('ajouter');
var liste = document.getElementById('liste');
bouton.onclick = function() {
    if (input.value != '') {
    var tache = document.createElement('li');
    tache.innerHTML = input.value;
    var supprimer = document.createElement('button');
    supprimer.innerHTML = '✕';
    var terminer = document.createElement('button');
    terminer.innerHTML = '☑';
    tache.appendChild(terminer);
    tache.appendChild(supprimer);
    liste.appendChild(tache);
    terminer.onclick = function() {
    tache.style.textDecoration = 'line-through';
    };
    supprimer.onclick = function() {
        tache.parentNode.removeChild(tache);
    };
    input.value = '';
}};