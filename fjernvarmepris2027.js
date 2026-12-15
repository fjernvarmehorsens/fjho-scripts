
'use strict';

(function () {

    const PRISER = Object.freeze({
        forbrug: 705.00,
        effekt: 31.50,
        abonnement: 837.50,
        vedligehold: 162.50,
        andel: 0.70
    });

    const kroner = new Intl.NumberFormat('da-DK', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    const mwhFormat = new Intl.NumberFormat('da-DK', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // Beregning af fjernvarmepris
    function beregnFjernvarme(mwh, areal) {

        // Variable bidrag
        const forbrugsbidrag =
            mwh * PRISER.forbrug;

        // Faste bidrag
        const effektbidrag =
            areal * PRISER.effekt;

        const abonnement =
            PRISER.abonnement;

        const faste =
            effektbidrag + abonnement;

        // 70 %-regel
        const fasteEfterRegel = Math.min(
            faste,
            forbrugsbidrag * PRISER.andel
        );

        // Minimumsbetaling fra eksisterende model
        const bidrag = Math.max(
            forbrugsbidrag + fasteEfterRegel,
            faste
        );

        // Samlet rabat i forhold til normalpris
        const rabat = Math.max(
            0,
            forbrugsbidrag + faste - bidrag
        );

        // Årlig pris inkl. vedligeholdelse
        const total =
            bidrag + PRISER.vedligehold;

        // Knækpunkt hvor minimumsbetalingen ophører
        const minimumsKnaek =
            faste /
            (PRISER.forbrug * (1 + PRISER.andel));

        // Knækpunkt hvor 70 %-rabatten ophører
        const rabatKnaek =
            faste /
            (PRISER.forbrug * PRISER.andel);

        return {
            forbrugsbidrag,
            effektbidrag,
            abonnement,
            faste,
            rabat,
            total,
            minimumsKnaek,
            rabatKnaek
        };
    }

    // Læs tal med både komma og punktum
    function laesTal(felt) {

        const tekst = felt.value
            .trim()
            .replace(/\s/g, '')
            .replace(',', '.');

        return tekst === '' ? NaN : Number(tekst);
    }

    // Opdater et resultatfelt
    function visKr(id, tal) {

        document.getElementById(id).textContent =
            kroner.format(tal) + ' kr.';
    }

    // Vis resultat
    function visResultat(r) {

        visKr(
            'fjv-forbrugsbidrag',
            r.forbrugsbidrag
        );

        visKr(
            'fjv-effektbidrag',
            r.effektbidrag
        );

        visKr(
            'fjv-abonnement',
            r.abonnement
        );

        visKr(
            'fjv-faste',
            r.faste
        );

        visKr(
            'fjv-vedligehold',
            PRISER.vedligehold
        );

        visKr(
            'fjv-total',
            r.total
        );

        // Rabat
        const rabatFelt =
            document.getElementById('fjv-rabat');

        rabatFelt.textContent =
            r.rabat > 0.005
                ? '−' + kroner.format(r.rabat) + ' kr.'
                : '0,00 kr.';

        // Farvelogik
        const rabatRaekke =
            document.getElementById('fjv-rabatraekke');

        rabatRaekke.classList.remove(
            'resultatergod',
            'resultaterbad'
        );

        rabatRaekke.classList.add(
            r.rabat > 0.005
                ? 'resultatergod'
                : 'resultaterbad'
        );

        // Knækpunkter
        document.getElementById(
            'fjv-knakpunkt'
        ).textContent =
            '70 %-rabatten ophører ved et årligt ' +
            'forbrug på ca. ' +
            mwhFormat.format(r.rabatKnaek) +
            ' MWh.';

        document.getElementById(
            'fjv-minimum'
        ).textContent =
            'Ved et forbrug under ca. ' +
            mwhFormat.format(r.minimumsKnaek) +
            ' MWh gælder minimumsbetalingen ' +
            'svarende til de faste bidrag.';

        // Vis resultatfeltet
        document.getElementById(
            'fjv-resultater'
        ).hidden = false;
    }

    // Initialisering
    function initFjernvarmeBeregner() {

        const formular =
            document.getElementById('fjv-prisform');

        const resultater =
            document.getElementById('fjv-resultater');

let fejl = document.getElementById('fjv-fejl');

if (!formular || !resultater) {
    console.error(
        'Fjernvarmeberegnerens formular eller resultatfelt blev ikke fundet.'
    );
    return;
}

if (!fejl) {
    fejl = document.createElement('p');
    fejl.id = 'fjv-fejl';
    fejl.setAttribute('role', 'alert');
    formular.appendChild(fejl);
}

const forklaring = document.querySelector(
    '#fjv-resultater .fjv-forklaring'
);

if (forklaring) {
    [
        'fjv-knakpunkt',
        'fjv-minimum'
    ].forEach(function (id) {
        if (!document.getElementById(id)) {
            const p = document.createElement('p');
            p.id = id;
            forklaring.appendChild(p);
        }
    });
}

        resultater.hidden = true;

        // Beregn
        formular.addEventListener(
            'submit',
            function (event) {

                event.preventDefault();

                const mwh = laesTal(
                    document.getElementById('fjv-mwh')
                );

                const areal = laesTal(
                    document.getElementById('fjv-areal')
                );

                fejl.textContent = '';
                resultater.hidden = true;

                // Validering
                if (
                    !Number.isFinite(mwh) ||
                    mwh <= 0 ||
                    !Number.isFinite(areal) ||
                    areal <= 0
                ) {
                    fejl.textContent =
                        'Indtast et gyldigt forbrug og boligareal større end 0.';
                    return;
                }

                if (areal > 400) {
                    fejl.textContent =
                        'Beregneren kan ikke håndtere boligarealer over 400 m².';
                    return;
                }

                const resultat =
                    beregnFjernvarme(mwh, areal);

                visResultat(resultat);
            }
        );

        // Nulstil
        formular.addEventListener(
            'reset',
            function () {

                resultater.hidden = true;
                fejl.textContent = '';
            }
        );
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initFjernvarmeBeregner
        );
    } else {
        initFjernvarmeBeregner();
    }

})();
