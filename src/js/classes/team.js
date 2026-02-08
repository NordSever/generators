import {Character} from './character';

export default class Team {
  constructor() {
    this.members = new Set();
  }

  *[Symbol.iterator]() {
    for (let member of this.members) {
      yield member;
    }
    // Можно расскоментировать другой вариант - будет то же самое
    // yield* this.members;
    
  }

  add(objChar) {
    if(!(objChar instanceof Character)) {
      throw new Error(`Объект ${objChar} не является экземпляром Character`);
    }

    if(this.members.has(objChar) ) {
      throw new Error('Этот персонаж уже добавлен')
    }

    // Вариант если проверки has недостаточно,
    // вместо неё нужно заменить на проверку по имени объекта

    // for (let member of this.members) {
    //   if (member.name === objChar.name) {
    //     throw new Error('Этот персонаж уже добавлен');
    //   }
    // }

    this.members.add(objChar);
  }

  addAll(...someObjsChar) {
    for(let objChar of someObjsChar){
      if(objChar instanceof Character) {
          this.members.add(objChar)
          // Если нужна проверка по имени,
          // то нужно расскоментировать код для add() 
          // и заменить предыдущию строку на следующий код:
          // 
          // try{
          //   this.add(objChar);
          // } catch(e) {
          //   if(!(e.message === 'Этот персонаж уже добавлен')){
          //     throw e;
          //   }
          // }
      }    
    }
  }

  toArray() {
    return [...this.members];
  }
}