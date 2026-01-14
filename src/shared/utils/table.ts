export const getTableColumnSort = (value, prevValue, column) => {
  if (typeof value[column] === 'string') {
    return value[column].localeCompare(prevValue[column]);
  }

  if (typeof value[column] === 'number') {
    return value[column] - prevValue[column];
  }

  if (typeof value[column] === 'boolean') {
    const valueA = value[column] ? 1 : 0;
    const valueB = prevValue[column] ? 1 : 0;

    return valueA - valueB;
  }

  return undefined;
};
