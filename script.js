function chargerNetflopXml() {
    // creer un nouvele objet XMLHttpRequest
    let xhr = new XMLHttpRequest();

    // configurer une requete
    // utiliser la methode 'GET' = pour récuper des données
    // le nom du fichiers a charger
    // - true = requete asynchrone (ne bloque pas le navigateur et l'execution du code)
    xhr.open('GET', 'netflop.xml', true);

    // définir le gestionnaire d'evenement pour le chargement
    xhr.onload = function () {
        // vérification si la requete réussi
        // status 200 = OK (succès)

        if(xhr.status === 200) {

             // parse le XML avec DOMParser
             // on crée une instance de DOMParser
             let parser = new DOMParser();
             // Parse le texte XML reçu et convertir en document XML
             let xmlDoc = parser.parseFromString(xhr.responseText, 'text/xml');

             // Afficher les différentes catégories
             afficherFilmsXML(xmlDoc);
             afficherSeriesXML(xmlDoc);
             afficherDocumentairesXML(xmlDoc);
             afficherMangaXML(xmlDoc);
             afficherAnimeXML(xmlDoc);
             afficherShowXML(xmlDoc);
             afficherConcertXML(xmlDoc);

             console.log(xmlDoc);

        } else {
            console.error('erreur lors du chargement du fichier XML');
            console.error('status :', xhr.status);
            console.error('message :', xhr.statusText);
        }
    }

    

    // gérer les erreurs réseau
    xhr.onerror = function () {
        console.error('erreur réseau lors du chargement du fichier xml');
        alert("Impossible de charger les données. Vérifier votre connexion !");
        
    }
    // envoyer la requete
    xhr.send();
}


// chargerNetflopXml();


/**
 *  Fonction pour afficher les films depuis le document XML
 * @param {Document} xmlDoc Document XML parsé par DOMParser
 */

function afficherFilmsXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("films-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Films";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let films = xmlDoc.getElementsByTagName('film');
    console.log(films);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < films.length; i++) {
        let filmCard = creerCarteXML(films[i]);
        container.appendChild(filmCard);
    }



}

function afficherSeriesXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("series-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Séries";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Series = xmlDoc.getElementsByTagName('serie');
    console.log(Series);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Series.length; i++) {
        let SeriesCard = creerCarteXML(Series[i]);
        container.appendChild(SeriesCard);
    }



}

function afficherDocumentairesXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("documentaires-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Documentaires";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Documentaires = xmlDoc.getElementsByTagName('documentaire');
    console.log(Documentaires);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Documentaires.length; i++) {
        let DocumentairesCard = creerCarteXML(Documentaires[i]);
        container.appendChild(DocumentairesCard);
    }



}


function afficherMangaXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("manga-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Mangas";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Mangas = xmlDoc.getElementsByTagName('manga');
    console.log(Mangas);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Mangas.length; i++) {
        let MangasCard = creerCarteXML(Mangas[i]);
        container.appendChild(MangasCard);
    }



}


function afficherAnimeXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("anime-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Animes";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Animes = xmlDoc.getElementsByTagName('anime');
    console.log(Animes);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Animes.length; i++) {
        let AnimesCard = creerCarteXML(Animes[i]);
        container.appendChild(AnimesCard);
    }



}



function afficherShowXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("show-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Show";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Shows = xmlDoc.getElementsByTagName('show');
    console.log(Shows);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Shows.length; i++) {
        let ShowsCard = creerCarteXML(Shows[i]);
        container.appendChild(ShowsCard);
    }



}



function afficherConcertXML(xmlDoc) {
    // Récuperer le conteneur HTML ou afficher les films
    let container = document.getElementById("concert-container");

    // creer un titre pour la section
    let titre = document.createElement("h2");
    titre.textContent = "Concerts";
    container.appendChild(titre);

    // Récuperer TOUS les Elements <film> du XML
    // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
    let Concerts = xmlDoc.getElementsByTagName('concert');
    console.log(Concerts);

    // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
    for (let i = 0; i < Concerts.length; i++) {
        let ConcertsCard = creerCarteXML(Concerts[i]);
        container.appendChild(ConcertsCard);
    }



}



