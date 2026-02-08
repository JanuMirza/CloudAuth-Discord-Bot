const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const api = require('../utils/api');
const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('subtract')
        .setDescription('Subtract days from user subscription')
        .addStringOption(option =>
            option.setName('username')
                .setDescription('Username to subtract from')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('days')
                .setDescription('Number of days to subtract')
                .setRequired(true)
                .setMinValue(1)),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const username = interaction.options.getString('username');
        const days = interaction.options.getInteger('days');

        try {
            const result = await api.subtractSubscription(username, days);

            if (result.success) {
                // Get updated user info
                const userInfo = await api.getUserInfo(username);
                
                const embed = new EmbedBuilder()
                    .setColor(config.colors.warning)
                    .setTitle(`${config.emojis.warning} Subscription Reduced`)
                    .setDescription(`Successfully subtracted ${days} days from ${username}'s subscription.`)
                    .addFields(
                        { name: '👤 Username', value: `\`${username}\``, inline: true },
                        { name: '➖ Days Removed', value: `${days} days`, inline: true },
                        { name: '📅 New Expiry', value: userInfo.data?.expires_at || 'N/A', inline: false }
                    )
                    .setFooter({ text: 'CloudAuth Bot' })
                    .setTimestamp();

                await interaction.editReply({ embeds: [embed] });
            } else {
                throw new Error(result.message || 'Failed to subtract subscription');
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
