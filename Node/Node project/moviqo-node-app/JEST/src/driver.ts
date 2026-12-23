export interface Driver {
  driverId: number;
  driverName: string;
  experienceYears: number;
  rating: number;
}


export function getDriverRating(rating: number): string {
  if (rating >= 4.5) {
    return "Excellent";
  }


  if (rating >= 3.5) {
    return "Good";
  }


  if(rating ==0)
    return "Poor"
 
  return "Average";
}


export function calculateExperienceBonus(years: number): number {
  return years * 1000;
}
