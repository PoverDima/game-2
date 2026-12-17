// 1. Батьківський клас Character
class Character {
  // 9. Інкапсуляція властивості здоров'я (приватне поле)
  #hp;

  constructor(name, hp, attackPower) {
    this.name = name;
    this.#hp = hp;
    this.attackPower = attackPower;
  }

  // Геттер для безпечного читання поточного здоров'я
  get hp() {
    return this.#hp;
  }

  // 5. Метод атаки іншого персонажа
  attack(target) {
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(this.attackPower);
    console.log(`Здоров'я ${target.name}: ${target.hp} HP\n`);
  }

  // 6. Метод отримання шкоди (єдиний спосіб змінити #hp)
  takeDamage(damage) {
    this.#hp -= damage;
    if (this.#hp < 0) {
      this.#hp = 0;
    }
  }

  // 7. Метод виведення поточного стану персонажа
  showStatus() {
    console.log(`Персонаж: ${this.name}`);
    console.log(`Здоров'я: ${this.#hp} HP`);
  }

  // 8. Метод перевірки, чи живий персонаж
  isAlive() {
    return this.#hp > 0;
  }
}

// 2. Клас Player, що наслідує Character
class Player extends Character {
  constructor(name, hp = 100, attackPower = 20) {
    super(name, hp, attackPower);
    // 4. Властивість inventory (масив предметів)
    this.inventory = ["меч", "щит", "зілля здоров'я"];
  }

  // Розширюємо батьківський метод без дублювання коду
  showStatus() {
    console.log(`Гравець: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP`);
    console.log(`Інвентар: ${this.inventory.join(", ")}\n`);
  }
}

// 3. Клас Monster, що наслідує Character
class Monster extends Character {
  constructor(name, hp = 80, attackPower = 15) {
    super(name, hp, attackPower);
  }

  showStatus() {
    console.log(`Монстр: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP\n`);
  }
}

// 10. Створення екземплярів класів за допомогою new
const player = new Player("Герой");
const monster = new Monster("Гоблін");

// --- Початок гри ---
console.log("Гра «Битва з монстром» (ООП версія)\n");
player.showStatus();
monster.showStatus();

let round = 1;

// 11. Цикл битви, поки обидва персонажі живі
while (player.isAlive() && monster.isAlive()) {
  console.log(`=== Раунд ${round} ===`);

  // Хід гравця
  player.attack(monster);

  // Перевірка, чи вижив монстр після удару
  if (!monster.isAlive()) {
    break;
  }

  // Хід монстра
  monster.attack(player);

  round++;
}

// 12. Виведення результату битви
if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг героя!`);
}
