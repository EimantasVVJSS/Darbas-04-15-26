// let name;
// let age;
// let veikla;


// const sar = {
//     name : "Algimantas",
//     age : 25,
//     veikla : 'IT SPEC'
// }

// if (age < 18) {
//     console.log("Energetiniai: granted")
// }else {
//     console.log('energetinai: denied')
// }

// const animal = 'cat'

// if(animal == "cat") {
//     console.log('taip kate')
// } else {
//     console.log('ne kate')
// }

// if(animal == "dog") {
//     console.log('taip dog')
// } else {
//     console.log('ne kate')
// }


// switch (animal) {
//     case 'dog':
//         console.log('taip suo');
//         break;
//     case 'cat':
//         console.log('taip kate');
//         break;
//     default:
//         console.log('n/a')
//         break;
//     }


//     const foo = 5;
// let output = "Output: ";
// switch (foo) {
//   case 0:
//     output += "So ";
//   case 1:
//     output += "What ";
//     output += "Is ";
//   case 2:
//     output += "Your ";
//   case 3:
//     output += "Name";
//   case 4:
//     output += "?";
//     console.log(output);
//     break;
//   case 5:
//     output += "!";
//     console.log(output);
//     break;
//   default:
//     console.log("Please pick a number from 0 to 5!");
// }






// uzd 1
// const diena = 5;

// switch(diena) { 
//     case 1: 
//         console.log('pirmadienis');
//         break;
//     case 2:
//         console.log('antradienis');
//         break;
//     case 3:
//         console.log('treciadienis');
//         break;
//     case 4:
//         console.log('ketvirtadienis');
//         break;
//     case 5:
//         console.log('penktadienis');
//         break;
//     case 6:
//         console.log('sestadienis');
//         break;
//     case 7:
//         console.log('sekmadienis');
//         break;
//     default:
//         console.log('Neteisingai nurodytas skaicius');
// }

// // uzd 2 

// const men = 'Rugsejis';

// switch(men) { 
//     case 'Sausis': 
//         console.log('Sausis!');
//         break;
//     case 'Vasaris':
//         console.log('Vasaris!');
//         break;
//     case 'Kovas':
//         console.log('Kovas!');
//         break;
//     case 'Balandis':
//         console.log('Balandis!');
//         break;
//     case 'Geguze':
//         console.log('Geguze!');
//         break;
//     case 'Birzelis':
//         console.log('Birzelis!');
//         break;
//     case 'Liepa':
//         console.log('Liepa!');
//         break;
//     case 'Rugpjutis': 
//         console.log('Rugpjutis');
//         break;
//     case 'Rugsejis': 
//         console.log('Rugsejis');
//         break;
//     case 'spalis':
//         console.log('Spalis!');
//         break;
//     case 'lapkritis':
//         console.log('lapkritis!');
//         break;
//     case 12:
//         console.log('Gruodis!');
//         break;
//     default:
//         console.log('Irasytas ne menesio pavadinimas');
// }


// conditionals
// uzd1



const sk1 = 4;
const sk2 = 6;
if (sk1 > sk2) {
    console.log('sk1 yra didesnis')
} if (sk2 > sk1) {
    console.log('sk2 yra didesnis')
} else (sk1 == sk2); {
    console.log('lygus')
}

// uzd2

const age = 17;

if (age >= 0 && age <=12) {
    console.log('vaikas')
} if (age >= 13 && age <=17) {
    console.log('paauglys')
} else if (age >= 18 && age <=64) {
    console.log('suages arba senjoras')
}

// uzd 3

const menesis = 9;

switch(true) {
    case (menesis >= 0 && menesis <= 2):
        console.log('Ziema');
        break;
    case (menesis >= 3 && menesis <= 5):
        console.log('pavasaris');
        break;
    case (menesis >= 6 && menesis <= 8):
        console.log('vasara');
        break;
    case (menesis >= 9 && menesis <= 11):
        console.log('ruduo');
        break;
    default:
        console.log('Netinkamas Numeris');
}

//  uzd 4

const egz_rez = 89;

if (egz_rez >= 90 && egz_rez <=100) {
    console.log('A')
}
if (egz_rez >= 80 && egz_rez <=89) {
    console.log('B')
}
if (egz_rez >= 70 && egz_rez <=79) {
    console.log('C')
}
if (egz_rez >= 60 && egz_rez <=69) {
    console.log('D')
}
if (egz_rez >= 50 && egz_rez <=59) {
    console.log('E')
}
if (egz_rez >= 0 && egz_rez <=49) {
    console.log('Nepakankamas')
}

// uzd 5

const laikas = 19;

if (laikas >= 5 && laikas <=11) {
    console.log('rytas')
}
if (laikas >= 12 && laikas <=17) {
    console.log('popiete')
}
if (laikas >= 18 && laikas <=22) {
    console.log('vakaras')
}
if (laikas >= 23 && laikas <=4) {
    console.log('naktis')
}

// uzd 6
const diena = 5;

switch(diena) { 
    case 1: 
        console.log('Šiandien, pirmadienis, sėkmingos savaitės pradžios!');
        break;
    case 2:
        console.log('Šiandien, antradienis,  sėkmingos savaitės pradžios!');
        break;
    case 3:
        console.log('Šiandien, treciadienis,  sėkmingos savaitės pradžios!');
        break;
    case 4:
        console.log('Šiandien, ketvirtadienis,  sėkmingos savaitės pradžios!');
        break;
    case 5:
        console.log('Šiandien, penktadienis,  sėkmingos savaitės pradžios!');
        break;
    case 6:
        console.log('Šiandien, sestadienis,  sėkmingos savaitės pradžios!');
        break;
    case 7:
        console.log('Šiandien, sekmadienis, sėkmingos savaitės pradžios! ');
        break;
    default:
        console.log('Neteisingai nurodytas skaicius, sėkmingos savaitės pradžios!');
}

// uzd 7 