function evaluarEstudiante(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }   
    let promedio = suma / notas.length;
    if (promedio >= 7) {
        return "Aprobado";
    } else {
        return "reprobado";     

    }
}
function contarParesImpares(numeros) {
    let pares = 0;
    let impares = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
    return { pares, impares };
}
    function clasificarTemperaturas(temperaturas) {
    let contadorMuyCaluroso = 0;
    for (let i = 0; i < temperaturas.length; i++) {
        let temp = temperaturas[i];
        let rango = "";
        
        if (temp < 15) {
            rango = "Frio";
        } else if (temp >= 15 && temp < 25) {
            rango = "Templado";
        } else if (temp >= 25 && temp < 32) {
            rango = "Calido";
        } else {
            rango = "Muy caluroso";
        }
        
        switch (rango) {
            case "Frio":
                console.log(`Día ${i + 1}: ${temp}°C -> Rango: Frio`);
                break;
            case "Templado":
                console.log(`Día ${i + 1}: ${temp}°C -> Rango: Templado`);
                break;
            case "Calido":
                console.log(`Día ${i + 1}: ${temp}°C -> Rango: Calido`);
                break;
            case "Muy caluroso":
                console.log(`Día ${i + 1}: ${temp}°C -> Rango: Muy caluroso`);
                contadorMuyCaluroso++;
                break;
        }
    }
    return contadorMuyCaluroso;
}     
            


console.log(evaluarEstudiante([8, 9, 7, 6])); 
console.log(contarParesImpares([1, 2, 3, 4, 5, 6])); 
console.log(" Total días 'Muy calurosos':", clasificarTemperaturas([12, 20, 28, 35, 14, 33, 22]));