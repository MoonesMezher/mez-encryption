// Utility functions for the encryption library
export class EncryptionUtils {    
    static frequencyAnalysis(text) {
        const frequency = {};
        const cleanText = text.replace(/[^A-Za-z]/g, '').toUpperCase();
        
        for (let char of cleanText) {
            frequency[char] = (frequency[char] || 0) + 1;
        }
        
        // Convert to array and sort
        const sorted = Object.entries(frequency)
            .sort(([,a], [,b]) => b - a)
            .reduce((r, [k, v]) => ({ ...r, [k]: v }), {});
            
        return sorted;
    }

    static detectCaesarShift(encryptedText, sampleText = 'ETAOINSHRDLCUMWFGYPBVKJXQZ') {
        const encryptedFreq = this.frequencyAnalysis(encryptedText);
        const encryptedLetters = Object.keys(encryptedFreq);
        const sampleLetters = sampleText.split('');
        
        if (encryptedLetters.length === 0) return 0;
        
        // Simple shift detection based on most frequent letter
        const mostFrequentEncrypted = encryptedLetters[0];
        const mostFrequentExpected = sampleLetters[0]; // 'E' in English
        
        const shift = (mostFrequentEncrypted.charCodeAt(0) - mostFrequentExpected.charCodeAt(0) + 26) % 26;
        return shift;
    }

    static validateText(text, allowedChars = null) {
        if (typeof text !== 'string') {
            throw new Error('Input must be a string');
        }
        
        if (allowedChars) {
            const regex = new RegExp(`^[${allowedChars}]*$`);
            if (!regex.test(text)) {
                throw new Error(`Text contains invalid characters. Only ${allowedChars} are allowed.`);
            }
        }
        
        return true;
    }

    static generateRandomKey(length = 10, charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
        let key = '';
        for (let i = 0; i < length; i++) {
            key += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        return key;
    }

    static stringToBinary(text) {
        return text.split('').map(char => {
            return char.charCodeAt(0).toString(2).padStart(8, '0');
        }).join(' ');
    }

    static binaryToString(binary) {
        return binary.split(' ').map(bin => {
            return String.fromCharCode(parseInt(bin, 2));
        }).join('');
    }
}

export default EncryptionUtils;