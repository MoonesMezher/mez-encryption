import MezEncryptor from '../index.js';

const encryptor = MezEncryptor();

console.log('=== Mez Encryption Library Demo ===\n');

const demoText = "SECRET MESSAGE";

console.log('Demo Text:', demoText);

// Demo all encryption methods
console.log('\n--- Encryption Methods ---');
console.log('1. Caesar (shift 5):', encryptor.caesarEncrypt(demoText, 5));
console.log('2. Pigpen:', encryptor.pigpenEncrypt(demoText));
console.log('3. Hybrid:', encryptor.caesarPigpenEncrypt(demoText, 5));
console.log('4. Progressive:', encryptor.progressiveCaesarEncrypt(demoText, 3, 2));
console.log('5. Bidirectional:', encryptor.bidirectionalCaesarEncrypt(demoText, 4));

// Demo utilities
console.log('\n--- Utility Features ---');
console.log('Frequency Analysis:', MezEncryptor.Utils.frequencyAnalysis(demoText));
console.log('Random Key:', MezEncryptor.Utils.generateRandomKey());
console.log('Algorithm Explanation:', encryptor.explainAlgorithm('caesar'));

// Performance benchmark
console.log('\n--- Performance ---');
console.log(encryptor.benchmark(demoText, 'caesar', 1000));