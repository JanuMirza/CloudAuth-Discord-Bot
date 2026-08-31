const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const api = require('../utils/api');
const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('add-user')
        .setDescription('Create a new user account')
        .addStringOption(option =>
            option.setName('username')
                .setDescription('Username for the new account')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('password')
                .setDescription('Password for the new account')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('email')
                .setDescription('Email address (optional)')
                .setRequired(false)),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const username = interaction.options.getString('username');
        const password = interaction.options.getString('password');
        const email = interaction.options.getString('email') || '';

        try {
            const result = await api.registerUser(username, password, email);

            if (result.success) {
                const embed = new EmbedBuilder()
                    .setColor(config.colors.success)
                    .setTitle(`${config.emojis.success} User Created Successfully!`)
                    .setDescription(`New user account has been created.`)
                    .addFields(
                        { name: '👤 Username', value: `\`${username}\``, inline: true },
                        { name: '🔑 Password', value: `\`${password}\``, inline: true },
                        { name: '📧 Email', value: email || 'Not provided', inline: true },
                        { name: '⏰ Created At', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: false }
                    )
                    .setFooter({ text: 'CloudAuth Bot' })
                    .setTimestamp();

                await interaction.editReply({ embeds: [embed] });
            } else {
                throw new Error(result.message || 'Failed to create user');
            }
        } catch (error) {
            const embed = new EmbedBuilder()
                .setColor(config.colors.error)
                .setTitle(`${config.emojis.error} Error`)
                .setDescription(error.message)
                .setFooter({ text: 'CloudAuth Bot' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    },
};
