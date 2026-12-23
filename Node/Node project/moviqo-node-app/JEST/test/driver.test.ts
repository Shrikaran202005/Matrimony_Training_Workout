import { getDriverRating, calculateExperienceBonus } from "../src/driver";


describe("Driver Service Tests", () => {
  test("should return Excellent for rating 4.5", () => {
    const result = getDriverRating(4.5);


    expect(result).toBe("Excellent");
  });


  test("should return Good for rating 4.0", () => {
    const result = getDriverRating(4.0);


    expect(result).toBe("Good");
  });


  test("should return Average for rating 3.0", () => {
    const result = getDriverRating(3.0);


    expect(result).toBe("Average");
  });
  test("should return Average rating for rating 0 ",()=>{
    const result = getDriverRating(0);
    expect(result).toBe("Poor")


  })


  test("should calculate experience bonus correctly", () => {
    const result = calculateExperienceBonus(5);


    expect(result).toBe(5000);
  });
});


