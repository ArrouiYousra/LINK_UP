const { randomUUID } = require('crypto');

const applications = [];
// Format selon le schéma : { id_user, id_job_offer, application_date, status }

function createApplication({ id_user, id_job_offer, status = 'pending' }) {
    // Vérifier si l'utilisateur a déjà postulé
    const existing = applications.find(a => 
        a.id_user === id_user && a.id_job_offer === id_job_offer
    );
    
    if (existing) {
        return { error: 'Vous avez déjà postulé à cette offre' };
    }

    const application = {
        id_user,
        id_job_offer,
        application_date: new Date().toISOString(),
        status: String(status).trim(),
    };
    applications.push(application);
    return application;
}

function getApplicationsByUser(id_user) {
    return applications.filter(a => a.id_user === id_user);
}

function getApplicationsByJob(id_job_offer) {
    return applications.filter(a => a.id_job_offer === id_job_offer);
}

function updateApplicationStatus(id_user, id_job_offer, newStatus) {
    const application = applications.find(a => 
        a.id_user === id_user && a.id_job_offer === id_job_offer
    );
    
    if (!application) return null;
    
    application.status = String(newStatus).trim();
    application.updated_at = new Date().toISOString();
    return application;
}

function removeApplication(id_user, id_job_offer) {
    const idx = applications.findIndex(a => 
        a.id_user === id_user && a.id_job_offer === id_job_offer
    );
    
    if (idx === -1) return false;
    applications.splice(idx, 1);
    return true;
}

function getApplicationStats() {
    const total = applications.length;
    const byStatus = applications.reduce((acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
    }, {});

    return { total, byStatus };
}

module.exports = { 
    createApplication, 
    getApplicationsByUser, 
    getApplicationsByJob, 
    updateApplicationStatus, 
    removeApplication,
    getApplicationStats
};
