/**
 * Calculates book condition rating based on 5 condition questions
 * Each question scored 0-3, total score 0-15
 * Rating mapping:
 * 0-2 = 5 stars
 * 3-5 = 4 stars
 * 6-8 = 3 stars
 * 9-11 = 2 stars
 * 12-15 = 1 star
 */

export const calculateConditionRating = (conditionScores) => {
  const {
    tornPages = 0,
    markings = 0,
    coverCondition = 0,
    bindingCondition = 0,
    stains = 0
  } = conditionScores;

  // Ensure values are between 0-3
  const torn = Math.min(Math.max(Number(tornPages), 0), 3);
  const mark = Math.min(Math.max(Number(markings), 0), 3);
  const cover = Math.min(Math.max(Number(coverCondition), 0), 3);
  const binding = Math.min(Math.max(Number(bindingCondition), 0), 3);
  const stain = Math.min(Math.max(Number(stains), 0), 3);

  // Calculate total score
  const totalScore = torn + mark + cover + binding + stain;

  // Map total score to rating (1-5 stars)
  let rating;
  if (totalScore <= 2) {
    rating = 5;
  } else if (totalScore <= 5) {
    rating = 4;
  } else if (totalScore <= 8) {
    rating = 3;
  } else if (totalScore <= 11) {
    rating = 2;
  } else {
    rating = 1;
  }

  return {
    tornPages: torn,
    markings: mark,
    coverCondition: cover,
    bindingCondition: binding,
    stains: stain,
    totalScore,
    rating
  };
};

