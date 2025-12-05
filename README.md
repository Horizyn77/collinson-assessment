# Minimum Cars Needed – Algorithm Challenge

## Problem
A group of friends arrives in multiple cars.  
Each car has:
- P[i] = number of people currently in it  
- S[i] = number of seats available in that car  

People can move between cars.  
The goal is to find the **minimum number of cars needed** to fit everyone.

---

## Approach

1. Sum all people across all cars.
2. Sort the cars by seat count, from largest to smallest.
3. "Fill" the cars with the most seats first.
4. Count how many cars are needed until all people fit.

This way, we use the **fewest cars possible**.

---

## How to Run

node test.js