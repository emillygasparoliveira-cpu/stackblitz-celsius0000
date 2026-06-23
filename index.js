const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite a temperatura inicial em Celsius: ", (inicialInput) => {
    rl.question("Digite a temperatura final em Celsius: ", (finalInput) => {
        
        const celsius_inicial = parseInt(inicialInput);
        const celsius_final = parseInt(finalInput);
        
        if (isNaN(celsius_inicial) || isNaN(celsius_final)) {
            console.log("Por favor, insira números válidos.");
            rl.close();
            return;
        }

        console.log("\n" + "=".repeat(25));
        console.log(`${'Celsius (°C)'.padEnd(12)} | ${'Fahrenheit (°F)'.padEnd(12)}`);
        console.log("=".repeat(25));

        // Define se vai subir (1) ou descer (-1) na contagem
        const passo = celsius_inicial <= celsius_final ? 1 : -1;

        // Laço para fazer a repetição de um ponto ao outro
        for (let c = celsius_inicial; passo === 1 ? c <= celsius_final : c >= celsius_final; c += passo) {
            // Fórmula de conversão: F = (C * 9/5) + 32
            const f = (c * 9/5) + 32;
            
            // Exibe os valores alinhados na tabela
            console.log(`${c.toString().padEnd(12)} | ${f.toFixed(1).padEnd(12)}`);
        }

        console.log("=".repeat(25));
        rl.close();
    });
});