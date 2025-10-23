function getUrlParams() {
    let params = new URLSearchParams(window.location.search)
        return{
            id: params.get('id'),
            type: params.get('type')
    }
}

function chercherItemParType(xmlDoc, itemId, itemType) {
    //on va rechercher l'element dans notre xml par son type (films, series, etc...)
    let items = xmlDoc.getElementsByTagName(itemType);
    
    // Parcours la listes des items

    for (let i = 0; i < items.length; i++) {
        let item = items[i];
        
        // on verifie si item a un attribut id
        if (item.hasAttribute('id') && item.getAttribute('id') === itemId) {
          return item;
        }
    }
    return null;
}

function chargerItemDetail() {
  // creer un nouvele objet XMLHttpRequest
  let params = getUrlParams();
  let itemId = params.id;
  let itemType = params.type;
  let xhr = new XMLHttpRequest();

  // configurer une requete
  // utiliser la methode 'GET' = pour récuper des données
  // le nom du fichiers a charger
  // - true = requete asynchrone (ne bloque pas le navigateur et l'execution du code)
  xhr.open("GET", "netflop.xml", true);

  // définir le gestionnaire d'evenement pour le chargement
  xhr.onload = function () {
    // vérification si la requete réussi
    // status 200 = OK (succès)

    if (xhr.status === 200) {
      // parse le XML avec DOMParser
      // on crée une instance de DOMParser
      let parser = new DOMParser();
      // Parse le texte XML reçu et convertir en document XML
      let xmlDoc = parser.parseFromString(xhr.responseText, "text/xml");

      // Afficher les différentes catégories
     let item = chercherItemParType(xmlDoc, itemId,itemType);
     afficherDetail(item);

     console.log(item);

      //console.log(xmlDoc);
    } else {
      console.error("erreur lors du chargement du fichier XML");
     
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

function afficherDetail(item) {
  // creer le contenaur de la carte
  // creer une div pour la carte
  let card = document.createElement("div");
  card.className = "card";

  // extraire du XML

  // recuperer le nom depuis la balise <nom>
  let nom = item.getElementsByTagName("nom")[0].textContent;

  // recuperer le genre depuis la balise <genre>
  let genre = item.getElementsByTagName("genre")[0].textContent;

  // recuperer le réalisateur depuis la balise <realisateur>
  let realisateur = item.getElementsByTagName("realisateur")[0].textContent;

  // recuperer la date de sortie de puis la balise  <dateSortie>
  let dateSortie = item.getElementsByTagName("dateSortie")[0].textContent;

  // recuperer le résumé depuis la balise <resumer>
  // trim() = supprimer les espaces au début et à la fin
  let resumer = item.getElementsByTagName("resumer")[0].textContent.trim();

  // recuperer l'url de l'image depuis la base <url>
  let url = item.getElementsByTagName("url")[0].textContent;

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
  resumerElement.innerHTML = "<strong>Résumé: </strong>" + resumer;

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


let itemId = item.getAttribute('id');
console.log("id = ", itemId);
 
// Récupérer le nom de la balise XML pour déterminer la catégorie
let itemType = item.tagName.toLowerCase();  

 
// Vérifier que l'id existe avant de rendre la card cliquable









let maDiv = document.getElementById('detail');
maDiv.appendChild(card);
  // on retourne la carte complete
 // return card;
}

console.log(chargerItemDetail());