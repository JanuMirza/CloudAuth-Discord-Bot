const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const api = require('../utils/api');
const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('user')
        .setDescription('User management commands')
        .addSubcommand(subcommand =>
            subcommand
                .setName('info')
                .setDescription('Get user information')
                .addStringOption(option =>
                    option.setName('username')
                        .setDescription('Username to lookup')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('delete')
                .setDescription('Delete a user')
                .addStringOption(option =>
                    option.setName('username')
                        .setDescription('Username to delete')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('reset-hwid')
                .setDescription('Reset user HWID')
                .addStringOption(option =>
                    option.setName('username')
                        .setDescription('Username to reset HWID')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('ban')
                .setDescription('Ban a user')
                .addStringOption(option =>
                    option.setName('username')
                        .setDescription('Username to ban')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('reason')
                        .setDescription('Reason for ban')
                        .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('unban')
                .setDescription('Unban a user')
                .addStringOption(option =>
                    option.setName('username')
                        .setDescription('Username to unban')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('List all users')),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const subcommand = interaction.options.getSubcommand();
        const username = interaction.options.getString('username');

        try {
            if (subcommand === 'info') {
                const result = await api.getUserInfo(username);

                if (result.success && result.data) {
                    const user = result.data;
                    const statusEmoji = user.status === 'active' ? '🟢' : '🔴';
                    
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.info)
                        .setTitle(`${config.emojis.user} User Information`)
                        .addFields(
                            { name: '👤 Username', value: `\`${user.username}\``, inline: true },
                            { name: '📧 Email', value: user.email || 'Not set', inline: true },
                            { name: '📊 Status', value: `${statusEmoji} ${user.status}`, inline: true },
                            { name: '📅 Expires At', value: user.expires_at || 'Never', inline: true },
                            { name: '🖥️ HWID', value: user.hwid || 'Not set', inline: true },
                            { name: '⏰ Created', value: user.created_at || 'Unknown', inline: true }
                        )
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error('User not found');
                }
            } else if (subcommand === 'delete') {
                const result = await api.deleteUser(username);

                if (result.success) {
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.success)
                        .setTitle(`${config.emojis.success} User Deleted`)
                        .setDescription(`User \`${username}\` has been permanently deleted.`)
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error(result.message || 'Failed to delete user');
                }
            } else if (subcommand === 'reset-hwid') {
                const result = await api.resetHWID(username);

                if (result.success) {
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.success)
                        .setTitle(`${config.emojis.success} HWID Reset`)
                        .setDescription(`HWID for user \`${username}\` has been reset successfully.`)
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error(result.message || 'Failed to reset HWID');
                }
            } else if (subcommand === 'ban') {
                const reason = interaction.options.getString('reason') || 'Banned via Discord Bot';
                const result = await api.banUser(username, reason);

                if (result.success) {
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.error)
                        .setTitle(`${config.emojis.error} User Banned`)
                        .setDescription(`User \`${username}\` has been banned.`)
                        .addFields(
                            { name: 'Reason', value: reason, inline: false }
                        )
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error(result.message || 'Failed to ban user');
                }
            } else if (subcommand === 'unban') {
                const result = await api.unbanUser(username);

                if (result.success) {
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.success)
                        .setTitle(`${config.emojis.success} User Unbanned`)
                        .setDescription(`User \`${username}\` has been unbanned.`)
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error(result.message || 'Failed to unban user');
                }
            } else if (subcommand === 'list') {
                const result = await api.getUsers();

                if (result.success && result.data && result.data.length > 0) {
                    const users = result.data.slice(0, 10); // Show first 10
                    
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.info)
                        .setTitle(`${config.emojis.user} User List`)
                        .setDescription(`Showing ${users.length} of ${result.data.length} total users`)
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    users.forEach((user, index) => {
                        const statusEmoji = user.status === 'active' ? '🟢' : '🔴';
                        embed.addFields({
                            name: `User #${index + 1}`,
                            value: `${statusEmoji} \`${user.username}\`\nExpires: ${user.expires_at || 'Never'}`,
                            inline: true
                        });
                    });

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error('No users found');
                }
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