/**
 *  Fonction générique pour creer une carte d'affichage à partir d'un élément XML
 *@param {element} item - element XML (film, série, etc)
 @returns {HTMLElement} - element div representant la carte
 */
function creerCarteXML(item) {
    // creer le contenaur de la carte
    // creer une div pour la carte
    let card = document.createElement("div");
    card.className = "card";

    // extraire du XML
    
    // recuperer le nom depuis la balise <nom>
    let nom = item.getElementsByTagName('nom')[0].textContent;

    // recuperer le genre depuis la balise <genre>
    let genre = item.getElementsByTagName('genre')[0].textContent;

    // recuperer le réalisateur depuis la balise <realisateur>
    let realisateur = item.getElementsByTagName('realisateur')[0].textContent;

    // recuperer la date de sortie de puis la balise  <dateSortie>
    let dateSortie = item.getElementsByTagName('dateSortie')[0].textContent;

    // recuperer le résumé depuis la balise <resumer>
    // trim() = supprimer les espaces au début et à la fin
    let resumer = item.getElementsByTagName('resumer')[0].textContent.trim();

    // recuper l'url de l'image depuis la base <url>
    let url = item.getElementsByTagName('url')[0].textContent;

    // creer un element img pour afficher l'image
    let img = document.createElement('img');

    // définir la source de l'image
    img.src = url;
    img.alt = nom;
    img.className = 'card-image';


    // creer  le conteneur pour les informations
    // creer une div pour contenir toutes les informations textuelles
    let infoDiv = document.createElement('div');
    infoDiv.className = 'card-info';

    // creer le titre
    // creer un element h3 pour titre
    let titreElement = document.createElement('h3');
    titreElement.textContent = nom;

    // creer l'element genre 
    // creer un paragraphe pour le genre

    let genreElement = document.createElement('p');
    // innerHTML permet d'inserer du html
    genreElement.innerHTML = '<strong>Genre:</strong>' + genre;

    // creer l'element realisateur
    // creer un paragraphe pour le realisateur
    let realisateurElement = document.createElement('p')
    realisateurElement.innerHTML = "<strong> Realisateur</strong>" + realisateur;


    // creer l'element date de sortie
    // creer un paragraphe pour la date de sortie
    let dateElement = document.createElement('p');
    dateElement.innerHTML = "<strong> date de sortie</strong>" + dateSortie;

    // creer le conteneur du resumé
    // creer une div pour contenir le résumé et le bouton
    let resumeContainer = document.createElement('div');
    resumeContainer.className = 'resume-container';

    // creer l'element résumé
    // creer le paragraphe pour le résumé
    let resumerElement = document.createElement('p');
    resumerElement.className = 'resume';
    resumerElement.innerHTML = "<strong>Résumé :</strong>" + resumer;

    // ajouter le résumé au conteneur
    resumeContainer.appendChild(resumerElement);

    // verifier si le résumé dépasse 4 lignes
    // on utiliser le setTimeout pour laisser le dom se mettre à jour
    // permettre aussi de mesurer la hauteur réelle

    // assembler tous les elements
    // ajouter tous les elements au conteneur d'informations
    infoDiv.appendChild(titreElement);
    infoDiv.appendChild(genreElement);
    infoDiv.appendChild(realisateurElement);
    infoDiv.appendChild(dateElement);
    infoDiv.appendChild(resumeContainer);

    // on ajoute l'image et les informations à la carte
    card.appendChild(img);
    card.appendChild(infoDiv);

    // on retourne la carte complete
    return card;



}


/**
 * Charger les données lorsque le dom est completement charger
 * DOMContentLoaded = evenement déclenché lorsque le DOM est charger
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log("Le DOM est chargé, lancement de netflop avec DOMParser...");
    // executer la function chargerNetflopXml
    chargerNetflopXml();
})