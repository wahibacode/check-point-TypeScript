interface vehicule {
    make:string;
    model:string;
    year:number;
    start():void;// méthode qui ne renvoie rien (void)
}

class voiture implements vehicule {
  make: string;
  model: string;
  year: number;

  // Le constructeur sert à initialiser les propriétés
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implémentation de la méthode start()
  start(): void {
    console.log("car engine started");
  }
  
}
const V1 = new voiture("Porsh", "cayenne", 2025);
V1.start(); // Affiche : "car engine started"
console.log('Marque:',V1.make);
console.log('MModèle:',V1.model)
console.log('Anné:',V1.year)
V1.start();
