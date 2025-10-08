const { randomUUID } = require('crypto');

const companies = [];
// Format : { id, name, description, website, created_at }

function createCompany({ name, description, website }) {
    const company = {
        id: randomUUID(),
        name: String(name).trim(),
        description: String(description).trim(),
        website: website ? String(website).trim() : null,
        created_at: new Date().toISOString(),
    };
    companies.push(company);
    return company;
}

function findById(id) {
    return companies.find(c => c.id === id) || null;
}

function getAllCompanies({ page = 1, limit = 20 } = {}) {
    page = Number(page) || 1;
    limit = Number(limit) || 20;
    const start = (page - 1) * limit;
    
    const total = companies.length;
    const items = companies.slice(start, start + limit);
    
    return { items, page, limit, total };
}

function updateCompany(id, changes = {}) {
    const company = findById(id);
    if (!company) return null;
    
    if (changes.name !== undefined) company.name = String(changes.name).trim();
    if (changes.description !== undefined) company.description = String(changes.description).trim();
    if (changes.website !== undefined) company.website = changes.website ? String(changes.website).trim() : null;
    
    company.updated_at = new Date().toISOString();
    return company;
}

function removeCompany(id) {
    const idx = companies.findIndex(c => c.id === id);
    if (idx === -1) return false;
    companies.splice(idx, 1);
    return true;
}

module.exports = { 
    createCompany, 
    findById, 
    getAllCompanies, 
    updateCompany, 
    removeCompany 
};
