const { Client, GatewayIntentBits, Collection, REST, Routes, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');
const { hasPermission } = require('./utils/permissions');

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers
    ]
});

// Command collection
client.commands = new Collection();

// Load commands
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
        console.log(`✅ Loaded command: ${command.data.name}`);
    } else {
        console.log(`⚠️ Command at ${filePath} is missing required "data" or "execute" property.`);
    }
}

// Register slash commands
async function registerCommands() {
    const commands = [];
    for (const command of client.commands.values()) {
        commands.push(command.data.toJSON());
    }

    const rest = new REST({ version: '10' }).setToken(config.discord.token);

    try {
        console.log('🔄 Started refreshing application (/) commands.');

        await rest.put(
            Routes.applicationCommands(config.discord.clientId),
            { body: commands },
        );

        console.log('✅ Successfully reloaded application (/) commands.');
    } catch (error) {
        console.error('❌ Error registering commands:', error);
    }
}

// Bot ready event
client.once('ready', async () => {
    console.log('='.repeat(50));
    console.log(`🤖 CloudAuth Bot is online!`);
    console.log(`👤 Logged in as: ${client.user.tag}`);
    console.log(`🆔 Bot ID: ${client.user.id}`);
    console.log(`📊 Servers: ${client.guilds.cache.size}`);
    console.log(`👥 Users: ${client.users.cache.size}`);
    console.log('='.repeat(50));

    // Set bot status
    client.user.setPresence({
        activities: [{ name: 'CloudAuth Management', type: 3 }],
        status: 'online',
    });

    // Register commands
    await registerCommands();
});

// Interaction handler
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`❌ No command matching ${interaction.commandName} was found.`);
        return;
    }

    // Check permissions
    if (!hasPermission(interaction)) {
        const embed = new EmbedBuilder()
            .setColor(config.colors.error)
            .setTitle(`${config.emojis.error} Access Denied`)
            .setDescription('You do not have permission to use this bot.\n\nThis bot is only accessible to **paid members** with the required role.')
            .addFields(
                { name: '🔒 Required', value: 'Paid Member Role or Administrator', inline: false }
            )
            .setFooter({ text: 'CloudAuth Bot - Access Control' })
            .setTimestamp();

        return interaction.reply({ embeds: [embed], ephemeral: true });
    }

    try {
        console.log(`📝 ${interaction.user.tag} used /${interaction.commandName}`);
        await command.execute(interaction);
    } catch (error) {
        console.error(`❌ Error executing ${interaction.commandName}:`, error);
        
        const embed = new EmbedBuilder()
            .setColor(config.colors.error)
            .setTitle(`${config.emojis.error} Command Error`)
            .setDescription('There was an error while executing this command!')
            .addFields(
                { name: 'Error', value: `\`\`\`${error.message}\`\`\``, inline: false }
            )
            .setFooter({ text: 'CloudAuth Bot' })
            .setTimestamp();

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ embeds: [embed], ephemeral: true });
        } else {
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
});

// Error handling
process.on('unhandledRejection', error => {
    console.error('❌ Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
    console.error('❌ Uncaught exception:', error);
});

// Login to Discord
client.login(config.discord.token).catch(error => {
    console.error('❌ Failed to login:', error);
    process.exit(1);
});
