import supabase from "../database/db.js";

/**
 * Service de matching intelligent pour les offres d'emploi
 * Calcule un score de compatibilité entre un utilisateur et une offre
 */

/**
 * Calcule le score de matching entre un utilisateur et une offre d'emploi
 * @param {Object} user - Données utilisateur
 * @param {Object} jobOffer - Offre d'emploi
 * @returns {Object} - Score de matching et détails
 */
export async function calculateMatchingScore(user, jobOffer) {
  try {
    console.log(`[calculateMatchingScore] Calcul pour utilisateur ${user.id_user} et offre ${jobOffer.id_job_offer}`);
    
    const scores = {
      skills: 0,
      location: 0,
      experience: 0,
      title: 0,
      industry: 0,
      contract: 0,
      salary: 0,
      total: 0
    };
    
    const weights = {
      skills: 0.25,      // 25% - Le plus important
      location: 0.20,    // 20% - Très important
      experience: 0.20,  // 20% - Très important
      title: 0.15,       // 15% - Important
      industry: 0.10,    // 10% - Moyennement important
      contract: 0.05,    // 5% - Peu important
      salary: 0.05       // 5% - Peu important
    };
    
    // 1. MATCHING DES COMPÉTENCES (25%)
    scores.skills = calculateSkillsMatch(user.skills, jobOffer.description, jobOffer.title);
    
    // 2. MATCHING DE LA LOCALISATION (20%)
    scores.location = calculateLocationMatch(user.city, user.country, jobOffer.location, jobOffer.remote);
    
    // 3. MATCHING DE L'EXPÉRIENCE (20%)
    scores.experience = calculateExperienceMatch(user.experience_level, jobOffer.experience);
    
    // 4. MATCHING DU TITRE (15%)
    scores.title = calculateTitleMatch(user.job_title, user.bio_pro, jobOffer.title);
    
    // 5. MATCHING DU SECTEUR (10%)
    scores.industry = calculateIndustryMatch(user.skills, jobOffer.industry);
    
    // 6. MATCHING DU TYPE DE CONTRAT (5%)
    scores.contract = calculateContractMatch(user.availability, jobOffer.contract_type);
    
    // 7. MATCHING SALARIAL (5%)
    scores.salary = calculateSalaryMatch(user.experience_level, jobOffer.salary_min, jobOffer.salary_max);
    
    // Calcul du score total pondéré
    scores.total = Math.round(
      scores.skills * weights.skills +
      scores.location * weights.location +
      scores.experience * weights.experience +
      scores.title * weights.title +
      scores.industry * weights.industry +
      scores.contract * weights.contract +
      scores.salary * weights.salary
    );
    
    // S'assurer que le score est entre 0 et 100
    scores.total = Math.max(0, Math.min(100, scores.total));
    
    console.log(`[calculateMatchingScore] Scores calculés:`, scores);
    
    return {
      score: scores.total,
      details: scores,
      weights: weights,
      recommendation: getRecommendation(scores.total)
    };
    
  } catch (error) {
    console.error("[calculateMatchingScore] Erreur:", error);
    return {
      score: 0,
      details: {},
      weights: {},
      recommendation: "Impossible de calculer le matching"
    };
  }
}

/**
 * Calcule le matching des compétences
 * @param {Array} userSkills - Compétences de l'utilisateur
 * @param {String} jobDescription - Description du poste
 * @param {String} jobTitle - Titre du poste
 * @returns {Number} - Score de 0 à 100
 */
function calculateSkillsMatch(userSkills, jobDescription, jobTitle) {
  if (!userSkills || userSkills.length === 0) {
    return 0;
  }
  
  // Extraire les compétences mentionnées dans l'offre
  const jobText = `${jobTitle} ${jobDescription}`.toLowerCase();
  const commonSkills = [
    'javascript', 'react', 'node.js', 'python', 'java', 'php', 'sql', 'mongodb',
    'html', 'css', 'typescript', 'vue.js', 'angular', 'express', 'django',
    'git', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'linux', 'windows',
    'figma', 'photoshop', 'illustrator', 'sketch', 'adobe', 'design',
    'marketing', 'seo', 'sem', 'analytics', 'google analytics', 'facebook',
    'salesforce', 'hubspot', 'mailchimp', 'wordpress', 'shopify',
    'project management', 'agile', 'scrum', 'kanban', 'jira', 'trello',
    'excel', 'powerpoint', 'word', 'office', 'google suite',
    'communication', 'leadership', 'teamwork', 'problem solving',
    'data analysis', 'statistics', 'machine learning', 'ai', 'blockchain'
  ];
  
  let matchedSkills = 0;
  let totalRelevantSkills = 0;
  
  // Compter les compétences de l'utilisateur qui correspondent
  userSkills.forEach(skill => {
    const skillLower = skill.toLowerCase();
    
    // Vérifier si la compétence est mentionnée dans l'offre
    if (jobText.includes(skillLower)) {
      matchedSkills++;
    }
    
    // Vérifier si c'est une compétence technique commune
    if (commonSkills.some(commonSkill => 
      skillLower.includes(commonSkill) || commonSkill.includes(skillLower)
    )) {
      totalRelevantSkills++;
    }
  });
  
  // Calculer le score basé sur le ratio de correspondance
  if (totalRelevantSkills === 0) return 0;
  
  const matchRatio = matchedSkills / totalRelevantSkills;
  return Math.round(matchRatio * 100);
}

