const isBlank = (value) => value === null || value === undefined || value === '';

const compareValues = (a, b) => {
  if (typeof a === 'string' && typeof b === 'string') {
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
  }
  if (a < b) return -1;
  return a > b ? 1 : 0;
};

// Blank values stay last in both directions.
const sortRows = (rows, column, direction) => {
  const getValue = column.sortValue ?? ((row) => row[column.key]);
  const sign = direction === 'desc' ? -1 : 1;

  return [...rows].sort((rowA, rowB) => {
    const a = getValue(rowA);
    const b = getValue(rowB);
    if (isBlank(a) || isBlank(b)) return Number(isBlank(a)) - Number(isBlank(b));
    return sign * compareValues(a, b);
  });
};

export default sortRows;
