var prompt = require('prompt-sync')();


// CHALLENGE 01 :

// let voiture = {
//     marque : "Toyota",
//     modele : "Camry",
//     annee  : "2012"
// };

// console.log(voiture.marque);
// console.log(voiture.annee);

// voiture.colore = "vert";
// console.log(voiture);
// delete voiture.modele;
// console.log(voiture);



// CHALLENGE 02 :

// let etudiant = {
//     nom : "souhayb",
//     age : 26
// }

// function sePrenster(nom,age){
// return console.log('bonjour je mappele '+ nom + ' je suis ' + age + ' ans');
// }

// sePrenster(etudiant.nom,etudiant.age);



// ********************
// let personnes= {
//     nom : "souhayb",
//     age : 26,
//     sexe : "homme"

// }

// for(let personne_key in personnes){
//     console.log(personne_key + ':' + personnes[personne_key])
// }



//********************************************** */
// let classe = {
//     etudients:['sami','ayoub','amine']
// };

// function afficherEtudient(ss){
// return console.log(ss);
// };
// afficherEtudient(classe.etudients)


// ****************************************

// let livres = [{
//     titre:'THE MIRACLE MORNING',
//     autore:'souhayb hadi',
//     annee:2012

// },{
//    titre:'EAT THAT FROG',
//     autore:'JHON',
//     annee:2015

// },
// {
//    titre:'UNLIMITED POWER',
//     autore:'YAMAKA',
//     annee:2345

// }];

// for(let i = 0 ; i < livres.length;i++){
//     console.log(livres[i].titre)
// }


// function trouverLivre(title){
//     let foundItem;
//     for(let i = 0 ; i < livres.length ; i++){
//        if(title == livres[i].titre){
//         foundItem = livres[i];
//        }
//     }
//     return console.log(foundItem);
// }

// trouverLivre('EAT THAT FROG')



// CHALLENGE 03 :

// let entreprise = {
//     adress:{
//         rue:'rue mohammed 6',
//         ville:'beni mellal',
//         codePostal:3456
//     }
// };

// let produits =[{
//     nom :'pc protable',
//     prix : 20000,
//     quantity : 20
// },{
//     nom :'sories',
//     prix : 10 ,
//     quantity : 2
// },{
//     nom :'keyboards',
//     prix : 120 ,
//     quantity : 30
// }] ;

// let total = [];
// for(let i = 0; i < produits.length;i++){
//  total.push('total of produit ' + produits[i].nom + ' est : ' + produits[i].prix * produits[i].quantity + '\n'); 
 
// }
// console.log(total.join(''))



// ******************************************

// class Animal {
//   constructor(name, type) {
//     this.name = name;
//     this.type = type;
//   }
//   parler() {
//     console.log('parler...')
//   }
// }

// let dog = new Animal('dog','dobirman');

// let dog2 = new Animal('dog','jaski');
// console.log(dog);
// console.log(dog2);


//*************************************** */


// let employees = [
//   {
//     name: "Ali Benali",
//     age: 29,
//     position: "Software Developer",
//     department: "IT",
//     salary: 4500
//   },
//   {
//     name: "Sara Haddad",
//     age: 34,
//     position: "Project Manager",
//     department: "Management",
//     salary: 6000
//   },
//   {
//     name: "Youssef El Amrani",
//     age: 25,
//     position: "UI/UX Designer",
//     department: "Design",
//     salary: 3800
//   },
//   {
//     name: "Fatima Zahra",
//     age: 30,
//     position: "HR Specialist",
//     department: "Human Resources",
//     salary: 4000
//   },
//   {
//     name: "Omar Bensalem",
//     age: 27,
//     position: "Data Analyst",
//     department: "Analytics",
//     salary: 4200
//   }
// ];

// for(let i = 0 ; i < employees.length ; i++){
//     if(employees[i].salary > 3000){
//         console.log(employees[i].name)
//     }
// }



//***************************************** */

// let voiture = {
//     marque : "Toyota",
//     modele : "Camry",
//     annee  : "2012"
// };


// function cloner(obj){
//     return {...obj}
// }

// cloner(console.log(voiture))

// function cloner(obj){
//     let newObj = {};
//     return newObj = obj
// }

// cloner(console.log(voiture))
