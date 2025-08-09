// findC.js
// Run with: node findC.js input.json

const fs = require('fs');

// Function to decode Y from given base and value
function decodeY(yObj) {
    return parseInt(yObj.value, parseInt(yObj.base, 10));
}

// Function to compute constant term using Lagrange interpolation
function lagrangeConstantTerm(points, degree) {
    // Only first degree+1 points are needed
    let selectedPoints = points.slice(0, degree + 1);

    let c = 0;
    for (let i = 0; i <= degree; i++) {
        let xi = selectedPoints[i].x;
        let yi = selectedPoints[i].y;
        let term = yi;

        for (let j = 0; j <= degree; j++) {
            if (j !== i) {
                term *= (0 - selectedPoints[j].x) / (xi - selectedPoints[j].x);
            }
        }

        c += term;
    }

    return c;
}

// Main execution
function main() {
    if (process.argv.length < 3) {
        console.error("Usage: node findC.js <input.json>");
        process.exit(1);
    }

    const fileName = process.argv[2];
    let rawData;

    try {
        rawData = fs.readFileSync(fileName, 'utf8');
    } catch (err) {
        console.error("Error reading file:", err);
        process.exit(1);
    }

    let jsonData;
    try {
        jsonData = JSON.parse(rawData);
    } catch (err) {
        console.error("Error parsing JSON:", err);
        process.exit(1);
    }

    // Extract keys
    const n = jsonData.keys.n;
    const degree = jsonData.keys.k - 1; // If k is number of points, degree = k-1
    // However, in your problem statement k is polynomial degree, so keep as-is:
    const polyDegree = jsonData.keys.k;

    // Parse points from JSON
    let points = [];

    for (let key in jsonData) {
        if (key !== 'keys') {
            let x = parseInt(key, 10);
            let yDecoded = decodeY(jsonData[key]);
            points.push({ x, y: yDecoded });
        }
    }

    // Sort by x for consistency
    points.sort((a, b) => a.x - b.x);

    // Compute C (constant term)
    const cValue = lagrangeConstantTerm(points, polyDegree - 1); // degree = k-1 points? Check below

    console.log(cValue);
}

// Run the program
main();
