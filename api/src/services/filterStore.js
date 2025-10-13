// api/src/services/filterStore.js
const { randomUUID } = require('crypto');

// Filters
const filters = [];
// Format selon le schéma : { id_filter, filter_name }

// Create filter
function createFilter(filter_name) {
    // Check if the filter already exists
    const existing = filters.find(f => f.filter_name.toLowerCase() === filter_name.toLowerCase());
    if (existing) {
        return { error: 'Ce filtre existe déjà' };
    }

    const filter = {
        id_filter: randomUUID(),
        filter_name: String(filter_name).trim(),
    };
    filters.push(filter);
    return filter;
}

// Get all filters
function getAllFilters() {
    return filters.sort((a, b) => a.filter_name.localeCompare(b.filter_name));
}

// Find filter by id
function findById(id) {
    return filters.find(f => f.id_filter === id) || null;
}

// Find filter by name
function findByName(name) {
    const searchName = String(name).toLowerCase();
    return filters.find(f => f.filter_name.toLowerCase() === searchName) || null;
}

// Update filter
function updateFilter(id, newName) {
    const filter = findById(id);
    if (!filter) return null;

    // Check if the new name already exists
    const existing = filters.find(f => 
        f.id_filter !== id && f.filter_name.toLowerCase() === newName.toLowerCase()
    );
    if (existing) {
        return { error: 'This filter name already exists' };
    }

    filter.filter_name = String(newName).trim();
    filter.updated_at = new Date().toISOString();
    return filter;
}

// Remove filter
function removeFilter(id) {
    const idx = filters.findIndex(f => f.id_filter === id);
    if (idx === -1) return false;
    filters.splice(idx, 1);
    return true;
}

// Create default filters
function createDefaultFilters() {
    const defaultFilters = [
        'CDI', 'CDD', 'Stage', 'Freelance', 'Temps partiel', 'Temps plein',
        'Remote', 'Présentiel', 'Hybride',
        'Débutant', 'Intermédiaire', 'Senior', 'Expert',
        'Tech', 'Marketing', 'Ventes', 'RH', 'Finance', 'Design',
        'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nantes', 'Lille',
        '0-2 ans', '2-5 ans', '5-10 ans', '10+ ans'
    ];

    defaultFilters.forEach(filterName => {
        const existing = findByName(filterName);
        if (!existing) {
            createFilter(filterName);
        }
    });
}

// Create default filters
createDefaultFilters();

// Export
module.exports = { 
    createFilter, 
    getAllFilters, 
    findById, 
    findByName, 
    updateFilter, 
    removeFilter 
};