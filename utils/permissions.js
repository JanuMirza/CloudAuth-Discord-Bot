const config = require('../config');

/**
 * Check if user has permission to use bot commands
 */
function hasPermission(interaction) {
    const member = interaction.member;
    
    // Owner always has permission
    if (interaction.user.id === config.discord.ownerId) {
        return true;
    }

    // Check if user has required role
    if (config.discord.allowedRoleId && member.roles.cache.has(config.discord.allowedRoleId)) {
        return true;
    }

    // Check if user has administrator permission
    if (member.permissions.has('Administrator')) {
        return true;
    }

    return false;
}

/**
 * Check if user is bot owner
 */
function isOwner(userId) {
    return userId === config.discord.ownerId;
}

module.exports = {
    hasPermission,
    isOwner
};
