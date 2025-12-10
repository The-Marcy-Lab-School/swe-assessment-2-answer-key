class Pokemon {
  static allPokemon = [];

  #health = 100;
  #level = 1;

  constructor(name, type) {
    this.name = name;
    this.type = type;
    Pokemon.allPokemon.push(this);
  }

  // Getter methods for private fields
  getHealth() {
    return this.#health;
  }

  getLevel() {
    return this.#level;
  }

  // Alternative: Using get syntax (bonus points)
  get health() {
    return this.#health;
  }

  get level() {
    return this.#level;
  }

  levelUp() {
    this.#level++;
    this.#health += 10;
    console.log(`${this.name} leveled up to level ${this.#level}!`);
  }

  isFainted() {
    return this.#health <= 0;
  }

  attack(targetPokemon) {
    const damage = 10 * this.#level;
    targetPokemon.#health -= damage;
    console.log(`${this.name} attacked ${targetPokemon.name}!`);
  }

  static getTotalPokemon() {
    return Pokemon.allPokemon.length;
  }

  static findByName(name) {
    return Pokemon.allPokemon.find(pokemon => pokemon.name === name);
  }
}

// Test code
const charizard = new Pokemon("Charizard", "Fire");
const squirtle = new Pokemon("Squirtle", "Water");

// 1. Checking instance properties
console.log(charizard); // Pokemon { name: "Charizard", type: "Fire" }
console.log(squirtle); // Pokemon { name: "Squirtle", type: "Water" }

// 2. Leveling up a Pokemon
squirtle.levelUp(); // Squirtle leveled up to level 2!
squirtle.levelUp(); // Squirtle leveled up to level 3!
squirtle.levelUp(); // Squirtle leveled up to level 4!

// 3. Checking the level
console.log(squirtle.getLevel()); // 4
// OR if you use the get syntax
console.log(squirtle.level); // 4

// 4. Checking on health
console.log(squirtle.getHealth());   // Should be 130 (100 + 10*3)
// OR if you use the get syntax
console.log(squirtle.health);   // Should be 130

// 5. Attacking until one faints
while (!charizard.isFainted()) {
  squirtle.attack(charizard);
}
console.log("Charizard has fainted!");
console.log(charizard.isFainted()); // true

// 6. Finding a Pokemon instance
console.log(Pokemon.findByName("Charizard")); // Pokemon { name: "Charizard", type: "Fire" }

// 7. Viewing count of all Pokemon
console.log("Total Pokemon:", Pokemon.getTotalPokemon()); // 2

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Pokemon };
}