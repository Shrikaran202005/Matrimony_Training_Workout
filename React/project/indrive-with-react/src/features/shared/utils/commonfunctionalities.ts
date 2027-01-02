export const surgeLevel = (fare: number): string => {
  if (fare < 150) return "Low Demand";
  if (fare < 300) return "Medium Demand";
  return "High Demand";
};


export const titleCase = (text: string): string =>
  text.replace(
    /\w\S*/g,
    (word) => word[0].toUpperCase() + word.slice(1).toLowerCase(),
  );
