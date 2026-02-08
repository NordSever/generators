import Team from "./classes/team";
import {Character} from "./classes/character";
import {Bowerman, Swordsman, Magician, Daemon, Undead, Zombie } from "./classes/character";

const test = new Team();

test.addAll(
    new Bowerman('Лучник-1'),
    new Swordsman('Мечник-2'),
    new Magician('Маг-3'),
    new Daemon('Демон-4'),
    new Undead('Нежить-5'),
    new Zombie('Зомби-6')
);

alert(`Имена команды: ${[...test].map(char => char.name)}`);

const iterator = test[Symbol.iterator]();
console.log('Тип первого персонажа:', iterator.next().value.type); 
console.log('Тип второго персонажа:', iterator.next().value.type);

for (let person of test) {
  if(!(person instanceof Character)){
    console.log(`${person.name} некорректный персонаж`);
  }
}
