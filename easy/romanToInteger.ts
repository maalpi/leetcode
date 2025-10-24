function romanToInt(s: string): number {
    type Dici = Record<string, number>;

    const dicionario: Dici = {
                                'I': 1, 
                                'V': 5, 
                                'X': 10, 
                                'L': 50, 
                                'C': 100, 
                                'D': 500,
                                'M': 1000
                            }
    
    let caracteres: string[] = s.split('');
    let cont = 0;
    for (let i: number = 0; i < caracteres.length; i++) {
        if (dicionario[caracteres[i]] < dicionario[caracteres[i+1]]) {
            cont = cont + (Math.abs(dicionario[caracteres[i]]- dicionario[caracteres[i+1]]));
            i++;
        } else {
            cont = cont + dicionario[caracteres[i]];
        }
    } 

    return cont       
};

console.log(romanToInt("MCMXCIV"));

// O(n)