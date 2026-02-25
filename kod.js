function nagyitKep(melyikKep) {
    let kep = document.getElementById("nagykep");
    kep.src = melyikKep;
}

function visszaKep() {
    let kep = document.getElementById("nagykep");
    kep.src = "ures.jpg";
}

function kivalaszt(melyikTermek) {
    console.log("appple");
    let termekNevek = [
        "Kingston HyperX Predator 16GB (4x4GB) DDR4 3200MHz HX432C16PB3K4/16",
        "LG 27MP59G-P Monitor",
        "Western Digital Red 3.5\" 2TB 5400rpm 64MB SATA3 WD20EFRX",
        "Chieftec Smart 500W (GPS-500A8)"
    ];
    let db = window.prompt("Hány darabot szeretne?");
    if (db != null) {
        db = parseInt(db);
        if (db > 0) {
            let kosar = document.getElementById("kosar");
            let ujSor = document.createElement("p");
            ujSor.innerHTML = db + " db " + termekNevek[melyikTermek];
            kosar.appendChild(ujSor);
        }
    }
}
