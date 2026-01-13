// LeanCloud Service - Lazy/Optional Loading
// This module gracefully handles cases where LeanCloud SDK fails to load

let AV: any = null;
let initializationAttempted = false;
let initializationSuccessful = false;

const APP_ID = '74rwXnZkCcT4xGdxbL973GUN-gzGzoHsz';
const APP_KEY = 'F3G5gHBDnz3pu2fGfnbqhqYY';
const SERVER_URL = 'https://74rwxnzk.lc-cn-n1-shared.com';

// Initialize LeanCloud - completely optional, won't crash if SDK unavailable
export const initLeanCloud = async () => {
    if (initializationAttempted) return initializationSuccessful;
    initializationAttempted = true;

    try {
        // Dynamic import to prevent blocking if SDK fails
        const lcModule = await import('leancloud-storage');
        AV = lcModule.default || lcModule;

        if (!AV.applicationId) {
            AV.init({
                appId: APP_ID,
                appKey: APP_KEY,
                serverURL: SERVER_URL
            });
        }

        initializationSuccessful = true;
        console.log('✅ LeanCloud initialized successfully');
        return true;
    } catch (error) {
        console.warn('⚠️ LeanCloud SDK unavailable, running in offline mode:', error);
        initializationSuccessful = false;
        return false;
    }
};

// Check if LeanCloud is available
export const isLeanCloudAvailable = () => initializationSuccessful && AV !== null;

// --- Auth ---

export const signUp = async (username: string, password: string): Promise<any> => {
    if (!isLeanCloudAvailable()) {
        throw new Error('云服务暂不可用，请稍后重试');
    }
    const user = new AV.User();
    user.setUsername(username);
    user.setPassword(password);
    return await user.signUp();
};

export const logIn = async (username: string, password: string): Promise<any> => {
    if (!isLeanCloudAvailable()) {
        throw new Error('云服务暂不可用，请稍后重试');
    }
    return await AV.User.logIn(username, password);
};

export const logOut = async () => {
    if (!isLeanCloudAvailable()) return;
    return await AV.User.logOut();
};

export const getCurrentUser = (): any | null => {
    if (!isLeanCloudAvailable()) return null;
    return AV.User.current();
};


// --- Data Sync ---

interface UserBackupData {
    medName?: string;
    medTime?: string;
    avatarSkin?: string;
    age?: string;
    gender?: string;
    height?: string;
    weight?: string;
    email?: string;
    phone?: string;
    allergies?: string;
    labs?: any;
    labHistory?: any[];
    logs?: any;
    dimensions?: any;
    chatSessions?: any[]; // Chat history
    nextDoctorVisit?: string;
    userAvatar?: string;
}

export const saveUserData = async (data: UserBackupData) => {
    if (!isLeanCloudAvailable()) {
        console.warn('LeanCloud not available, skipping sync');
        return;
    }

    const user = AV.User.current();
    if (!user) {
        console.warn('Cannot save data: User not logged in');
        return;
    }

    try {
        if (data.medName) user.set('medName', data.medName);
        if (data.medTime) user.set('medTime', data.medTime);
        if (data.avatarSkin) user.set('avatarSkin', data.avatarSkin);
        if (data.age) user.set('age', data.age);
        if (data.gender) user.set('gender', data.gender);
        if (data.height) user.set('height', data.height);
        if (data.weight) user.set('weight', data.weight);
        if (data.email) user.set('email', data.email);
        if (data.phone) user.set('phone', data.phone);
        if (data.allergies) user.set('allergies', data.allergies);
        if (data.nextDoctorVisit) user.set('nextDoctorVisit', data.nextDoctorVisit);
        if (data.userAvatar) user.set('userAvatar', data.userAvatar);

        const Backup = AV.Object.extend('UserDataBackup');
        const query = new AV.Query('UserDataBackup');
        query.equalTo('user', user);
        let backup = await query.first();

        if (!backup) {
            backup = new Backup();
            backup.set('user', user);
            const acl = new AV.ACL();
            acl.setPublicReadAccess(false);
            acl.setWriteAccess(user, true);
            acl.setReadAccess(user, true);
            backup.setACL(acl);
        }

        if (data.labs) backup.set('labs', data.labs);
        if (data.labHistory) backup.set('labHistory', data.labHistory);
        if (data.logs) backup.set('logs', data.logs);
        if (data.dimensions) backup.set('dimensions', data.dimensions);
        if (data.chatSessions) backup.set('chatSessions', data.chatSessions);

        await Promise.all([user.save(), backup.save()]);
        console.log('Data synced to LeanCloud');
    } catch (error) {
        console.error('Failed to sync data:', error);
        throw error;
    }
};

export const clearCloudData = async () => {
    if (!isLeanCloudAvailable()) return;

    const user = AV.User.current();
    if (!user) return;

    try {
        // 1. Reset fields on User object
        const userFields = ['medName', 'medTime', 'avatarSkin', 'age', 'gender', 'height', 'weight', 'email', 'phone', 'allergies', 'nextDoctorVisit', 'userAvatar'];
        userFields.forEach((field: string) => user.unset(field));

        // 2. Find and delete Backup object
        const query = new AV.Query('UserDataBackup');
        query.equalTo('user', user);
        const backup = await query.first();

        if (backup) {
            await Promise.all([user.save(), backup.destroy()]);
        } else {
            await user.save();
        }

        console.log('Cloud data cleared successfully');
    } catch (error) {
        console.error('Failed to clear cloud data:', error);
        throw error;
    }
};

export const fetchUserData = async (): Promise<UserBackupData | null> => {
    if (!isLeanCloudAvailable()) return null;

    const user = AV.User.current();
    if (!user) return null;

    try {
        await user.fetch();

        const result: UserBackupData = {
            medName: user.get('medName'),
            medTime: user.get('medTime'),
            avatarSkin: user.get('avatarSkin'),
            age: user.get('age'),
            gender: user.get('gender'),
            height: user.get('height'),
            weight: user.get('weight'),
            email: user.get('email'),
            phone: user.get('phone'),
            allergies: user.get('allergies'),
            nextDoctorVisit: user.get('nextDoctorVisit'),
            userAvatar: user.get('userAvatar'),
        };

        const query = new AV.Query('UserDataBackup');
        query.equalTo('user', user);
        const backup = await query.first();

        if (backup) {
            result.labs = backup.get('labs');
            result.labHistory = backup.get('labHistory');
            result.logs = backup.get('logs');
            result.dimensions = backup.get('dimensions');
            result.chatSessions = backup.get('chatSessions');
        }

        return result;
    } catch (error) {
        console.error('Failed to fetch user data:', error);
        return null;
    }
};
