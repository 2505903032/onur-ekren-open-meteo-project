// Utility functions

/**
 * Sorts an array of city objects by name.
 * @param {Array} list - List of cities.
 * @param {string} direction - 'az' or 'za'.
 * @returns {Array} - Sorted list.
 */
export function sortCities(list, direction) {
    if (direction === 'az') {
        return list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (direction === 'za') {
        return list.sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
}

/**
 * Filter duplicate cities by name.
 * @param {Array} data - Raw API data.
 * @returns {Array} - Unique list of cities.
 */
export function filterUniqueCities(data) {
    const uniqueList = [];
    const seenNames = new Set();

    data.forEach(city => {
        if (!seenNames.has(city.name)) {
            uniqueList.push(city);
            seenNames.add(city.name);
        }
    });
    return uniqueList;
}
