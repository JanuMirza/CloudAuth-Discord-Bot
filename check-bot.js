const { REST, Routes } = require('discord.js');
require('dotenv').config();

const config = {
    token: process.env.DISCORD_TOKEN,
    clientId: process.env.CLIENT_ID,
};

if (!config.token || !config.clientId) {
    console.error('❌ Missing DISCORD_TOKEN or CLIENT_ID');
    process.exit(1);
}

const rest = new REST({ version: '10' }).setToken(config.token);

(async () => {
    try {
        console.log('🔍 Checking bot status...\n');

        // Get bot info
        const bot = await rest.get('/users/@me');
        console.log(`✅ Bot Name: ${bot.username}#${bot.discriminator}`);
        console.log(`✅ Bot ID: ${bot.id}\n`);

        // Get registered commands
        const commands = await rest.get(Routes.applicationCommands(config.clientId));
        console.log(`📋 Registered Commands (${commands.length}):`);

        if (commands.length === 0) {
            console.log('   ⚠️  NO COMMANDS FOUND! Run: npm run deploy');
        } else {
            commands.forEach((cmd, i) => {
                console.log(`   ${i + 1}. /${cmd.name}`);
            });
        }

        console.log('\n✅ Bot token is VALID!');
        console.log('\n📋 CHECKLIST:');
        console.log('   ☐ Is the bot invited to your server?');
        console.log('   ☐ Is the bot invite URL using these scopes:');
        console.log('     • bot');
        console.log('     • applications.commands');
        console.log('   ☐ Have you completely restarted Discord? (Not just reload)');
        console.log('   ☐ Try logging out and back in to Discord');
        console.log('\n🔗 Generate correct invite URL:');
        console.log(`   https://discord.com/api/oauth2/authorize?client_id=${config.clientId}&permissions=8&scope=bot%20applications.commands`);

    } catch (error) {
        console.error('❌ Error:');
        if (error.status === 401) {
            console.error('   Invalid DISCORD_TOKEN - check your .env file!');
        } else if (error.status === 404) {
            console.error('   Invalid CLIENT_ID - check your .env file!');
        } else {
            console.error(`   ${error.message}`);
        }
        process.exit(1);
    }
})();
