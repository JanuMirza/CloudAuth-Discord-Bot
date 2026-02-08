const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const api = require('../utils/api');
const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('license')
        .setDescription('License management commands')
        .addSubcommand(subcommand =>
            subcommand
                .setName('create')
                .setDescription('Create a new license key')
                .addIntegerOption(option =>
                    option.setName('duration')
                        .setDescription('License duration')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('type')
                        .setDescription('Duration type')
                        .setRequired(true)
                        .addChoices(
                            { name: 'Days', value: 'days' },
                            { name: 'Months', value: 'months' },
                            { name: 'Years', value: 'years' }
                        ))
                .addIntegerOption(option =>
                    option.setName('max_uses')
                        .setDescription('Maximum number of uses (default: 1)')
                        .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('info')
                .setDescription('Get information about a license key')
                .addStringOption(option =>
                    option.setName('key')
                        .setDescription('License key to check')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('List all license keys')),

    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });

        const subcommand = interaction.options.getSubcommand();

        try {
            if (subcommand === 'create') {
                const duration = interaction.options.getInteger('duration');
                const type = interaction.options.getString('type');
                const maxUses = interaction.options.getInteger('max_uses') || 1;

                const result = await api.createLicense(duration, type, maxUses);

                if (result.success) {
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.success)
                        .setTitle(`${config.emojis.license} License Created!`)
                        .setDescription('New license key has been generated.')
                        .addFields(
                            { name: '🔑 License Key', value: `\`${result.data.license_key}\``, inline: false },
                            { name: '⏱️ Duration', value: `${duration} ${type}`, inline: true },
                            { name: '🔢 Max Uses', value: `${maxUses}`, inline: true },
                            { name: '⏰ Created', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: false }
                        )
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error(result.message || 'Failed to create license');
                }
            } else if (subcommand === 'list') {
                const result = await api.getLicenses();

                if (result.success && result.data && result.data.length > 0) {
                    const licenses = result.data.slice(0, 10); // Show first 10
                    
                    const embed = new EmbedBuilder()
                        .setColor(config.colors.info)
                        .setTitle(`${config.emojis.license} License Keys`)
                        .setDescription(`Showing ${licenses.length} of ${result.data.length} total licenses`)
                        .setFooter({ text: 'CloudAuth Bot' })
                        .setTimestamp();

                    licenses.forEach((license, index) => {
                        const status = license.used === '1' ? '🔴 Used' : '🟢 Available';
                        embed.addFields({
                            name: `License #${index + 1}`,
                            value: `Key: \`${license.license_key}\`\nStatus: ${status}\nExpires: ${license.expires_at || 'Never'}`,
                            inline: false
                        });
                    });

                    await interaction.editReply({ embeds: [embed] });
                } else {
                    throw new Error('No licenses found');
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
