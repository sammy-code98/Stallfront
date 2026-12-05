export const formatCountDown = (counter: number) => {
  return counter < 10 ? `0${counter}` : `${counter}`;
};
