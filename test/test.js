import MezEncryptor from '../index.js';

const encryptor = MezEncryptor();

console.log('=== Mez Encryption Library Tests ===\n');

// Test Basic Caesar Cipher
console.log('1. Basic Caesar Cipher:');
const originalText = "HELLO WORLD";
const caesarEncrypted = encryptor.caesarEncrypt(originalText, 3);
console.log('Original:', originalText);
console.log('Encrypted:', caesarEncrypted);
console.log('Decrypted:', encryptor.caesarDecrypt(caesarEncrypted, 3));

// Test Pigpen Cipher
console.log('\n2. Pigpen Cipher:');
const pigpenEncrypted = encryptor.pigpenEncrypt(originalText);
console.log('Original:', originalText);
console.log('Encrypted:', pigpenEncrypted);
console.log('Decrypted:', encryptor.pigpenDecrypt(pigpenEncrypted));

// Test Hybrid Encryption
console.log('\n3. Hybrid Caesar-Pigpen:');
const hybridEncrypted = encryptor.caesarPigpenEncrypt(originalText, 3);
console.log('Original:', originalText);
console.log('Encrypted:', hybridEncrypted);
console.log('Decrypted:', encryptor.caesarPigpenDecrypt(hybridEncrypted, 3));

// Test Progressive Caesar
console.log('\n4. Progressive Caesar:');
const progressiveEncrypted = encryptor.progressiveCaesarEncrypt(originalText, 3, 1);
console.log('Original:', originalText);
console.log('Encrypted:', progressiveEncrypted);
console.log('Decrypted:', encryptor.progressiveCaesarDecrypt(progressiveEncrypted, 3, 1));

// Test Utilities
console.log('\n5. Utility Functions:');
const freqAnalysis = MezEncryptor.Utils.frequencyAnalysis(originalText);
console.log('Frequency Analysis:', freqAnalysis);

// Test Error Handling
console.log('\n6. Error Handling:');
try {
    encryptor.caesarEncrypt(123, 3);
} catch (error) {
    console.log('Error caught:', error.message);
}

console.log('\n=== All Tests Completed ===');