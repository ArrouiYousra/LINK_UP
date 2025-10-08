const { randomUUID } = require('crypto');

const applications = [];
// Format : { id, user_id, job_id, status, application_date }

function createApplication({ userId, jobId, status = 'pending' }) {
    const application = {
        id: randomUUID(),
        user_id: userId,
        job_id: jobId,
        status: status,
        application_date: new Date().toISOString(),
    };
    applications.push(application);
    return application;
}

function findById(id) {
    return applications.find(a => a.id === id) || null;
}

function findByUserAndJob(userId, jobId) {
    return applications.find(a => a.user_id === userId && a.job_id === jobId) || null;
}

function getApplicationsByUser(userId, { page = 1, limit = 20 } = {}) {
    page = Number(page) || 1;
    limit = Number(limit) || 20;
    const start = (page - 1) * limit;
    
    const userApplications = applications.filter(a => a.user_id === userId);
    const total = userApplications.length;
    const items = userApplications.slice(start, start + limit);
    
    return { items, page, limit, total };
}

function getApplicationsByJob(jobId, { page = 1, limit = 20 } = {}) {
    page = Number(page) || 1;
    limit = Number(limit) || 20;
    const start = (page - 1) * limit;
    
    const jobApplications = applications.filter(a => a.job_id === jobId);
    const total = jobApplications.length;
    const items = jobApplications.slice(start, start + limit);
    
    return { items, page, limit, total };
}

function updateApplication(id, changes = {}) {
    const application = findById(id);
    if (!application) return null;
    
    if (changes.status !== undefined) {
        const validStatuses = ['pending', 'accepted', 'rejected'];
        if (validStatuses.includes(changes.status)) {
            application.status = changes.status;
        }
    }
    
    application.updated_at = new Date().toISOString();
    return application;
}

function removeApplication(id) {
    const idx = applications.findIndex(a => a.id === id);
    if (idx === -1) return false;
    applications.splice(idx, 1);
    return true;
}

function removeApplicationByUserAndJob(userId, jobId) {
    const idx = applications.findIndex(a => a.user_id === userId && a.job_id === jobId);
    if (idx === -1) return false;
    applications.splice(idx, 1);
    return true;
}

module.exports = { 
    createApplication, 
    findById, 
    findByUserAndJob,
    getApplicationsByUser, 
    getApplicationsByJob,
    updateApplication, 
    removeApplication,
    removeApplicationByUserAndJob
};
