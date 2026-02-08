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
                .setRequired(false))
        .addIntegerOption(option =>
            option.setName('expiry_days')
                .setDescription('License expiry in days (default: 30)')
                .setRequired(false)
                .setMinValue(1)
                .setMaxValue(36500)),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const username = interaction.options.getString('username');
        const password = interaction.options.getString('password');
        const email = interaction.options.getString('email') || '';
        const expiryDays = interaction.options.getInteger('expiry_days') || 30;

        try {
            // Create app-specific user
            const result = await api.createAppUser(username, password, email, expiryDays);

            if (!result.success) {
                throw new Error(result.message || 'Failed to create app user');
            }

            if (result.success) {
                const embed = new EmbedBuilder()
                    .setColor(config.colors.success)
                    .setTitle(`${config.emojis.success} App User Created Successfully!`)
                    .setDescription(`A new application user has been created and is ready to use.`)
                    .addFields(
                        { name: '👤 Username', value: `\`${result.data.username}\``, inline: true },
                        { name: '📧 Email', value: result.data.email || 'Not provided', inline: true },
                        { name: '🔑 License Key', value: `\`${result.data.license_key}\``, inline: false },
                        { name: '⏰ Subscription', value: `${expiryDays} day${expiryDays !== 1 ? 's' : ''}`, inline: true },
                        { name: '✅ Status', value: result.data.status || 'Active', inline: true },
                        { name: '📅 Expires At', value: result.data.expires_at || 'N/A', inline: true },
                        { name: '📝 Access', value: 'User can now login with their username and password.', inline: false }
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
