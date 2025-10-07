const { randomUUID } = require('crypto');

const jobs = []; 
// { id, company_id, title, description, location, contract_type, salary_min, salary_max, views, created_at, created_by }

function createJob({ companyId, title, description, location, contractType, salaryMin, salaryMax, createdBy }) {
    const job = {
        id: randomUUID(),
        company_id: companyId || null,
        title: String(title).trim(),
        description: String(description).trim(),
        location: location ? String(location).trim() : null,
        contract_type: contractType ? String(contractType).trim() : null,
        salary_min: Number.isFinite(Number(salaryMin)) ? Number(salaryMin) : null,
        salary_max: Number.isFinite(Number(salaryMax)) ? Number(salaryMax) : null,
        views: 0,
        created_at: new Date().toISOString(),
        created_by: createdBy || null,
    };
    jobs.push(job);
    return job;
}

function findById(id) {
    return jobs.find(j => j.id === id) || null;
}

function searchJobs({ q, location, contractType, page = 1, limit = 20 }) {
    page = Number(page) || 1;
    limit = Number(limit) || 20;

    let filtered = jobs;

    if (q) {
        const s = String(q).toLowerCase();
        filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(s) || j.description.toLowerCase().includes(s)
        );
    }
    if (location) {
        const loc = String(location).toLowerCase();
        filtered = filtered.filter(j => (j.location || '').toLowerCase() === loc);
    }
    if (contractType) {
        const ct = String(contractType).toLowerCase();
        filtered = filtered.filter(j => (j.contract_type || '').toLowerCase() === ct);
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return { items, page, limit, total };
}

function incrementViews(id) {
    const j = findById(id);
    if (j) j.views += 1;
}

module.exports = { createJob, findById, searchJobs, incrementViews };