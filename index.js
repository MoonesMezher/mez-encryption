import AdvancedEncryption from './src/advanced.js';
import { EncryptionUtils } from './src/utils.js';

const encryptor = () => {
    try {
        return new AdvancedEncryption();
    } catch (error) {
        throw new Error(`Failed to initialize encryptor: ${error.message}`);
    }
}

// Export main encryptor
const MezEncryptor = encryptor;

// Attach utilities to main export
MezEncryptor.Utils = EncryptionUtils;

// Export classes for advanced usage
MezEncryptor.AdvancedEncryption = AdvancedEncryption;
MezEncryptor.EncryptionUtils = EncryptionUtils;

// Environment-specific exports
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MezEncryptor;
} else if (typeof window !== 'undefined') {
    window.MezEncryptor = MezEncryptor;
}

export default MezEncryptor;
export { AdvancedEncryption, EncryptionUtils };