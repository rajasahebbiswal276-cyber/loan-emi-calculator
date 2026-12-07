
# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React.js.

## Features

- Enter loan amount.
- Enter annual interest rate.
- Enter loan tenure in years.
- Calculate monthly EMI.
- Calculate total interest payable.
- Calculate total payment.
- Input validation.
- Handles zero interest rate.
- Indian currency formatting.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite

## EMI Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:
- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly installments

For zero interest:

EMI = Principal / Number of Months

## Installation

1. Clone the repository:

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project:

   cd loan-emi-calculator

3. Install dependencies:

   npm install

4. Start the application:

   npm run dev

## Author

Rajasaheb Biswal
