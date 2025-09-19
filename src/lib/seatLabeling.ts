export const getSeatLabel = (
  index: number, 
  totalSeats: number, 
  labelingId: string, 
  startAtVal: number = 1, 
  direction: boolean = false
): string => {
  if (labelingId === 'none' || !labelingId) return '';

  let middleIndex = Math.floor(totalSeats / 2);
  let adjustedStartAtVal = startAtVal !== undefined ? startAtVal : 1;
  let adjustedIndex = direction ? totalSeats - 1 - index : index;

  switch (labelingId) {
    case 'sequential':
      return ((adjustedIndex + adjustedStartAtVal)).toString();
    case 'odd':
      adjustedStartAtVal = startAtVal % 2 === 0 ? startAtVal + 1 : startAtVal;
      return (2 * adjustedIndex + adjustedStartAtVal).toString();
    case 'even':
      if (startAtVal === 0) startAtVal = 2;
      adjustedStartAtVal = startAtVal % 2 !== 0 ? startAtVal + 1 : startAtVal;
      return (2 * adjustedIndex + adjustedStartAtVal).toString();
    case 'middleOutReverse':
      if (middleIndex % 2 === 0) middleIndex += 1;
      if (adjustedIndex < middleIndex) {
        if (startAtVal === 0) startAtVal = 1;
        adjustedStartAtVal = startAtVal % 2 === 0 ? startAtVal + 1 : startAtVal;
        return (2 * (middleIndex - adjustedIndex) + (adjustedStartAtVal) - 2).toString();
      } else {
        if (startAtVal === 0) startAtVal = 1;
        adjustedStartAtVal = startAtVal % 2 !== 0 ? startAtVal + 1 : startAtVal;
        return (2 * (adjustedIndex - middleIndex + 1) + (adjustedStartAtVal - 2)).toString();
      }
    case 'middleOut':
      if (middleIndex % 2 === 0) middleIndex += 1;
      if (adjustedIndex < middleIndex) {
        return (2 * adjustedIndex + 1).toString();
      } else {
        const position = totalSeats - adjustedIndex - 1;
        return ((position * 2) + 2).toString();
      }
    case 'alphabetUpper':
      return String.fromCharCode(65 + (adjustedIndex % 26));
    case 'alphabetLower':
      return String.fromCharCode(97 + (adjustedIndex % 26));
    default:
      return '';
  }
};