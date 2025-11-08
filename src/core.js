class Encryption {
    
    // Caesar Cryptogram Methods
    caesarEncrypt(text, shift) {
        if (typeof text !== 'string' || typeof shift !== 'number') {
            throw new Error('Text must be a string and shift must be a number');
        }
        
        let result = '';
        
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            
            // Handle uppercase letters
            if (char >= 'A' && char <= 'Z') {
                let code = text.charCodeAt(i);
                let shiftedCode = ((code - 65 + shift) % 26 + 26) % 26 + 65;
                result += String.fromCharCode(shiftedCode);
            }
            // Handle lowercase letters
            else if (char >= 'a' && char <= 'z') {
                let code = text.charCodeAt(i);
                let shiftedCode = ((code - 97 + shift) % 26 + 26) % 26 + 97;
                result += String.fromCharCode(shiftedCode);
            }
            // Handle non-alphabetic characters
            else {
                result += char;
            }
        }
        
        return result;
    }

    caesarDecrypt(text, shift) {
        return this.caesarEncrypt(text, -shift);
    }

    // Pigpen Cipher Methods
    pigpenEncrypt(text) {
        if (typeof text !== 'string') {
            throw new Error('Text must be a string');
        }

        const pigpenMap = {
            // First grid (no dots)
            'A': '⎡', 'B': '⎤', 'C': '⎣', 'D': '⎦',
            'E': '⎡⎤', 'F': '⎣⎦', 'G': '⎡⎦', 'H': '⎣⎤',
            'I': '⊢',
            
            // Second grid (with dots)
            'J': '⎡•', 'K': '•⎤', 'L': '⎣•', 'M': '•⎦',
            'N': '⎡⎤•', 'O': '⎣⎦•', 'P': '⎡⎦•', 'Q': '⎣⎤•',
            'R': '⊢•',
            
            // Remaining letters
            'S': '╱', 'T': '╲', 'U': '╳', 'V': '◢',
            'W': '◣', 'X': '◥', 'Y': '◤', 'Z': '⬚',
            
            // Numbers
            '0': '○', '1': '□', '2': '◇', '3': '△',
            '4': '▢', '5': '▤', '6': '▥', '7': '▦',
            '8': '▧', '9': '▨',
            
            ' ': ' '
        };

        let result = '';
        text = text.toUpperCase();

        for (let char of text) {
            if (pigpenMap[char]) {
                result += pigpenMap[char];
            } else {
                result += char;
            }
        }

        return result;
    }

    pigpenDecrypt(pigpenText) {
        if (typeof pigpenText !== 'string') {
            throw new Error('Pigpen text must be a string');
        }

        const reversePigpenMap = {
            '⎡': 'A', '⎤': 'B', '⎣': 'C', '⎦': 'D',
            '⎡⎤': 'E', '⎣⎦': 'F', '⎡⎦': 'G', '⎣⎤': 'H',
            '⊢': 'I',
            '⎡•': 'J', '•⎤': 'K', '⎣•': 'L', '•⎦': 'M',
            '⎡⎤•': 'N', '⎣⎦•': 'O', '⎡⎦•': 'P', '⎣⎤•': 'Q',
            '⊢•': 'R',
            '╱': 'S', '╲': 'T', '╳': 'U', '◢': 'V',
            '◣': 'W', '◥': 'X', '◤': 'Y', '⬚': 'Z',
            '○': '0', '□': '1', '◇': '2', '△': '3',
            '▢': '4', '▤': '5', '▥': '6', '▦': '7',
            '▧': '8', '▨': '9', ' ': ' '
        };

        let result = '';

        for (let symbol of pigpenText) {
            if (reversePigpenMap[symbol]) {
                result += reversePigpenMap[symbol];
            } else {
                result += symbol;
            }
        }

        return result;
    }

    // Utility Methods
    validateShift(shift) {
        if (!Number.isInteger(shift)) {
            throw new Error('Shift must be an integer');
        }
        return shift % 26;
    }
}

export default Encryption;