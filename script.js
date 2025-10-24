function chargerNetflopXml() {
  // creer un nouvele objet XMLHttpRequest
  let xhr = new XMLHttpRequest();
 
  // configurer une requete
  // utiliser la methode 'GET' = pour récuper des données
  // le nom du fichiers a charger
  // - true = requete asynchrone (ne bloque pas le navigateur et l'execution du code)
  xhr.open("GET", "netflop.json", true);
 
  // définir le gestionnaire d'evenement pour le chargement
  xhr.onload = function () {
    // vérification si la requete réussi
    // status 200 = OK (succès)
 
    if (xhr.status === 200) {
      // parse le XML avec DOMParser
      // on crée une instance de DOMParser
      let data = JSON.parse(xhr.responseText);
 
      console.log(data);
 
      // Afficher les différentes catégories
      afficherFilmsXML(data.netflop.films.film);
      afficherSeriesXML(data.netflop.series.serie);
      afficherDocumentairesXML(data.netflop.documentaires.documentaire);
      afficherMangaXML(data.netflop.mangas.manga);
      afficherAnimeXML(data.netflop.animes.anime);
      afficherShowXML(data.netflop.shows.show);
      afficherConcertXML(data.netflop.concerts.concert);
 
      console.log(xmlDoc);
    } else {
      console.error("erreur lors du chargement du fichier XML");
      console.error("status :", xhr.status);
      console.error("message :", xhr.statusText);
    }
  };
 
  // gérer les erreurs réseau
  xhr.onerror = function () {
    console.error("erreur réseau lors du chargement du fichier xml");
    alert("Impossible de charger les données. Vérifier votre connexion !");
  };
  // envoyer la requete
  xhr.send();
}
 
// chargerNetflopXml();
 
/**
 *  Fonction pour afficher les films depuis le document XML
 * @param {Document} xmlDoc Document XML parsé par DOMParser
 */
 
function afficherFilmsXML(films) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("films-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Films Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
  // let films = xmlDoc.getElementsByTagName("film");
  console.log(films);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < films.length; i++) {
    let filmCard = creerCarteXML(films[i], "film");
    container.appendChild(filmCard);
  }
}
 
function afficherSeriesXML(series) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("series-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Séries Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
 
  console.log(series);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < series.length; i++) {
    let seriesCard = creerCarteXML(series[i], "serie");
    container.appendChild(seriesCard);
  }
}
 
function afficherDocumentairesXML(documentaires) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("documentaires-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Documentaires Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
 
  console.log(documentaires);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < documentaires.length; i++) {
    let documentairesCard = creerCarteXML(documentaires[i], "documentaire");
    container.appendChild(documentairesCard);
  }
}
 
function afficherMangaXML(mangas) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("mangas-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Mangas Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
  console.log(mangas);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < mangas.length; i++) {
    let mangasCard = creerCarteXML(mangas[i], "manga");
    container.appendChild(mangasCard);
  }
}
 
function afficherAnimeXML(animes) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("animes-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Animes Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
  console.log(animes);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < animes.length; i++) {
    let animesCard = creerCarteXML(animes[i], "anime");
    container.appendChild(animesCard);
  }
}
 
function afficherShowXML(shows) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("show-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Show Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
  console.log(shows);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < shows.length; i++) {
    let showsCard = creerCarteXML(shows[i], "show");
    container.appendChild(showsCard);
  }
}
 
function afficherConcertXML(concerts) {
  // Récuperer le conteneur HTML ou afficher les films
  let container = document.getElementById("concert-container");
 
  // creer un titre pour la section
  let titre = document.createElement("h2");
  titre.textContent = "Concerts Populaires";
  container.appendChild(titre);
 
  // Récuperer TOUS les Elements <film> du XML
  // getElementsByTagName() retourne une collection de tous les élements avec ce nomde balise
  console.log(concerts);
 
  // parcourir tous les films ( attention films est un HTMLCollection, ducoup pas un vrai tableau !)
  for (let i = 0; i < concerts.length; i++) {
    let concertsCard = creerCarteXML(concerts[i], "concert");
    container.appendChild(concertsCard);
  }
}
 
/**
 *  Fonction générique pour creer une carte d'affichage à partir d'un élément XML
 *@param {element} item - element XML (film, série, etc)
 @returns {HTMLElement} - element div representant la carte
 */
function creerCarteXML(item, itemType) {
  // creer le contenaur de la carte
  // creer une div pour la carte
  let card = document.createElement("div");
  card.className = "card";
 
  // extraire du XML
 
  // recuperer le nom depuis la balise <nom>
  let nom = item.nom;
 
  // recuperer le genre depuis la balise <genre>
  let genre = item.genre;
 
  // recuperer le réalisateur depuis la balise <realisateur>
  let realisateur = item.realisateur;
 
  // recuperer la date de sortie de puis la balise  <dateSortie>
  let dateSortie = item.dateSortie;
 
  // recuperer le résumé depuis la balise <resumer>
  // trim() = supprimer les espaces au début et à la fin
  let resumer = item.resumer;
 
  // recuperer l'url de l'image depuis la base <url>
  let url = item.url;
 
  // creer un element img pour afficher l'image
  let img = document.createElement("img");
 
  // définir la source de l'image
  img.src = url;
  img.alt = nom;
  img.className = "card-image";
 
  // creer  le conteneur pour les informations
  // creer une div pour contenir toutes les informations textuelles
  let infoDiv = document.createElement("div");
  infoDiv.className = "card-info";
 
  // creer le titre
  // creer un element h3 pour titre
  let titreElement = document.createElement("h3");
  titreElement.textContent = nom;
 
  // creer l'element genre
  // creer un paragraphe pour le genre
 
  let genreElement = document.createElement("p");
  // innerHTML permet d'inserer du html
  genreElement.innerHTML = "<strong>Genre: </strong>" + genre;
 
  // creer l'element realisateur
  // creer un paragraphe pour le realisateur
  let realisateurElement = document.createElement("p");
  realisateurElement.innerHTML = "<strong>Realisateur: </strong>" + realisateur;
 
  // creer l'element date de sortie
  // creer un paragraphe pour la date de sortie
  let dateElement = document.createElement("p");
  dateElement.innerHTML = "<strong>Date de sortie: </strong>" + dateSortie;
 
  // creer le conteneur du resumé
  // creer une div pour contenir le résumé et le bouton
  let resumeContainer = document.createElement("div");
  resumeContainer.className = "resume-container";
 
  // creer l'element résumé
  // creer le paragraphe pour le résumé
  let resumerElement = document.createElement("p");
  resumerElement.className = "resume";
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
 
  let itemId = item.id;
  // console.log("id = ", itemId);
 
  // Récupérer le nom de la balise XML pour déterminer la catégorie
 
  // Vérifier que l'id existe avant de rendre la card cliquable
  if (itemId && itemType) {
    // Ajouter l'événement au clic
    card.onclick = function () {
      // Rediriger vers la page détail avec l'id et le type dynamiques
      window.location.href = `./details.html?id=${itemId}&type=${itemType}`;
    };
  }
 
  // on retourne la carte complete
  return card;
}
 
/**
 * Charger les données lorsque le dom est completement charger
 * DOMContentLoaded = evenement déclenché lorsque le DOM est charger
 */
document.addEventListener("DOMContentLoaded", function () {
  console.log("Le DOM est chargé, lancement de netflop avec JSON.parse...");
  // executer la function chargerNetflopXml
  chargerNetflopXml();
});
 