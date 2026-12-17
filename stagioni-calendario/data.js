/* Dati del gioco: stagioni, feste, mesi, giorni, fogli del calendario, vero/falso.
   Per cambiare una domanda o un santo basta modificare questo file. */
const SEASONS=[
 {k:'inverno',name:'Inverno',say:"l'inverno",start:'21 dicembre',end:'20 marzo',icon:'❄️',c:'#2b6cb0',bg:'#e3f0fb'},
 {k:'primavera',name:'Primavera',say:'la primavera',start:'21 marzo',end:'20 giugno',icon:'🌸',c:'#2f855a',bg:'#e4f5ea'},
 {k:'estate',name:'Estate',say:"l'estate",start:'21 giugno',end:'22 settembre',icon:'☀️',c:'#b7791f',bg:'#fef3c7'},
 {k:'autunno',name:'Autunno',say:"l'autunno",start:'23 settembre',end:'20 dicembre',icon:'🍂',c:'#c2410c',bg:'#ffe4d6'}
];
const S=k=>SEASONS.find(s=>s.k===k);
const FESTE=[
 {name:'Capodanno',say:'Capodanno',date:'1 gennaio',day:'1',month:'gennaio',season:'inverno'},
 {name:'Epifania',say:"l'Epifania",date:'6 gennaio',day:'6',month:'gennaio',season:'inverno'},
 {name:'Carnevale',say:'Carnevale',date:'febbraio',season:'inverno',why:'Febbraio è in inverno.'},
 {name:'Pasqua',say:'Pasqua',date:'marzo o aprile',season:'primavera',why:'Pasqua arriva a marzo o ad aprile: è sempre primavera.'},
 {name:'Ferragosto',say:'Ferragosto',date:'15 agosto',day:'15',month:'agosto',season:'estate'},
 {name:'Ognissanti',say:'Ognissanti',date:'1 novembre',day:'1',month:'novembre',season:'autunno'},
 {name:'Immacolata',say:"l'Immacolata",date:'8 dicembre',day:'8',month:'dicembre',season:'autunno',why:"L'8 dicembre è ancora autunno: l'inverno inizia il 21 dicembre."},
 {name:'Natale',say:'Natale',date:'25 dicembre',day:'25',month:'dicembre',season:'inverno',why:"Il 25 dicembre l'inverno è già iniziato (il 21 dicembre)."}
];
const MONTHS=[['gennaio',31],['febbraio',28],['marzo',31],['aprile',30],['maggio',31],['giugno',30],['luglio',31],['agosto',31],['settembre',30],['ottobre',31],['novembre',30],['dicembre',31]];
const DAYS=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'];
const SHEETS={
 gen:{title:'GENNAIO',year:2027,color:'#1e4e8c',rows:[[1,'venerdì','Capodanno',1],[2,'sabato','S. Basilio',0],[3,'domenica','S. Genoveffa',1],[4,'lunedì','S. Ermete',0],[5,'martedì','S. Amelia',0],[6,'mercoledì','Epifania',1],[7,'giovedì','S. Raimondo',0]]},
 mag:{title:'MAGGIO',year:2027,color:'#8a5a00',rows:[[1,'sabato','Festa del Lavoro',1],[2,'domenica','S. Atanasio',1],[3,'lunedì','Ss. Filippo e Giacomo',0],[4,'martedì','S. Floriano',0],[5,'mercoledì','S. Irene',0],[6,'giovedì','S. Domenico Savio',0],[7,'venerdì','S. Flavia',0]]}
};
const VF=[
 ["L'estate inizia il 21 giugno.",true],["L'autunno inizia il 21 marzo.",false],["La primavera inizia il 21 marzo.",true],["L'inverno inizia il 21 dicembre.",true],
 ["Il Carnevale si festeggia ad agosto.",false],["La Pasqua cambia data ogni anno.",true],["Natale è il 25 dicembre.",true],["Ferragosto è in inverno.",false],
 ["L'Epifania è il 6 gennaio.",true],["Ognissanti è il 1° novembre.",true],["Tutti i mesi hanno 31 giorni.",false],["Febbraio è il mese più corto dell'anno.",true],
 ["Dicembre è il mese numero 10.",false],["Sul calendario ogni giorno ha il nome di un santo.",true],["Le domeniche sul calendario sono scritte in rosso.",true],
 ["Una settimana ha 5 giorni.",false],["Aprile ha 30 giorni.",true],["Un anno ha 12 mesi.",true]
];
