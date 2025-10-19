#!/usr/bin/env node

// Script pour ajouter des offres d'emploi d'exemple
import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';

dotenv.config();

// Configuration Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Variables d'environnement Supabase manquantes");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Offres d'exemple
const sampleJobs = [
  {
    title: "Développeur React Senior",
    description: "Nous recherchons un développeur React expérimenté pour rejoindre notre équipe dynamique. Vous travaillerez sur des projets innovants et participerez à l'architecture de nos applications web modernes.",
    location: "Paris",
    contract_type: "CDI",
    salary_min: 55000,
    salary_max: 75000,
    remote: "Hybride",
    experience: "5+ ans",
    industry: "Tech",
    contract_duration: "CDI",
    working_time: "Temps plein",
    formation_required: "Bac+3 minimum",
    urgency: "medium",
    benefits: ["Télétravail", "Mutuelle", "Tickets restaurant"],
    requirements: ["React", "TypeScript", "Node.js", "Git"],
    education: "Bac+3 en informatique",
    id_company: 1
  },
  {
    title: "Développeur Full Stack",
    description: "Poste de développeur full stack pour une startup en pleine croissance. Vous serez responsable du développement de nouvelles fonctionnalités et de la maintenance de notre plateforme.",
    location: "Lyon",
    contract_type: "CDI",
    salary_min: 45000,
    salary_max: 60000,
    remote: "Remote",
    experience: "3-5 ans",
    industry: "Startup",
    contract_duration: "CDI",
    working_time: "Temps plein",
    formation_required: "Bac+2 minimum",
    urgency: "high",
    benefits: ["Équité", "Formation", "Matériel fourni"],
    requirements: ["JavaScript", "Python", "PostgreSQL", "Docker"],
    education: "Bac+2 en développement",
    id_company: 1
  },
  {
    title: "Chef de Projet Digital",
    description: "Nous cherchons un chef de projet digital pour piloter nos projets de transformation digitale. Vous serez en charge de la coordination entre les équipes techniques et métier.",
    location: "Marseille",
    contract_type: "CDD",
    salary_min: 40000,
    salary_max: 50000,
    remote: "Présentiel",
    experience: "3+ ans",
    industry: "Digital",
    contract_duration: "12 mois",
    working_time: "Temps plein",
    formation_required: "Bac+5",
    urgency: "low",
    benefits: ["Prime", "Formation", "Parking"],
    requirements: ["Gestion de projet", "Agile", "Communication"],
    education: "Master en management",
    id_company: 1
  },
  {
    title: "UX/UI Designer",
    description: "Rejoignez notre équipe créative en tant qu'UX/UI Designer. Vous concevrez des interfaces utilisateur intuitives et élégantes pour nos applications mobiles et web.",
    location: "Toulouse",
    contract_type: "CDI",
    salary_min: 35000,
    salary_max: 50000,
    remote: "Hybride",
    experience: "2-4 ans",
    industry: "Design",
    contract_duration: "CDI",
    working_time: "Temps plein",
    formation_required: "Bac+3 en design",
    urgency: "medium",
    benefits: ["Matériel créatif", "Formation", "Télétravail"],
    requirements: ["Figma", "Adobe Creative Suite", "Prototypage"],
    education: "Bac+3 en design graphique",
    id_company: 1
  },
  {
    title: "Data Analyst",
    description: "Nous recherchons un data analyst pour analyser nos données clients et fournir des insights stratégiques. Vous travaillerez avec nos équipes marketing et produit.",
    location: "Nantes",
    contract_type: "CDI",
    salary_min: 38000,
    salary_max: 52000,
    remote: "Hybride",
    experience: "2-3 ans",
    industry: "Data",
    contract_duration: "CDI",
    working_time: "Temps plein",
    formation_required: "Bac+3 en statistiques",
    urgency: "high",
    benefits: ["Formation data", "Matériel", "Mutuelle"],
    requirements: ["Python", "SQL", "Tableau", "Excel avancé"],
    education: "Bac+3 en statistiques",
    id_company: 1
  }
];

async function addSampleJobs() {
  console.log("📝 Ajout d'offres d'emploi d'exemple...\n");

  try {
    // Vérifier d'abord s'il y a des entreprises
    const { data: companies, error: companiesError } = await supabase
      .from('company')
      .select('id_company, name')
      .limit(1);

    if (companiesError) {
      console.error("❌ Erreur lors de la vérification des entreprises :", companiesError);
      return;
    }

    if (!companies || companies.length === 0) {
      console.log("⚠️  Aucune entreprise trouvée. Création d'une entreprise d'exemple...");
      
      const { data: newCompany, error: companyError } = await supabase
        .from('company')
        .insert({
          name: "TechCorp",
          email: "contact@techcorp.com",
          phone: "01 23 45 67 89",
          address: "123 Rue de la Tech, 75001 Paris",
          description: "Entreprise technologique innovante"
        })
        .select()
        .single();

      if (companyError) {
        console.error("❌ Erreur lors de la création de l'entreprise :", companyError);
        return;
      }

      console.log(`✅ Entreprise créée : ${newCompany.name} (ID: ${newCompany.id_company})`);
      
      // Mettre à jour les offres avec le bon ID d'entreprise
      sampleJobs.forEach(job => {
        job.id_company = newCompany.id_company;
      });
    } else {
      console.log(`✅ Entreprise trouvée : ${companies[0].name} (ID: ${companies[0].id_company})`);
      // Mettre à jour les offres avec l'ID de l'entreprise existante
      sampleJobs.forEach(job => {
        job.id_company = companies[0].id_company;
      });
    }

    // Insérer les offres d'emploi
    console.log("\n📋 Insertion des offres d'emploi...");
    
    const { data: insertedJobs, error: insertError } = await supabase
      .from('job_offer')
      .insert(sampleJobs)
      .select();

    if (insertError) {
      console.error("❌ Erreur lors de l'insertion des offres :", insertError);
      return;
    }

    console.log(`✅ ${insertedJobs.length} offres d'emploi ajoutées avec succès !\n`);

    // Afficher les offres ajoutées
    console.log("📋 Offres ajoutées :");
    insertedJobs.forEach((job, index) => {
      console.log(`   ${index + 1}. ${job.title}`);
      console.log(`      📍 ${job.location} | 📄 ${job.contract_type}`);
      console.log(`      💰 ${job.salary_min}€ - ${job.salary_max}€`);
      console.log(`      📅 ${new Date(job.published_at).toLocaleDateString('fr-FR')}`);
      console.log("");
    });

    console.log("🎉 Toutes les offres d'exemple ont été ajoutées !");
    console.log("💡 Vous pouvez maintenant tester la page /jobs du frontend");

  } catch (error) {
    console.error("❌ Erreur générale :", error);
  }
}

// Exécuter le script
addSampleJobs().then(() => {
  console.log("✅ Script terminé");
  process.exit(0);
}).catch((error) => {
  console.error("❌ Erreur fatale :", error);
  process.exit(1);
});
