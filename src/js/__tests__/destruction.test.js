
import { extractSpecialAttacks } from '../../index'; 

describe('Функция extractSpecialAttacks', () => {
  it('обрабатывает атаки с описанием', () => {
    const character = {
      special: [{ id: 1, name: 'Обычная атака', icon: '', description: 'Атака обычного уровня' }]
    };
    const result = extractSpecialAttacks(character);
    expect(result).toEqual([{
      id: 1,
      name: 'Обычная атака',
      icon: '',
      description: 'Атака обычного уровня'
    }]);
  });

  it('добавляет "Описание недоступно" при отсутствии описания', () => {
    const character = {
      special: [{ id: 2, name: 'Тайная техника', icon: '' }]
    };
    const result = extractSpecialAttacks(character);
    expect(result).toEqual([{
      id: 2,
      name: 'Тайная техника',
      icon: '',
      description: 'Описание недоступно'
    }]);
  });

  it('работает с пустым списком атак', () => {
    const character = { special: [] };
    const result = extractSpecialAttacks(character);
    expect(result).toEqual([]);
  });

  it('правильно обрабатывает несколько атак', () => {
    const character = {
      special: [
        { id: 3, name: 'Первая атака', icon: '', description: 'Простая атака' },
        { id: 4, name: 'Вторая атака', icon: '' }
      ]
    };
    const result = extractSpecialAttacks(character);
    expect(result).toEqual([
      { id: 3, name: 'Первая атака', icon: '', description: 'Простая атака' },
      { id: 4, name: 'Вторая атака', icon: '', description: 'Описание недоступно' }
    ]);
  });
});