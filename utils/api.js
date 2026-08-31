const axios = require('axios');
const config = require('../config');

class CloudAuthAPI {
    constructor() {
        this.baseUrl = config.api.baseUrl;
        this.apiKey = config.api.apiKey;
        this.appKey = config.api.appKey;
        this.appSecret = config.api.appSecret;
    }

    /**
     * Register a new user
     */
    async registerUser(username, password, email = '', hwid = 'DISCORD_BOT') {
        try {
            const response = await axios.post(`${this.baseUrl}/auth/register.php`, {
                app_key: this.appKey,
                app_secret: this.appSecret,
                username: username,
                password: password,
                email: email,
                hwid: hwid
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to register user');
        }
    }

    /**
     * Login a user and get variables
     */
    async loginUser(username, password, hwid = 'DISCORD_BOT') {
        try {
            const response = await axios.post(`${this.baseUrl}/license/login-secure.php`, {
                app_name: config.api.appName,
                app_key: this.appKey,
                app_secret: this.appSecret,
                username: username,
                password: password,
                hwid: hwid
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to login');
        }
    }

    /**
     * Get user information
     */
    async getUserInfo(username) {
        try {
            const response = await axios.get(`${this.baseUrl}/user/info.php`, {
                params: {
                    api_key: this.apiKey,
                    app_name: config.api.appName,
                    username: username
                }
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get user info');
        }
    }

    /**
     * Create a new license
     */
    async createLicense(duration, durationType = 'days', maxUses = 1) {
        try {
            const response = await axios.post(`${this.baseUrl}/license/create.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                duration: duration,
                duration_type: durationType,
                max_uses: maxUses
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create license');
        }
    }

    /**
     * Extend user subscription
     */
    async extendSubscription(username, days) {
        try {
            const response = await axios.post(`${this.baseUrl}/license/extend.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username,
                days: days
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to extend subscription');
        }
    }

    /**
     * Subtract days from user subscription
     */
    async subtractSubscription(username, days) {
        try {
            const response = await axios.post(`${this.baseUrl}/license/subtract.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username,
                days: days
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to subtract subscription');
        }
    }

    /**
     * Delete a user
     */
    async deleteUser(username) {
        try {
            const response = await axios.post(`${this.baseUrl}/user/delete.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete user');
        }
    }

    /**
     * Get all licenses
     */
    async getLicenses() {
        try {
            const response = await axios.get(`${this.baseUrl}/license/list.php`, {
                params: {
                    api_key: this.apiKey,
                    app_name: config.api.appName
                }
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get licenses');
        }
    }

    /**
     * Get all users
     */
    async getUsers() {
        try {
            const response = await axios.get(`${this.baseUrl}/user/list.php`, {
                params: {
                    api_key: this.apiKey,
                    app_name: config.api.appName
                }
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get users');
        }
    }

    /**
     * Reset user HWID
     */
    async resetHWID(username) {
        try {
            const response = await axios.post(`${this.baseUrl}/user/reset-hwid.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to reset HWID');
        }
    }

    /**
     * Ban a user
     */
    async banUser(username, reason = 'Banned via Discord Bot') {
        try {
            const response = await axios.post(`${this.baseUrl}/user/ban.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username,
                reason: reason
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to ban user');
        }
    }

    /**
     * Unban a user
     */
    async unbanUser(username) {
        try {
            const response = await axios.post(`${this.baseUrl}/user/unban.php`, {
                api_key: this.apiKey,
                app_name: config.api.appName,
                username: username
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to unban user');
        }
    }
}

module.exports = new CloudAuthAPI();
