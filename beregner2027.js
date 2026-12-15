
const PRISER = {
  gasVedligehold: 1562.50,
  evidaFast: 2051.44,
  fjernvarmeMWh: 705.00,
  fjernvarmeEffektM2: 31.50,
  fjernvarmeAbonnement: 837.50,
  fjernvarmeVedligehold: 162.50,
  gasBraendvaerdiKWhM3: 11,
  fastBidragAndel: 0.70
};

// Hent formularværdier
function getGasM3() {
  return Number(document.getElementById('gasM3').value);
}

function getNaturgasPris() {
  return Number(document.getElementById('naturgasPris').value);
}

function getBBRareal() {
  return Number(document.getElementById('areal').value);
}

function getVirkningsgrad() {
  return Number(document.getElementById('fyralder').value);
}

// Kontrol af boligareal
function max400() {
  if (getBBRareal() > 400) {
    alert('Denne beregner kan ikke håndtere boligarealer over 400 m2. Kontakt venligst Fjernvarme Horsens direkte.');
    return false;
  }
  return true;
}

// Validering
function validate() {
  const gas = document.getElementById('gasM3').value.trim();
  const areal = document.getElementById('areal').value.trim();

  if (gas === '' || !Number.isFinite(getGasM3()) || getGasM3() <= 0) {
    alert('Du skal indtaste et gyldigt gasforbrug større end 0!');
  } else if (areal === '' || !Number.isFinite(getBBRareal()) || getBBRareal() <= 0) {
    alert('Du skal indtaste et gyldigt boligareal større end 0!');
  } else if (!max400()) {
    return false;
  } else if (getVirkningsgrad() <= 0) {
    alert('Du skal vælge gasfyrets alder!');
  } else if (getNaturgasPris() <= 0) {
    alert('Du skal vælge en gyldig naturgaspris!');
  } else {
    calculate();
  }

  return false;
}

// Beregning
function calculate() {

  // Varmeforbrug i MWh
  const antalMWh =
    getGasM3() *
    PRISER.gasBraendvaerdiKWhM3 *
    getVirkningsgrad() / 1000;

  // Naturgas inklusive moms, service og Evida
  const gasPris =
    getGasM3() * getNaturgasPris() +
    PRISER.gasVedligehold +
    PRISER.evidaFast;

  // Fjernvarmens faste bidrag inklusive moms
  const fast =
    getBBRareal() * PRISER.fjernvarmeEffektM2 +
    PRISER.fjernvarmeAbonnement;

  // Variabelt bidrag inklusive moms
  const variabel =
    antalMWh * PRISER.fjernvarmeMWh;

  // 70 %-regel efter eksisterende afregningsmodel
  const fastMax =
    Math.min(fast, variabel * PRISER.fastBidragAndel);

  const fjernvarmePris =
    Math.max(variabel + fastMax, fast) +
    PRISER.fjernvarmeVedligehold;

  // Sammenligning
  const difference = gasPris - fjernvarmePris;
  const erMerpris = difference < 0;

  const klasse = erMerpris
    ? 'resultaterbad'
    : 'resultatergod';

  const procent =
    Math.abs((fjernvarmePris / gasPris - 1) * 100);

  // Vis varmeforbrug
  document.getElementById('forbrug').innerHTML =
    '<strong>' +
    (Math.round(antalMWh * 100) / 100)
      .toString().replace('.', ',') +
    ' MWh</strong>';

  // Vis naturgaspris
  document.getElementById('naturgas').innerHTML =
    '<strong>' + Math.round(gasPris) + ' kr.</strong>';

  // Vis fjernvarmepris
  document.getElementById('fjernvarme').innerHTML =
    '<strong>' + Math.round(fjernvarmePris) + ' kr.</strong>';

  // Vis besparelse eller merpris
  document.getElementById('posNeg').textContent =
    erMerpris
      ? 'Årlig merpris ift. naturgas: '
      : 'Årlig besparelse ift. naturgas: ';

  document.getElementById('resultat').innerHTML =
    '<strong>' +
    Math.round(Math.abs(difference)) +
    ' kr.</strong>';

  document.getElementById('procent').innerHTML =
    '<strong>' + Math.round(procent) + ' %</strong>';

  // Farver på resultatfelter
  ['posNeg', 'resultat', 'procent', 'posNeg2']
    .forEach(function (id) {
      document.getElementById(id).className = klasse;
    });

  // CO2-beregning
  const kgCO2 =
    antalMWh * (211.66 - 32.32);

  const redCO2 =
    antalMWh > 0
      ? kgCO2 * 100 / (211.66 * antalMWh)
      : 0;

  const kmBil = kgCO2 / 125 * 1000;

  document.getElementById('kgCO2').innerHTML =
    'Miljøet spares årligt for udledning af <strong>' +
    Math.round(kgCO2) +
    ' kg</strong> CO<sub>2</sub>, ';

  document.getElementById('redCO2').innerHTML =
    'CO<sub>2</sub>-udledningen til boligopvarmning reduceres med <strong>' +
    Math.round(redCO2) +
    '%</strong>.';

  document.getElementById('kmBil').innerHTML =
    'svarende til <strong>' +
    Math.round(kmBil) +
    ' km</strong>s kørsel i en fossil bil.';

  // Vis resultater
  document.getElementById('resultater').style.display = 'block';
}

// Skjul resultater
function hideResults() {
  document.getElementById('resultater').style.display = 'none';
}

// Vis formular

function showForm() {
    hideResults();
}


// Nulstil
function resetForm() {
  document.getElementById('beregner').reset();
  hideResults();
}

window.addEventListener('load', showForm);
