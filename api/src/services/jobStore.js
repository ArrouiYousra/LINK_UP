const { randomUUID } = require('crypto');

const jobs = []; 
// { id_job_offer, title, description, location, contract_type, published_at, id_company, views, created_by }

function numOrNull(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
}

function createJob({ id_company, title, description, location, contractType, salaryMin, salaryMax, salaryRange, createdBy, skills }) {
    // On accepte salaryRange OU (salaryMin + salaryMax)
    const min = salaryRange !== undefined ? numOrNull(salaryRange) : numOrNull(salaryMin);
    const max = salaryRange !== undefined ? numOrNull(salaryRange) : numOrNull(salaryMax);

    const job = {
        id_job_offer: randomUUID(),
        id_company: id_company || null,
        title: String(title).trim(),
        description: String(description).trim(),
        location: location ? String(location).trim() : null,
        contract_type: contractType ? String(contractType).trim() : null,
        salary_min: min,
        salary_max: max,
        published_at: new Date().toISOString(),
        views: 0,
        created_by: createdBy || null,
        skills: Array.isArray(skills) ? skills : [],
    };
    jobs.push(job);
    return job;
}

function findById(id) {
    return jobs.find(j => j.id_job_offer === id) || null;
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

function updateJob(id, changes = {}) {
    const j = findById(id);
    if (!j) return null;

    if (changes.title !== undefined) j.title = String(changes.title).trim();
    if (changes.description !== undefined) j.description = String(changes.description).trim();
    if (changes.location !== undefined) j.location = changes.location ? String(changes.location).trim() : null;
    if (changes.contractType !== undefined) j.contract_type = changes.contractType ? String(changes.contractType).trim() : null;

    // salaires : on accepte salaryRange OU salaryMin/Max
    if (changes.salaryRange !== undefined) {
        const v = numOrNull(changes.salaryRange);
        j.salary_min = v;
        j.salary_max = v;
    }
    if (changes.salaryMin !== undefined) j.salary_min = numOrNull(changes.salaryMin);
    if (changes.salaryMax !== undefined) j.salary_max = numOrNull(changes.salaryMax);

    if (changes.id_company !== undefined) j.id_company = changes.id_company || null;
    if (changes.skills !== undefined) j.skills = Array.isArray(changes.skills) ? changes.skills : [];

    j.updated_at = new Date().toISOString();
    return j;
}

function removeJob(id) {
    const idx = jobs.findIndex(j => j.id_job_offer === id);
    if (idx === -1) return false;
    jobs.splice(idx, 1);
    return true;
}

module.exports = { createJob, findById, searchJobs, incrementViews, updateJob, removeJob };