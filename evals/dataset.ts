export const qualificationCases = [
  { id: "valid-specialist", expected: true, result: true, companyTypeExpected: "Specialist", companyTypeResult: "Specialist", supportedClaims: 5, totalClaims: 5, duplicate: false },
  { id: "valid-retailer", expected: true, result: true, companyTypeExpected: "Retailer", companyTypeResult: "Retailer", supportedClaims: 4, totalClaims: 5, duplicate: false },
  { id: "invalid-marketplace", expected: false, result: false, companyTypeExpected: "Marketplace", companyTypeResult: "Marketplace", supportedClaims: 4, totalClaims: 4, duplicate: false },
  { id: "invalid-inactive", expected: false, result: false, companyTypeExpected: "Retailer", companyTypeResult: "Retailer", supportedClaims: 2, totalClaims: 3, duplicate: false },
  { id: "borderline-outdoor", expected: true, result: false, companyTypeExpected: "Retailer", companyTypeResult: "Retailer", supportedClaims: 3, totalClaims: 5, duplicate: false },
  { id: "duplicate-brand", expected: true, result: true, companyTypeExpected: "Distributor", companyTypeResult: "Distributor", supportedClaims: 4, totalClaims: 4, duplicate: true },
];
