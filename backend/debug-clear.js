// Script de diagnostic et nettoyage robuste
import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Variables d\'environnement manquantes');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabaseState() {
    console.log('📊 État actuel de la base de données:');
    console.log('=====================================');
    
    try {
        // Vérifier toutes les tables
        const [users, companies, jobs, applications, messages, files, saves, filters] = await Promise.all([
            supabase.from('user_').select('*', { count: 'exact', head: true }),
            supabase.from('company').select('*', { count: 'exact', head: true }),
            supabase.from('job_offer').select('*', { count: 'exact', head: true }),
            supabase.from('Apply').select('*', { count: 'exact', head: true }),
            supabase.from('message').select('*', { count: 'exact', head: true }),
            supabase.from('user_files').select('*', { count: 'exact', head: true }),
            supabase.from('Save').select('*', { count: 'exact', head: true }),
            supabase.from('filter_').select('*', { count: 'exact', head: true })
        ]);

        console.log(`👥 Utilisateurs: ${users.count || 0}`);
        console.log(`🏢 Entreprises: ${companies.count || 0}`);
        console.log(`💼 Offres: ${jobs.count || 0}`);
        console.log(`📝 Candidatures: ${applications.count || 0}`);
        console.log(`💬 Messages: ${messages.count || 0}`);
        console.log(`📁 Fichiers: ${files.count || 0}`);
        console.log(`⭐ Sauvegardes: ${saves.count || 0}`);
        console.log(`🔍 Filtres: ${filters.count || 0}`);
        
        return {
            users: users.count || 0,
            companies: companies.count || 0,
            jobs: jobs.count || 0,
            applications: applications.count || 0,
            messages: messages.count || 0,
            files: files.count || 0,
            saves: saves.count || 0,
            filters: filters.count || 0
        };
        
    } catch (error) {
        console.error('❌ Erreur vérification:', error.message);
        return null;
    }
}

async function clearDatabaseRobust() {
    console.log('\n🧹 Nettoyage robuste de la base de données...');
    console.log('==============================================');
    
    try {
        // 1. Désactiver temporairement les contraintes (si possible)
        console.log('1. Suppression des sauvegardes...');
        const { error: saveError } = await supabase
            .from('Save')
            .delete()
            .neq('id_user', 0);
        
        if (saveError) {
            console.log('⚠️  Erreur sauvegardes:', saveError.message);
        } else {
            console.log('✅ Sauvegardes supprimées');
        }

        // 2. Supprimer les candidatures
        console.log('2. Suppression des candidatures...');
        const { error: applyError } = await supabase
            .from('Apply')
            .delete()
            .neq('id_user', 0);
        
        if (applyError) {
            console.log('⚠️  Erreur candidatures:', applyError.message);
        } else {
            console.log('✅ Candidatures supprimées');
        }

        // 3. Supprimer les fichiers
        console.log('3. Suppression des fichiers...');
        const { error: filesError } = await supabase
            .from('user_files')
            .delete()
            .neq('id_user', 0);
        
        if (filesError) {
            console.log('⚠️  Erreur fichiers:', filesError.message);
        } else {
            console.log('✅ Fichiers supprimés');
        }

        // 4. Supprimer les messages
        console.log('4. Suppression des messages...');
        const { error: messageError } = await supabase
            .from('message')
            .delete()
            .neq('id_message', 0);
        
        if (messageError) {
            console.log('⚠️  Erreur messages:', messageError.message);
        } else {
            console.log('✅ Messages supprimés');
        }

        // 5. Supprimer les offres d'emploi
        console.log('5. Suppression des offres d\'emploi...');
        const { error: jobsError } = await supabase
            .from('job_offer')
            .delete()
            .neq('id_job_offer', 0);
        
        if (jobsError) {
            console.log('⚠️  Erreur offres:', jobsError.message);
            console.log('🔍 Détail de l\'erreur:', jobsError);
        } else {
            console.log('✅ Offres d\'emploi supprimées');
        }

        // 6. Supprimer les entreprises
        console.log('6. Suppression des entreprises...');
        const { error: companyError } = await supabase
            .from('company')
            .delete()
            .neq('id_company', 0);
        
        if (companyError) {
            console.log('⚠️  Erreur entreprises:', companyError.message);
            console.log('🔍 Détail de l\'erreur:', companyError);
        } else {
            console.log('✅ Entreprises supprimées');
        }

        // 7. Supprimer les utilisateurs
        console.log('7. Suppression des utilisateurs...');
        const { error: userError } = await supabase
            .from('user_')
            .delete()
            .neq('id_user', 0);
        
        if (userError) {
            console.log('⚠️  Erreur utilisateurs:', userError.message);
        } else {
            console.log('✅ Utilisateurs supprimés');
        }

        // 8. Supprimer les filtres
        console.log('8. Suppression des filtres...');
        const { error: filterError } = await supabase
            .from('filter_')
            .delete()
            .neq('id_filter', 0);
        
        if (filterError) {
            console.log('⚠️  Erreur filtres:', filterError.message);
        } else {
            console.log('✅ Filtres supprimés');
        }

        console.log('\n🎉 Nettoyage terminé !');
        
    } catch (error) {
        console.error('❌ Erreur générale:', error.message);
    }
}

async function forceClearTables() {
    console.log('\n💥 Nettoyage forcé (méthode alternative)...');
    console.log('==========================================');
    
    try {
        // Méthode alternative : supprimer TOUT sans conditions
        const tables = ['Save', 'Apply', 'user_files', 'message', 'job_offer', 'company', 'user_', 'filter_'];
        
        for (const table of tables) {
            console.log(`Suppression de la table ${table}...`);
            const { error } = await supabase
                .from(table)
                .delete()
                .gte('id_user', 0); // Supprime tout avec id >= 0
            
            if (error) {
                console.log(`⚠️  Erreur ${table}:`, error.message);
            } else {
                console.log(`✅ ${table} vidée`);
            }
        }
        
    } catch (error) {
        console.error('❌ Erreur nettoyage forcé:', error.message);
    }
}

// Exécution
async function main() {
    console.log('🔍 DIAGNOSTIC ET NETTOYAGE DE LA BASE DE DONNÉES');
    console.log('==================================================\n');
    
    // 1. Vérifier l'état initial
    const initialState = await checkDatabaseState();
    
    if (initialState && (initialState.companies > 0 || initialState.jobs > 0)) {
        console.log('\n⚠️  Des données persistent encore !');
        
        // 2. Essayer le nettoyage robuste
        await clearDatabaseRobust();
        
        // 3. Vérifier l'état après nettoyage
        console.log('\n📊 État après nettoyage:');
        const afterState = await checkDatabaseState();
        
        if (afterState && (afterState.companies > 0 || afterState.jobs > 0)) {
            console.log('\n💥 Nettoyage forcé nécessaire...');
            await forceClearTables();
            
            // 4. Vérification finale
            console.log('\n📊 État final:');
            await checkDatabaseState();
        }
    } else {
        console.log('\n✅ Base de données déjà vide !');
    }
}

main();
