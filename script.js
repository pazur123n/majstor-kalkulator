
// MAJSTOR KALKULATOR 1.4

function otvori(alat) {
    const rezultat = document.getElementById("rezultat");

    if (alat === "cijevi") {
        rezultat.innerHTML = `
            <h3>🔩 Kalkulator cijevi PRO</h3>

            <label>Unutarnji promjer (mm)</label>
            <input id="promjer" type="number" placeholder="20">

            <label>Vanjski promjer (mm)</label>
            <input id="vanjski" type="number" placeholder="25">

            <label>Duljina jedne cijevi (m)</label>
            <input id="duljina" type="number" placeholder="10">

            <label>Broj cijevi</label>
            <input id="broj" type="number" value="1" min="1">

            <button onclick="izracunajCijev()">IZRAČUNAJ</button>
            <div id="rezultatCijevi"></div>
        `;
    }

    else if (alat === "grijanje") {
        rezultat.innerHTML = `
            <h3>🔥 Kalkulator grijanja</h3>

            <label>Duljina prostorije (m)</label>
            <input id="duzinaSobe" type="number" placeholder="5">

            <label>Širina prostorije (m)</label>
            <input id="sirinaSobe" type="number" placeholder="4">

            <label>Visina prostorije (m)</label>
            <input id="visinaSobe" type="number" value="2.6">

            <label>Izolacija</label>
            <select id="izolacija">
                <option value="30">Odlična</option>
                <option value="40" selected>Dobra</option>
                <option value="50">Prosječna</option>
                <option value="70">Slaba</option>
            </select>

            <label>Željena temperatura (°C)</label>
            <input id="temperatura" type="number" value="22">

            <button onclick="izracunajGrijanje()">IZRAČUNAJ GRIJANJE</button>
            <div id="rezultatGrijanja"></div>
        `;
    }

    else if (alat === "materijal") {
        rezultat.innerHTML = `
            <h3>📦 Kalkulator materijala PRO</h3>

            <label>Duljina cijevi (m)</label>
            <input id="mCijevi" type="number" placeholder="20">

            <label>Cijena cijevi po metru (€)</label>
            <input id="cCijevi" type="number" placeholder="2.50" step="0.01">

            <label>Broj koljena</label>
            <input id="koljena" type="number" value="0">

            <label>Cijena jednog koljena (€)</label>
            <input id="cKoljeno" type="number" value="0" step="0.01">

            <label>Broj mufni</label>
            <input id="mufne" type="number" value="0">

            <label>Cijena jedne mufne (€)</label>
            <input id="cMufna" type="number" value="0" step="0.01">

            <label>Broj T-komada</label>
            <input id="tKomadi" type="number" value="0">

            <label>Cijena jednog T-komada (€)</label>
            <input id="cT" type="number" value="0" step="0.01">

            <button onclick="izracunajMaterijal()">IZRAČUNAJ MATERIJAL</button>
            <div id="rezultatMaterijala"></div>
        `;
    }

    else if (alat === "troskovi") {
        rezultat.innerHTML = `
            <h3>💶 Kalkulator troškova</h3>

            <label>Cijena materijala (€)</label>
            <input id="materijalCijena" type="number" value="0" step="0.01">

            <label>Broj sati rada</label>
            <input id="satiRada" type="number" value="1" step="0.5">

            <label>Cijena sata rada (€)</label>
            <input id="cijenaSata" type="number" value="20" step="0.01">

            <label>Putni troškovi (€)</label>
            <input id="putni" type="number" value="0" step="0.01">

            <label>Ostali troškovi (€)</label>
            <input id="ostali" type="number" value="0" step="0.01">

            <button onclick="izracunajTroskove()">IZRAČUNAJ CIJENU</button>
            <div id="rezultatTroskova"></div>
        `;
    }
}


// 1. KALKULATOR CIJEVI

function izracunajCijev() {
    const unutarnji = Number(document.getElementById("promjer").value);
    const vanjski = Number(document.getElementById("vanjski").value);
    const duljina = Number(document.getElementById("duljina").value);
    const broj = Number(document.getElementById("broj").value);

    if (
        unutarnji <= 0 ||
        vanjski < unutarnji ||
        duljina <= 0 ||
        broj <= 0 ||
        !Number.isInteger(broj)
    ) {
        alert("Provjeri unesene podatke!");
        return;
    }

    const ukupnaDuljina = duljina * broj;
    const voda = Math.PI * unutarnji ** 2 * ukupnaDuljina / 4000;
    const unutarnja = Math.PI * unutarnji / 1000 * ukupnaDuljina;
    const vanjska = Math.PI * vanjski / 1000 * ukupnaDuljina;

    document.getElementById("rezultatCijevi").innerHTML = `
        <h3>📊 Rezultati</h3>
        <p>Broj cijevi: <b>${broj} kom</b></p>
        <p>Ukupna duljina: <b>${ukupnaDuljina.toFixed(2)} m</b></p>
        <p>💧 Količina vode: <b>${voda.toFixed(2)} L</b></p>
        <p>Unutarnja površina: <b>${unutarnja.toFixed(2)} m²</b></p>
        <p>Vanjska površina: <b>${vanjska.toFixed(2)} m²</b></p>
    `;
}


