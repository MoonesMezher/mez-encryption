import Encryption from './core.js';

class AdvancedEncryption extends Encryption {
    
    // Hybrid Encryption Methods
    caesarPigpenEncrypt(text, caesarShift) {
        const caesarEncrypted = this.caesarEncrypt(text, caesarShift);
        return this.pigpenEncrypt(caesarEncrypted);
    }

    caesarPigpenDecrypt(encryptedText, caesarShift) {
        const pigpenDecrypted = this.pigpenDecrypt(encryptedText);
        return this.caesarDecrypt(pigpenDecrypted, caesarShift);
    }

    // Progressive Caesar Cipher
    progressiveCaesarEncrypt(text, initialShift, step = 1) {
        if (typeof text !== 'string') {
            throw new Error('Text must be a string');
        }

        let result = '';
        let currentShift = initialShift;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            
            if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
                result += this.caesarEncrypt(char, currentShift);
                currentShift += step;
            } else {
                result += char;
            }
        }

        return result;
    }

    progressiveCaesarDecrypt(text, initialShift, step = 1) {
        if (typeof text !== 'string') {
            throw new Error('Text must be a string');
        }

        let result = '';
        let currentShift = initialShift;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            
            if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
                result += this.caesarDecrypt(char, currentShift);
                currentShift += step;
            } else {
                result += char;
            }
        }

        return result;
    }

    // Bi-directional Caesar
    bidirectionalCaesarEncrypt(text, shift) {
        let result = '';
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const currentShift = i % 2 === 0 ? shift : -shift;
            
            if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
                result += this.caesarEncrypt(char, currentShift);
            } else {
                result += char;
            }
        }

        return result;
    }

    bidirectionalCaesarDecrypt(text, shift) {
        return this.bidirectionalCaesarEncrypt(text, shift);
    }

    // Custom Alphabet Caesar
    customAlphabetCaesar(text, shift, alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
        if (typeof text !== 'string' || typeof alphabet !== 'string') {
            throw new Error('Text and alphabet must be strings');
        }

        let result = '';
        const upperAlphabet = alphabet.toUpperCase();
        const lowerAlphabet = alphabet.toLowerCase();

        for (let char of text) {
            const upperIndex = upperAlphabet.indexOf(char);
            const lowerIndex = lowerAlphabet.indexOf(char);

            if (upperIndex !== -1) {
                const newIndex = (upperIndex + shift) % upperAlphabet.length;
                const adjustedIndex = newIndex < 0 ? newIndex + upperAlphabet.length : newIndex;
                result += upperAlphabet[adjustedIndex];
            } else if (lowerIndex !== -1) {
                const newIndex = (lowerIndex + shift) % lowerAlphabet.length;
                const adjustedIndex = newIndex < 0 ? newIndex + lowerAlphabet.length : newIndex;
                result += lowerAlphabet[adjustedIndex];
            } else {
                result += char;
            }
        }

        return result;
    }

    // Security Features
    addSalt(text, salt = 'XQ') {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            result += text[i];
            if (i < text.length - 1 && Math.random() > 0.7) {
                result += salt[Math.floor(Math.random() * salt.length)];
            }
        }
        return result;
    }

    removeSalt(text, salt = 'XQ') {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            if (!salt.includes(text[i]) || (i > 0 && salt.includes(text[i-1]))) {
                result += text[i];
            }
        }
        return result;
    }

    // Educational Features
    explainAlgorithm(method) {
        const explanations = {
            'caesar': 'Caesar cipher shifts each letter by a fixed number of positions in the alphabet.',
            'pigpen': 'Pigpen cipher uses geometric symbols and grids to represent letters.',
            'progressive': 'Progressive Caesar changes shift value with each character.',
            'bidirectional': 'Bidirectional Caesar alternates between forward and backward shifts.'
        };

        return explanations[method] || 'Algorithm explanation not available.';
    }

    // Performance Benchmark
    benchmark(text, method, iterations = 1000) {
        const start = performance.now();
        
        for (let i = 0; i < iterations; i++) {
            switch (method) {
                case 'caesar':
                    this.caesarEncrypt(text, 3);
                    break;
                case 'pigpen':
                    this.pigpenEncrypt(text);
                    break;
                case 'hybrid':
                    this.caesarPigpenEncrypt(text, 3);
                    break;
            }
        }
        
        const end = performance.now();
        return `${method} took ${((end - start) / iterations).toFixed(4)}ms per operation`;
    }
}

export default AdvancedEncryption;