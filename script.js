const cities = [
  { name: "Paris", lat: 48.85, lon: 2.35 },
  { name: "Lyon", lat: 45.75, lon: 4.85 },
  { name: "Marseille", lat: 43.30, lon: 5.37 },
  { name: "Bordeaux", lat: 44.84, lon: -0.57 },
  { name: "Lille", lat: 50.63, lon: 3.06 }
];

const searchInput = document.getElementById("search");

const cityList = document.getElementById("cityList");

const weatherDiv = document.getElementById("weather");
//j'ai ajouter un evenement
searchInput.addEventListener ('click' , async () =>{
  const url = ("https://open-meteo.com/")
  //Envoi de la requête AJAX
  const reponse = await fetch (url);
  //Conversion de la réponse JSON
  const data = await reponse.json();
  // j'ai rajouter les données qui ont été donner 
  const weather = " Paris :https://api.open-meteo.com/v1/forecast?latitude=48.8534&longitude=2.3488&hourly=temperature_2m&current=temperature_2m"; "https://api.open-meteo.com/v1/forecast?latitude=45.7485&longitude=4.8467&hourly=temperature_2m&current=temperature_2m "; "https://api.open-meteo.com/v1/forecast?latitude=43.297&longitude=5.3811&hourly=temperature_2m&current=temperature_2m"; "https://api.open-meteo.com/v1/forecast?latitude=48.3216&longitude=3.2011&hourly=temperature_2m&current=temperature_2m"; "https://api.open-meteo.com/v1/forecast?latitude=50.633&longitude=3.0586&hourly=temperature_2m&current=temperature_2m";
  const cityList = "Paris"; "Lyon" ; "Marseille"; "Bordeaux"; "Lille"; 
});









// TODO : écouter la saisie utilisateur (event input)
// TODO : filtrer les villes selon la saisie
// TODO : afficher la liste des villes correspondantes
// TODO : gérer le clic sur une ville
// TODO : requête AJAX vers Open-Meteo
// TODO : affichage météo dans le DOM
// TODO : gestion de la classe CSS active