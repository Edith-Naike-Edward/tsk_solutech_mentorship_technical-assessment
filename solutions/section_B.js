/**
 * Returns the top 3 services sorted by rating in descending order
 * @param {Array} services - Array of service objects with name and rating
 * @returns {Array} Top 3 services sorted by rating (highest first)
 */
function getTop3Services(services) {
    // Input validation
    if (!Array.isArray(services) || services.length === 0) {
        return [];
    }
    
    // Sort services by rating in descending order and take top 3
    return services
        .filter(service => service.name && typeof service.rating === 'number') // Validate data
        .sort((a, b) => b.rating - a.rating) // Sort descending by rating
        .slice(0, 3); // Take only top 3
}

// Test with the provided example
const services = [
    { "name": "Tutoring", "rating": 4.6 },
    { "name": "Food Delivery", "rating": 4.9 },
    { "name": "Tech Support", "rating": 4.3 },
    { "name": "Child Care", "rating": 4.8 }
];

const result = getTop3Services(services);
console.log("Top 3 Services:", result);

// Expected Output:
// [
//   { "name": "Food Delivery", "rating": 4.9 },
//   { "name": "Child Care", "rating": 4.8 },
//   { "name": "Tutoring", "rating": 4.6 }
// ]
