
import React, { useState } from "react";

function EMICalculator() {

  // Input states
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");

  // Result states
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  // Error state
  const [error, setError] = useState("");

  // EMI calculation function
  const calculateEMI = () => {

    // Reset previous results and errors
    setError("");
    setEmi(null);
    setTotalInterest(null);
    setTotalPayment(null);

    // Check empty inputs
    if (
      loanAmount.trim() === "" ||
      interestRate.trim() === "" ||
      tenure.trim() === ""
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // Convert input strings into numbers
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    // Validate numeric values
    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years)
    ) {
      setError("Please enter valid numeric values.");
      return;
    }

    // Validate loan amount
    if (principal <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    // Validate interest rate
    if (annualRate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    // Validate tenure
    if (years <= 0) {
      setError("Tenure must be greater than zero.");
      return;
    }

    // Convert years into months
    const numberOfMonths = years * 12;

    if (
      !Number.isSafeInteger(numberOfMonths) ||
      numberOfMonths <= 0
    ) {
      setError("Please enter a valid loan tenure.");
      return;
    }

    // Convert annual interest rate into monthly rate
    const monthlyRate = annualRate / (12 * 100);

    let monthlyEMI;

    // Handle zero interest rate
    if (monthlyRate === 0) {

      monthlyEMI = principal / numberOfMonths;

    } else {

      const power = Math.pow(
        1 + monthlyRate,
        numberOfMonths
      );

      monthlyEMI =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    // Calculate total payment and interest
    const total = monthlyEMI * numberOfMonths;

    const interest = total - principal;

    // Check calculation results
    if (
      !Number.isFinite(monthlyEMI) ||
      !Number.isFinite(total) ||
      !Number.isFinite(interest)
    ) {
      setError("Unable to calculate EMI. Please check your inputs.");
      return;
    }

    // Update result states
    setEmi(monthlyEMI);
    setTotalInterest(interest);
    setTotalPayment(total);
  };

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <div>
      <h1>Loan EMI Calculator</h1>

      {/* Loan Amount */}
      <div>
        <label>Loan Amount (₹)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          placeholder="Enter loan amount"
        />
      </div>

      {/* Interest Rate */}
      <div>
        <label>Annual Interest Rate (%)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          placeholder="Enter interest rate"
        />
      </div>

      {/* Loan Tenure */}
      <div>
        <label>Loan Tenure (Years)</label>

        <input
          type="number"
          min="0"
          step="any"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="Enter tenure in years"
        />
      </div>

      {/* Calculate Button */}
      <button onClick={calculateEMI}>
        Calculate EMI
      </button>

      {/* Error Message */}
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* Calculation Results */}
      {emi !== null && (
        <div>
          <h2>Calculation Results</h2>

          <p>
            Monthly EMI: {formatCurrency(emi)}
          </p>

          <p>
            Total Interest: {formatCurrency(totalInterest)}
          </p>

          <p>
            Total Payment: {formatCurrency(totalPayment)}
          </p>
        </div>
      )}

    </div>
  );
}

export default EMICalculator;