/**
 * Calcule le matching de la localisation
 * @param {String} userCity - Ville de l'utilisateur
 * @param {String} userCountry - Pays de l'utilisateur
 * @param {String} jobLocation - Localisation du poste
 * @param {String} jobRemote - Possibilité de télétravail
 * @returns {Number} - Score de 0 à 100
 */
function calculateLocationMatch(userCity, userCountry, jobLocation, jobRemote) {
  // Si télétravail possible, score élevé
  if (jobRemote && (jobRemote.toLowerCase().includes('remote') || jobRemote.toLowerCase().includes('télétravail'))) {
    return 90;
  }
  
  // Si pas de localisation utilisateur, score moyen
  if (!userCity && !userCountry) {
    return 50;
  }
  
  // Si pas de localisation job, score moyen
  if (!jobLocation) {
    return 50;
  }
  
  const userLocation = `${userCity || ''} ${userCountry || ''}`.toLowerCase().trim();
  const jobLocationLower = jobLocation.toLowerCase();
  
  // Correspondance exacte
  if (userLocation.includes(jobLocationLower) || jobLocationLower.includes(userLocation)) {
    return 100;
  }
  
  // Correspondance partielle (même ville ou région)
  const userCityLower = (userCity || '').toLowerCase();
  const userCountryLower = (userCountry || '').toLowerCase();
  
  if (jobLocationLower.includes(userCityLower) || userCityLower.includes(jobLocationLower)) {
    return 85;
  }
  
  if (jobLocationLower.includes(userCountryLower) || userCountryLower.includes(jobLocationLower)) {
    return 70;
  }
  
  // Correspondance géographique (France, Europe, etc.)
  const regions = {
    'france': ['paris', 'lyon', 'marseille', 'toulouse', 'nantes', 'lille', 'strasbourg'],
    'europe': ['france', 'allemagne', 'espagne', 'italie', 'belgique', 'suisse'],
    'remote': ['remote', 'télétravail', 'home office', 'distributed']
  };
  
  for (const [region, cities] of Object.entries(regions)) {
    if (cities.some(city => jobLocationLower.includes(city))) {
      if (region === 'france' && userCountryLower.includes('france')) {
        return 60;
      }
      if (region === 'europe' && userCountryLower.includes('europe')) {
        return 40;
      }
    }
  }
  
  return 20; // Score minimal pour localisation différente
}

/**
 * Calcule le matching de l'expérience
 * @param {String} userExperience - Niveau d'expérience utilisateur
 * @param {String} jobExperience - Expérience requise
 * @returns {Number} - Score de 0 à 100
 */
function calculateExperienceMatch(userExperience, jobExperience) {
  if (!userExperience || !jobExperience) {
    return 50; // Score neutre si pas d'info
  }
  
  const experienceLevels = {
    'débutant': 1,
    'junior': 2,
    'intermédiaire': 3,
    'senior': 4,
    'expert': 5,
    'lead': 6,
    'manager': 7
  };
  
  const userLevel = experienceLevels[userExperience.toLowerCase()] || 3;
  const jobLevel = experienceLevels[jobExperience.toLowerCase()] || 3;
  
  // Score basé sur la proximité des niveaux
  const difference = Math.abs(userLevel - jobLevel);
  
  if (difference === 0) return 100;      // Niveau exact
  if (difference === 1) return 80;       // Niveau proche
  if (difference === 2) return 60;       // Niveau acceptable
  if (difference === 3) return 40;       // Niveau éloigné
  return 20;                             // Niveau très éloigné
}

/**
 * Calcule le matching du titre
 * @param {String} userJobTitle - Titre de l'utilisateur
 * @param {String} userBio - Bio de l'utilisateur
 * @param {String} jobTitle - Titre du poste
 * @returns {Number} - Score de 0 à 100
 */
