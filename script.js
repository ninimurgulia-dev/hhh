// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    const pes = Number(inT1Pes.value);
    const alcada = Number(inT1Alcada.value);

    if (pes <= 0 || alcada <= 0) {
        outT1.textContent = 'Introdueix un pes i una alçada vàlids.';
        outT1.classList.remove('alerta-activa');
        return;
    }

    const imc = pes / (alcada * alcada);
    outT1.textContent = `El teu IMC és ${imc.toFixed(2)}`;

    if (imc < 18.5 || imc > 25) {
        outT1.classList.add('alerta-activa');
    } else {
        outT1.classList.remove('alerta-activa');
    }
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
const AFORAMENT_MAXIM = 5;
let persones = 0;

btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

function entrarTasca2() {
    if (persones < AFORAMENT_MAXIM) {
        persones++;
        actualitzarAforament();
    }
}

function sortirTasca2() {
    if (persones > 0) {
        persones--;
        actualitzarAforament();
    }
}

function actualitzarAforament() {
    if (persones === AFORAMENT_MAXIM) {
        outT2.textContent = 'AFORAMENT COMPLET';
        outT2.classList.add('alerta-activa');
    } else {
        outT2.textContent = `Persones dins: ${persones} / ${AFORAMENT_MAXIM}`;
        outT2.classList.remove('alerta-activa');
    }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    const longitud = inT3Pass.value.length;

    if (longitud === 0) {
        outT3.textContent = 'Esperant contrasenya...';
        outT3.style.backgroundColor = '';
    } else if (longitud < 6) {
        outT3.textContent = 'Dèbil';
        outT3.style.backgroundColor = '#fee2e2';
    } else if (longitud <= 10) {
        outT3.textContent = 'Mitjana';
        outT3.style.backgroundColor = '#fef08a';
    } else {
        outT3.textContent = 'Forta';
        outT3.style.backgroundColor = '#dcfce7';
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    const preu = Number(inT4Preu.value);
    const codi = inT4Codi.value.trim().toUpperCase();

    if (preu <= 0) {
        outT4.textContent = 'Introdueix un import vàlid.';
        return;
    }

    const importAlt = preu > 50;
    const codiValid = codi === 'PROMO10';
    let descompte = 0;

    // Primer el cas més restrictiu (&&), després el general (||)
    if (importAlt && codiValid) {
        descompte = 20;
    } else if (importAlt || codiValid) {
        descompte = 10;
    }

    const preuFinal = preu - (preu * descompte / 100);
    outT4.textContent = `Descompte: ${descompte}% | Preu final: ${preuFinal.toFixed(2)} €`;
}


// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    const n = Number(inT5Max.value);

    if (!Number.isInteger(n) || n < 1) {
        outT5.textContent = 'Introdueix un número enter més gran que 0.';
        return;
    }

    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            suma += i;
        }
    }

    outT5.textContent = `La suma dels parells fins a ${n} és ${suma}`;
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    if (inT6Num.value === '') {
        outT6.textContent = 'Introdueix un número.';
        return;
    }

    const num = Number(inT6Num.value);
    let taula = '';

    for (let i = 1; i <= 10; i++) {
        const res = num * i;
        const estrella = res % 5 === 0 ? ' ⭐' : '';
        taula += `${num} x ${i} = ${res}${estrella}<br>`;
    }

    outT6.innerHTML = taula;
}


// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);
let intentsRestants = 0;

function executarTasca7() {
    const numeroSecret = 5;

        //Leer entradas
        if (intentosGastados < 3) {
            let numero = Number(inT7Intent.value);
         }

        // Comprobación de acierto
        let mensaje = "";
        if (numero == numeroSecreto) 1
        mensaje = "HAS ACERTADO";
        }

        else {
        mensaje = "HAS FALLADO";
        // Mensaje por salida
        outT7.textContent = mensaje;
        intentosGastados ++;
        }
    if (intentosGastados == 3) {
    btnT7.disabled = true;
    }
