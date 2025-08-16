var voiture = /** @class */ (function () {
    // Le constructeur sert à initialiser les propriétés
    function voiture(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implémentation de la méthode start()
    voiture.prototype.start = function () {
        console.log("car engine started");
    };
    return voiture;
}());
var V1 = new voiture("Porsh", "cayenne", 2025);
V1.start(); // Affiche : "car engine started"
console.log('Marque:', V1.make);
console.log('MModèle:', V1.model);
console.log('Anné:', V1.year);
V1.start();
