require('dotenv').config();

module.exports = {
    // Discord Configuration
    discord: {
        token: process.env.DISCORD_TOKEN,
        clientId: process.env.CLIENT_ID,
        ownerId: process.env.OWNER_ID,
        allowedRoleId: process.env.ALLOWED_ROLE_ID
    },

    // CloudAuth API Configuration
    api: {
        baseUrl: process.env.API_BASE_URL || 'https://cloudauthx.xyz/api',
        apiKey: process.env.API_KEY,
        appId: process.env.APP_ID,
        appName: process.env.APP_NAME,
        appKey: process.env.APP_KEY,
        appSecret: process.env.APP_SECRET
    },

    // Bot Settings
    colors: {
        success: 0x22c55e,  // Green
        error: 0xef4444,    // Red
        info: 0x3b82f6,     // Blue
        warning: 0xf59e0b   // Orange
    },

    emojis: {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️',
        user: '👤',
        license: '🔑',
        time: '⏰',
        check: '✔️'
    }
};
