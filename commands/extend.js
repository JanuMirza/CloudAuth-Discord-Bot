const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const api = require('../utils/api');
const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('extend')
        .setDescription('Extend user subscription')
        .addStringOption(option =>
            option.setName('username')
                .setDescription('Username to extend')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('days')
                .setDescription('Number of days to add')
                .setRequired(true)
                .setMinValue(1)),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const username = interaction.options.getString('username');
        const days = interaction.options.getInteger('days');

        try {
            const result = await api.extendSubscription(username, days);

            if (result.success) {
                // Get updated user info
                const userInfo = await api.getUserInfo(username);
                
                const embed = new EmbedBuilder()
                    .setColor(config.colors.success)
                    .setTitle(`${config.emojis.success} Subscription Extended!`)
                    .setDescription(`Successfully added ${days} days to ${username}'s subscription.`)
                    .addFields(
                        { name: '👤 Username', value: `\`${username}\``, inline: true },
                        { name: '➕ Days Added', value: `${days} days`, inline: true },
                        { name: '📅 New Expiry', value: userInfo.data?.expires_at || 'N/A', inline: false }
                    )
                    .setFooter({ text: 'CloudAuth Bot' })
                    .setTimestamp();

                await interaction.editReply({ embeds: [embed] });
            } else {
                throw new Error(result.message || 'Failed to extend subscription');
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
