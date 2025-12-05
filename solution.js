function minCarsNeeded(P, S) {
  // Calculate total number of people
  const totalPeople = P.reduce((sum, people) => sum + people, 0);

  // Sort seat counts in descending order
  const sortedSeats = [...S].sort((a, b) => b - a);

  let remainingPeople = totalPeople;
  let carsUsed = 0;

  // Use the largest cars first until all people are accommodated
  for (const seats of sortedSeats) {
    if (remainingPeople <= 0) break;
    remainingPeople -= seats;
    carsUsed++;
  }

  return carsUsed;
}

module.exports = minCarsNeeded;