# CloudAuth Discord Bot

Discord bot for managing CloudAuth users and licenses. **Only accessible to paid members** with proper role permissions.

## 🚀 Features

- ✅ Create new users via Discord
- 🔑 Generate and manage license keys
- ➕ Extend user subscriptions
- ➖ Subtract subscription time
- 👤 User management (ban, unban, delete, reset HWID)
- 🔒 Restricted to paid members only
- 📊 View user and license information

## 📋 Prerequisites

- Node.js v16.9.0 or higher
- Discord Bot Token
- CloudAuth API Key
- Discord Server with roles setup

## 🔧 Installation

1. **Install dependencies:**
```bash
cd examples/discord-bot
npm install
```

2. **Configure environment:**
```bash
# Copy .env.example to .env
cp .env.example .env
```

3. **Edit `.env` file with your credentials:**
```env
# Discord Bot Configuration
DISCORD_TOKEN=your_discord_bot_token_here
CLIENT_ID=your_discord_client_id_here

# CloudAuth API Configuration
API_BASE_URL=https://cloudauthx.xyz/api
API_KEY=your_cloudauth_api_key_here

# Application Settings
APP_NAME=YourAppName
APP_KEY=your_app_key_here
APP_SECRET=your_app_secret_here

# Bot Settings
OWNER_ID=your_discord_user_id
ALLOWED_ROLE_ID=paid_members_role_id
```

## 🔑 Getting Discord Bot Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Go to "Bot" section
4. Click "Add Bot"
5. Copy the token
6. Enable required intents:
   - ✅ Server Members Intent
   - ✅ Message Content Intent (optional)

## 🎯 Invite Bot to Server

Use this URL (replace CLIENT_ID with your bot's client ID):
```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=8&scope=bot%20applications.commands
```

## 🏃 Running the Bot

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## 📝 Available Commands

### User Management
- `/add-user <username> <password> [email]` - Create a new user
- `/user info <username>` - Get user information
- `/user delete <username>` - Delete a user
- `/user reset-hwid <username>` - Reset user HWID
- `/user ban <username> [reason]` - Ban a user
- `/user unban <username>` - Unban a user
- `/user list` - List all users

### License Management
- `/license create <duration> <type> [max_uses]` - Create a license key
  - Types: days, months, years
  - Example: `/license create 30 days 1`
- `/license info <key>` - Get license information
- `/license list` - List all licenses

### Subscription Management
- `/extend <username> <days>` - Add days to subscription
- `/subtract <username> <days>` - Remove days from subscription

## 🔒 Access Control

The bot implements **role-based access control**:

1. **Bot Owner**: Full access (configured via `OWNER_ID`)
2. **Paid Members**: Access with required role (configured via `ALLOWED_ROLE_ID`)
3. **Administrators**: Server admins have access

Users without proper permissions will see an "Access Denied" message.

## 📁 Project Structure

```
discord-bot/
├── bot.js              # Main bot file
├── config.js           # Configuration
├── package.json        # Dependencies
├── .env                # Environment variables
├── commands/           # Slash commands
│   ├── add-user.js
│   ├── license.js
│   ├── extend.js
│   ├── subtract.js
│   └── user.js
└── utils/              # Utility functions
    ├── api.js          # CloudAuth API wrapper
    └── permissions.js  # Permission checks
```

## 🛡️ Security Features

- ✅ Role-based access control
- ✅ Owner-only commands
- ✅ Ephemeral responses (private messages)
- ✅ API key authentication
- ✅ Error handling and validation

## 🐛 Troubleshooting

**Bot not responding:**
- Check if bot is online
- Verify bot token is correct
- Ensure bot has required permissions in server

**Permission errors:**
- Verify `ALLOWED_ROLE_ID` is correct
- Check if user has the required role
- Ensure bot can see member roles

**API errors:**
- Verify `API_KEY`, `APP_KEY`, and `APP_SECRET` are correct
- Check API base URL is accessible
- Ensure application exists in CloudAuth

## 📞 Support

For issues or questions:
- Check CloudAuth dashboard for API status
- Review bot logs for error messages
- Verify all configuration values

## 📄 License

MIT License - Feel free to modify and use for your needs.

---

**Note:** This bot requires a **paid CloudAuth account** and proper API credentials to function.