function calculateTitleMatch(userJobTitle, userBio, jobTitle) {
  if (!jobTitle) return 50;
  
  const userText = `${userJobTitle || ''} ${userBio || ''}`.toLowerCase();
  const jobTitleLower = jobTitle.toLowerCase();
  
  // Correspondance exacte
  if (userText.includes(jobTitleLower) || jobTitleLower.includes(userText)) {
    return 100;
  }
  
  // Correspondance partielle (mots-clés communs)
  const userWords = userText.split(/\s+/);
  const jobWords = jobTitleLower.split(/\s+/);
  
  const commonWords = userWords.filter(word => 
    jobWords.includes(word) && word.length > 3
  );
  
  if (commonWords.length > 0) {
    const matchRatio = commonWords.length / Math.max(userWords.length, jobWords.length);
    return Math.round(matchRatio * 80);
  }
  
  // Correspondance sémantique (développeur, dev, programmer, etc.)
  const semanticGroups = {
    'développement': ['développeur', 'dev', 'programmer', 'developer', 'ingénieur', 'engineer'],
    'design': ['designer', 'design', 'ux', 'ui', 'graphiste'],
    'marketing': ['marketing', 'marketeur', 'communication', 'brand'],
    'vente': ['commercial', 'sales', 'business', 'account'],
    'management': ['manager', 'lead', 'chef', 'directeur', 'head']
  };
  
  for (const [group, keywords] of Object.entries(semanticGroups)) {
    const userHasGroup = keywords.some(keyword => userText.includes(keyword));
    const jobHasGroup = keywords.some(keyword => jobTitleLower.includes(keyword));
    
    if (userHasGroup && jobHasGroup) {
      return 70;
    }
  }
  
  return 30; // Score minimal
}

/**
 * Calcule le matching du secteur
 * @param {Array} userSkills - Compétences utilisateur
 * @param {String} jobIndustry - Secteur du poste
 * @returns {Number} - Score de 0 à 100
 */
function calculateIndustryMatch(userSkills, jobIndustry) {
  if (!jobIndustry) return 50;
  
  const industrySkills = {
    'tech': ['javascript', 'python', 'java', 'react', 'node.js', 'programming', 'development'],
    'design': ['figma', 'photoshop', 'illustrator', 'design', 'ux', 'ui', 'graphic'],
    'marketing': ['marketing', 'seo', 'analytics', 'social media', 'advertising', 'brand'],
    'finance': ['finance', 'accounting', 'banking', 'investment', 'trading'],
    'healthcare': ['medical', 'health', 'pharmaceutical', 'clinical', 'research'],
    'education': ['teaching', 'education', 'training', 'learning', 'academic']
  };
  
  const jobIndustryLower = jobIndustry.toLowerCase();
  const userSkillsText = (userSkills || []).join(' ').toLowerCase();
  
  for (const [industry, skills] of Object.entries(industrySkills)) {
    if (jobIndustryLower.includes(industry)) {
      const matchingSkills = skills.filter(skill => userSkillsText.includes(skill));
      if (matchingSkills.length > 0) {
        return Math.round((matchingSkills.length / skills.length) * 100);
      }
    }
  }
  
  return 40; // Score neutre
}

/**
 * Calcule le matching du type de contrat
 * @param {Boolean} userAvailability - Disponibilité utilisateur
 * @param {String} jobContractType - Type de contrat
 * @returns {Number} - Score de 0 à 100
 */
function calculateContractMatch(userAvailability, jobContractType) {
  if (!jobContractType) return 50;
  
  const contractTypeLower = jobContractType.toLowerCase();
  
  // Si utilisateur disponible, score élevé pour tous types
  if (userAvailability) {
    return 90;
  }
  
  // Score basé sur le type de contrat
  if (contractTypeLower.includes('cdi')) return 80;
  if (contractTypeLower.includes('cdd')) return 70;
  if (contractTypeLower.includes('stage')) return 60;
  if (contractTypeLower.includes('freelance')) return 50;
  
  return 50; // Score neutre
}

/**
 * Calcule le matching salarial
 * @param {String} userExperience - Niveau d'expérience utilisateur
 * @param {Number} jobSalaryMin - Salaire minimum
 * @param {Number} jobSalaryMax - Salaire maximum
 * @returns {Number} - Score de 0 à 100
 */
function calculateSalaryMatch(userExperience, jobSalaryMin, jobSalaryMax) {
  if (!jobSalaryMin && !jobSalaryMax) return 50;
  
  // Salaires moyens par niveau d'expérience (en France)
  const averageSalaries = {
    'débutant': 30000,
    'junior': 35000,
    'intermédiaire': 45000,
    'senior': 60000,
    'expert': 80000,
    'lead': 90000,
    'manager': 100000
  };
  
  const userExpectedSalary = averageSalaries[userExperience?.toLowerCase()] || 45000;
  const jobSalary = jobSalaryMax || jobSalaryMin || 45000;
  
  // Score basé sur la proximité du salaire
  const difference = Math.abs(userExpectedSalary - jobSalary);
  const percentageDifference = (difference / userExpectedSalary) * 100;
  
  if (percentageDifference <= 10) return 100;  // Très proche
  if (percentageDifference <= 20) return 80;   // Proche
  if (percentageDifference <= 30) return 60;   // Acceptable
  if (percentageDifference <= 50) return 40;   // Éloigné
  return 20;                                   // Très éloigné
}

