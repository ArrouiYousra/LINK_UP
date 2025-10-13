// api/src/services/companyStore.js
const { randomUUID } = require('crypto');

// Companies
const companies = [];
// Format selon le schéma : { id_company, name, description, website, created_at }

// Find company by id
function findById(id) {
    return companies.find(c => c.id_company === id) || null;
}

// Find company by name
function findByName(name) {
    const searchName = String(name).trim().toLowerCase();
    return companies.find(c => c.name.toLowerCase() === searchName) || null;
}

// Create company
function createCompany({ name, description, website = null }) {
    const company = {
        id_company: randomUUID(),
        name: String(name).trim(),
        description: String(description).trim(),
        website: website ? String(website).trim() : null,
        created_at: new Date().toISOString(),
    };
    companies.push(company);
    return company;
}

// Update company
function updateCompany(id, changes = {}) {
    const company = findById(id);
    if (!company) return null;

    if (changes.name !== undefined) company.name = String(changes.name).trim();
    if (changes.description !== undefined) company.description = String(changes.description).trim();
    if (changes.website !== undefined) company.website = changes.website ? String(changes.website).trim() : null;

    company.updated_at = new Date().toISOString();
    return company;
}

// Remove company
function removeCompany(id) {
    const idx = companies.findIndex(c => c.id_company === id);
    if (idx === -1) return false;
    companies.splice(idx, 1);
    return true;
}

// Get all companies
function getAllCompanies({ page = 1, limit = 20, search = null } = {}) {
    page = Number(page) || 1;
    limit = Number(limit) || 20;

    let filtered = companies;

    if (search) {
        const searchTerm = String(search).toLowerCase();
        filtered = filtered.filter(c => 
            c.name.toLowerCase().includes(searchTerm) || 
            c.description.toLowerCase().includes(searchTerm)
        );
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return { items, page, limit, total };
}

// Export
module.exports = { 
    findById, 
    findByName, 
    createCompany, 
    updateCompany, 
    removeCompany, 
    getAllCompanies 
};
