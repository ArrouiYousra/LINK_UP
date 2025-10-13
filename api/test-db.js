// api/test-db.js
const pool = require('./src/database/db');

async function testConnection() {
    try {
        console.log('🔄 Test de connexion à la base de données...');
        
        // Test de connexion
        const result = await pool.query('SELECT NOW() as current_time');
        console.log('✅ Connexion réussie!');
        console.log('⏰ Heure actuelle de la base:', result.rows[0].current_time);
        
        // Test des tables
        const tables = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);
        
        console.log('📊 Tables disponibles:');
        tables.rows.forEach(row => {
            console.log(`   - ${row.table_name}`);
        });
        
    } catch (error) {
        console.error('❌ Erreur de connexion:', error.message);
        console.log('\n💡 Vérifiez que:');
        console.log('   1. PostgreSQL est installé et démarré');
        console.log('   2. La base de données "jobboard" existe');
        console.log('   3. Les identifiants dans DATABASE_URL sont corrects');
        console.log('   4. Vous avez exécuté: node migrate.js');
    } finally {
        await pool.end();
    }
}

testConnection();
