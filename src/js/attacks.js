export function getSpecialAttacks(object) {
  const { special } = object;
  const [...rest] = special;
  return rest.map(({ id, name, icon, description = 'Описание недоступно' }) => ({
    id, name, icon, description
  }));
};
