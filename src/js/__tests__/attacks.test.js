import { getSpecialAttacks } from "../attacks.js";

test('eexpecting a correctly extracted array with objects', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        }, 
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
          // <- обратите внимание, описание "засекречено"
        }
      ]	
    }
    const expectedObj = [ 
      { id: 8, name: 'Двойной выстрел', icon: 'http://...', description: 'Двойной выстрел наносит двойной урон' }, 
      { id: 9, name: 'Нокаутирующий удар', icon: 'http://...', description: 'Описание недоступно' } ];

    expect(getSpecialAttacks(character)).toStrictEqual(expectedObj);
});