/**
 * Génère une recommandation basée sur le score
 * @param {Number} score - Score de matching
 * @returns {String} - Recommandation
 */
function getRecommendation(score) {
  if (score >= 90) return "Correspondance parfaite ! 🎯";
  if (score >= 80) return "Excellente correspondance ! ⭐";
  if (score >= 70) return "Bonne correspondance ! 👍";
  if (score >= 60) return "Correspondance correcte ✅";
  if (score >= 50) return "Correspondance moyenne ⚖️";
  if (score >= 40) return "Correspondance faible ⚠️";
  return "Correspondance très faible ❌";
}

/**
 * Récupère les offres d'emploi avec scores de matching pour un utilisateur
 * @param {Number} userId - ID de l'utilisateur
 * @param {Object} options - Options de recherche
 * @returns {Array} - Liste des offres avec scores
 */
export async function getMatchingJobs(userId, options = {}) {
  try {
    console.log(`[getMatchingJobs] Recherche pour utilisateur ${userId}`);
    
    // Récupérer les données utilisateur
    const { data: user, error: userError } = await supabase
      .from('user_')
      .select('*')
      .eq('id_user', userId)
      .single();
    
    if (userError || !user) {
      console.error("[getMatchingJobs] Utilisateur non trouvé:", userError);
      return [];
    }
    
    // Récupérer les offres d'emploi
    const { data: jobs, error: jobsError } = await supabase
      .from('job_offer')
      .select(`
        *,
        company (
          id_company,
          name,
          industry,
          city,
          country,
          website
        )
      `)
      .order('published_at', { ascending: false })
      .limit(options.limit || 50);
    
    if (jobsError) {
      console.error("[getMatchingJobs] Erreur récupération offres:", jobsError);
      return [];
    }
    
    // Calculer les scores de matching pour chaque offre
    const jobsWithScores = await Promise.all(
      jobs.map(async (job) => {
        const matchingResult = await calculateMatchingScore(user, job);
        return {
          ...job,
          matching: matchingResult
        };
      })
    );
    
    // Trier par score de matching (décroissant)
    jobsWithScores.sort((a, b) => b.matching.score - a.matching.score);
    
    console.log(`[getMatchingJobs] ${jobsWithScores.length} offres avec scores calculés`);
    
    return jobsWithScores;
    
  } catch (error) {
    console.error("[getMatchingJobs] Erreur:", error);
    return [];
  }
}

/**
 * Récupère les utilisateurs avec scores de matching pour une offre
 * @param {Number} jobId - ID de l'offre
 * @param {Object} options - Options de recherche
 * @returns {Array} - Liste des utilisateurs avec scores
 */
export async function getMatchingUsers(jobId, options = {}) {
  try {
    console.log(`[getMatchingUsers] Recherche pour offre ${jobId}`);
    
    // Récupérer l'offre d'emploi
    const { data: job, error: jobError } = await supabase
      .from('job_offer')
      .select(`
        *,
        company (
          id_company,
          name,
          industry,
          city,
          country,
          website
        )
      `)
      .eq('id_job_offer', jobId)
      .single();
    
    if (jobError || !job) {
      console.error("[getMatchingUsers] Offre non trouvée:", jobError);
      return [];
    }
    
    // Récupérer les utilisateurs
    const { data: users, error: usersError } = await supabase
      .from('user_')
      .select('*')
      .eq('role', 'user')
      .limit(options.limit || 100);
    
    if (usersError) {
      console.error("[getMatchingUsers] Erreur récupération utilisateurs:", usersError);
      return [];
    }
    
    // Calculer les scores de matching pour chaque utilisateur
    const usersWithScores = await Promise.all(
      users.map(async (user) => {
        const matchingResult = await calculateMatchingScore(user, job);
        return {
          ...user,
          matching: matchingResult
        };
      })
    );
    
    // Trier par score de matching (décroissant)
    usersWithScores.sort((a, b) => b.matching.score - a.matching.score);
    
    console.log(`[getMatchingUsers] ${usersWithScores.length} utilisateurs avec scores calculés`);
    
    return usersWithScores;
    
  } catch (error) {
    console.error("[getMatchingUsers] Erreur:", error);
    return [];
  }
}
