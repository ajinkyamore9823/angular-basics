export class AgGridUtils {
  static specialCharOrder = '!@#$%^&*()_+{}:"<>?|[];\',./`~';

  /**
   *
   * customComparatorSymbols
   *  */
  static customComparatorSymbols = (valueA: string, valueB: string): number => {
    const normalize = (value: string): string => {
      return value
        .split('')
        .map((char) => {
          const index = AgGridUtils.specialCharOrder?.indexOf(char);
          return index !== -1 ? String?.fromCharCode(0x20 + index) : char;
        })
        .join('')
        .toLowerCase();
    };
    return normalize(valueA)?.localeCompare(normalize(valueB));
  };

  /**
   *
   * customComparator
   *  */
  static customComparator = (valueA: string, valueB: string) => {
    return valueA?.toLowerCase()?.localeCompare(valueB?.toLowerCase());
  };

  /**
   *
   * numberComparator
   *  */
  static numberComparator = (valueA: any, valueB: any) => {
    // Handle empty strings by treating them as null values
    const a = valueA === '' ? null : parseFloat(valueA);
    const b = valueB === '' ? null : parseFloat(valueB);
    // If both values are null, they are equal
    if (a === null && b === null) return 0;
    // If only a is null, a is considered smaller
    if (a === null) return -1;
    // If only b is null, b is considered smaller
    if (b === null) return 1;
    // Otherwise, compare as numbers
    return a - b;
  };

 static dateComparator = (valueA: string, valueB: string, nodeA: any, nodeB: any) => {
  // Use the raw timestamp for comparison
  const timestampA = nodeA.data.modifiedDateTimestamp;
  const timestampB = nodeB.data.modifiedDateTimestamp;

  if (typeof timestampA !== 'number' || typeof timestampB !== 'number') {
    return 0;
  }

  return timestampB - timestampA; // descending order
};
}
