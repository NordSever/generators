export const listChildClassChar = {
    Bowerman: { attack: 25, defence: 25 },
    Swordsman: { attack: 40, defence: 10 },
    Magician: { attack: 10, defence: 40 },
    Daemon: { attack: 10, defence: 40 },
    Undead: { attack: 25, defence: 25 },
    Zombie: { attack: 40, defence: 10 },
};

export class Character {
  constructor(name, type) {
    // if(new.target === Character) {
    //   throw new Error('Класс Character не может быть вызван напрямую, только его наследники');
    // };

    if(typeof name !== 'string' || name.length > 10 || name.length < 2) {

      throw new Error('Имя должно быть строкой от 2 до 10 символов');
    }

    if(!(Object.keys(listChildClassChar).includes(type))) {
      throw new Error('Недопустимый тип персонажа');
    }


    this.name = name;
    this.type = type;

    this.health = 100;
    this.level = 1;

    this.attack = listChildClassChar[type].attack;
    this.defence = listChildClassChar[type].defence;
  }
}

export function createChildClassChar(type) {
  return class extends Character {
    constructor(name) {
      super(name, type);
    }
  };
}

export const Bowerman = createChildClassChar('Bowerman');
export const Swordsman = createChildClassChar('Swordsman');
export const Magician = createChildClassChar('Magician');
export const Daemon = createChildClassChar('Daemon');
export const Undead = createChildClassChar('Undead');
export const Zombie = createChildClassChar('Zombie');

// class Bowerman extends Character {
//   constructor(name) {
//     super(name, 'Bowerman');
//   }
// };

// class Swordsman extends Character {
//   constructor(name) {
//     super(name, 'Swordsman');
//   }
// };

// class Magician extends Character {
//   constructor(name) {
//     super(name, 'Magician');
//   }
// };

// class Daemon extends Character {
//   constructor(name) {
//     super(name, 'Daemon');
//   }
// };

// class Undead extends Character {
//   constructor(name) {
//     super(name, 'Undead');
//   }
// };

// class Zombie extends Character {
//   constructor(name) {
//     super(name, 'Zombie');
//   }
// };

