// 2. KALKULATOR GRIJANJA

function izracunajGrijanje() {
    const duzina = Number(document.getElementById("duzinaSobe").value);
    const sirina = Number(document.getElementById("sirinaSobe").value);
    const visina = Number(document.getElementById("visinaSobe").value);
    const faktor = Number(document.getElementById("izolacija").value);
    const temperatura = Number(document.getElementById("temperatura").value);

    if (
        duzina <= 0 ||
        sirina <= 0 ||
        visina <= 0 ||
        temperatura < 5 ||
        temperatura > 35
    ) {
        alert("Provjeri unesene podatke!");
        return;
    }

    const povrsina = duzina * sirina;
    const volumen = povrsina * visina;
    const snaga = volumen * faktor;
    const rezerva = snaga * 1.10;

    document.getElementById("rezultatGrijanja").innerHTML = `
        <h3>🔥 Rezultat grijanja</h3>
        <p>Površina: <b>${povrsina.toFixed(2)} m²</b></p>
        <p>Volumen: <b>${volumen.toFixed(2)} m³</b></p>
        <p>Temperatura: <b>${temperatura} °C</b></p>
        <p>Procijenjena snaga: <b>${Math.round(snaga)} W</b></p>
        <h2>Preporučena snaga: ${Math.round(rezerva)} W</h2>
        <small>Orijentacijski izračun, nije zamjena za toplinski proračun.</small>
    `;
}


// 3. KALKULATOR MATERIJALA

function izracunajMaterijal() {
    const duljina = Number(document.getElementById("mCijevi").value);
    const cijenaCijevi = Number(document.getElementById("cCijevi").value);
    const koljena = Number(document.getElementById("koljena").value);
    const cijenaKoljeno = Number(document.getElementById("cKoljeno").value);
    const mufne = Number(document.getElementById("mufne").value);
    const cijenaMufna = Number(document.getElementById("cMufna").value);
    const tKomadi = Number(document.getElementById("tKomadi").value);
    const cijenaT = Number(document.getElementById("cT").value);

    const podaci = [
        duljina, cijenaCijevi, koljena, cijenaKoljeno,
        mufne, cijenaMufna, tKomadi, cijenaT
    ];

    if (
        podaci.some(x => !Number.isFinite(x) || x < 0) ||
        duljina <= 0 ||
        !Number.isInteger(koljena) ||
        !Number.isInteger(mufne) ||
        !Number.isInteger(tKomadi)
    ) {
        alert("Provjeri unesene količine i cijene!");
        return;
    }

    const ukupnoCijevi = duljina * cijenaCijevi;
    const ukupnoKoljeno = koljena * cijenaKoljeno;
    const ukupnoMufna = mufne * cijenaMufna;
    const ukupnoT = tKomadi * cijenaT;

    const ukupnaCijena =
        ukupnoCijevi + ukupnoKoljeno + ukupnoMufna + ukupnoT;

    document.getElementById("rezultatMaterijala").innerHTML = `
        <h3>📊 Popis materijala</h3>
        <p>Cijevi: ${duljina} m – ${ukupnoCijevi.toFixed(2)} €</p>
        <p>Koljena: ${koljena} kom – ${ukupnoKoljeno.toFixed(2)} €</p>
        <p>Mufne: ${mufne} kom – ${ukupnoMufna.toFixed(2)} €</p>
        <p>T-komadi: ${tKomadi} kom – ${ukupnoT.toFixed(2)} €</p>
        <hr>
        <h2>UKUPNO: ${ukupnaCijena.toFixed(2)} €</h2>
    `;
}


// 4. KALKULATOR TROŠKOVA

function izracunajTroskove() {
    const materijal = Number(document.getElementById("materijalCijena").value);
    const sati = Number(document.getElementById("satiRada").value);
    const cijenaSata = Number(document.getElementById("cijenaSata").value);
    const putni = Number(document.getElementById("putni").value);
    const ostali = Number(document.getElementById("ostali").value);

    if (
        [materijal, sati, cijenaSata, putni, ostali]
        .some(x => !Number.isFinite(x) || x < 0) ||
        sati <= 0
    ) {
        alert("Provjeri unesene podatke!");
        return;
    }

    const rad = sati * cijenaSata;
    const ukupno = materijal + rad + putni + ostali;

    document.getElementById("rezultatTroskova").innerHTML = `
        <h3>📊 Obračun posla</h3>
        <p>Materijal: ${materijal.toFixed(2)} €</p>
        <p>Rad: ${rad.toFixed(2)} €</p>
        <p>Putni troškovi: ${putni.toFixed(2)} €</p>
        <p>Ostali troškovi: ${ostali.toFixed(2)} €</p>
        <hr>
        <h2>UKUPNO: ${ukupno.toFixed(2)} €</h2>
    `;
}
