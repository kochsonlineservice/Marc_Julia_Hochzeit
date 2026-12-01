
function getHeaderTemplate() {
    return `
        <header class="header">
            <div class="header-content">

                <a href="#home" class="logo">
                    <img src="./assets/icons/favicon.svg" alt="Herz">
                    <span>Julia & Marc</span>
                </a>

                <nav class="navigation">
                    <a href="#home">Start</a>
                    <a href="#geschichte">Unsere Geschichte</a>
                    <a href="#hochzeit">Die Hochzeit</a>
                    <a href="#ablauf">Tagesablauf</a>
                    <a href="#location">Location</a>
                    <a href="./rueckmeldung.html" class="nav-rueckmeldung">
                        ♡ Rückmeldung
                    </a>
                </nav>

            </div>
        </header>
    `;
}


// =========================
// STARTBEREICH UND INHALT
// =========================

function getMainTemplate() {
    return `
        <!-- STARTBEREICH -->

        <section class="hero" id="home">

            <div class="hero-content">

                <div class="hero-text">

                    <p class="hero-einladung">Wir sagen</p>

                    <h1>Ja!</h1>

                    <div class="hero-namen">
                        Julia & Marc
                    </div>

                    <p class="hero-datum">
                        14. August 2027
                    </p>

                </div>

                <div class="hero-bild">
                    <img
                        src="./assets/img/julia-start.jpg"
                        alt="Julia und Marc"
                    >
                </div>

            </div>

        </section>


        <!-- COUNTDOWN -->

        <section class="countdown">

            <div class="countdown-container">

                <p class="countdown-klein">
                    Der große Tag rückt näher
                </p>

                <h2>Wir sagen Ja!</h2>

                <p class="countdown-datum">
                    14. August 2027
                </p>

                <div class="countdown-timer">

                    <div class="countdown-box">
                        <span id="tage">000</span>
                        <small>TAGE</small>
                    </div>

                    <div class="countdown-box">
                        <span id="stunden">00</span>
                        <small>STUNDEN</small>
                    </div>

                    <div class="countdown-box">
                        <span id="minuten">00</span>
                        <small>MINUTEN</small>
                    </div>

                    <div class="countdown-box">
                        <span id="sekunden">00</span>
                        <small>SEKUNDEN</small>
                    </div>

                </div>

                <p class="countdown-abschluss">
                    Wir freuen uns auf unseren gemeinsamen Tag!
                </p>

            </div>

        </section>


        <!-- UNSERE GESCHICHTE -->

        <section class="geschichte" id="geschichte">

            <div class="geschichte-intro">

                <p class="geschichte-klein">Ein gemeinsamer Weg</p>

                <h2>Unsere Geschichte</h2>

                <div class="geschichte-deko">
                    <span></span>
                    ♡
                    <span></span>
                </div>

                <p>
                    Jeder gemeinsame Moment erzählt ein Stück
                    unserer Geschichte. Wir freuen uns darauf,
                    diesen besonderen Weg mit euch zu teilen.
                </p>

            </div>

            <div class="geschichte-bilder">

                <div class="geschichte-karte">
                    <img
                        src="./assets/img/unsere-geschichte-1.webp"
                        alt="Julia und Marc"
                    >
                    <h3>Unser Kennenlernen</h3>
                </div>

                <div class="geschichte-karte">
                    <img
                        src="./assets/img/unsere-geschichte-2.jpeg"
                        alt="Julia und Marc"
                    >
                    <h3>Gemeinsame Wege</h3>
                </div>

                <div class="geschichte-karte">
                    <img
                        src="./assets/img/julia1.png"
                        alt="Julia und Marc"
                    >
                    <h3>Unser Glück</h3>
                </div>

            </div>

        </section>


        <!-- UNSERE HOCHZEIT -->

        <section class="hochzeit" id="hochzeit">

            <div class="hochzeit-intro">

                <p class="hochzeit-klein">Ein besonderer Tag</p>

                <h2>Unsere Hochzeit</h2>

                <div class="hochzeit-deko"></div>

                <p>
                    Wir freuen uns darauf, diesen besonderen Tag
                    gemeinsam mit euch zu feiern.
                </p>

            </div>

            <div class="hochzeit-infos">

                <div class="hochzeit-info">
                    <span class="hochzeit-icon">♡</span>
                    <h3>Wann?</h3>
                    <p>14. August 2027</p>
                </div>

                <div class="hochzeit-info">
    <span class="hochzeit-icon">♡</span>
    <h3>Wo?</h3>
    <p>
        <a
            href="https://www.google.com/maps/search/?api=1&query=Sonnenhof+1%2C+70378+Stuttgart-M%C3%BChlhausen"
            target="_blank"
            rel="noopener noreferrer"
        >
            Sonnenhof Eventlocation / Gewächshaus
        </a>
    </p>
</div>

                <div class="hochzeit-info">
                    <span class="hochzeit-icon">♡</span>
                    <h3>Mit wem?</h3>
                    <p>Mit unseren Lieblingsmenschen</p>
                </div>

            </div>

        </section>


        <!-- TAGESABLAUF -->

        <section class="ablauf" id="ablauf">

            <div class="ablauf-intro">

                <p class="ablauf-klein">Gemeinsam feiern</p>

                <h2>Unser Tagesablauf</h2>

                <div class="ablauf-deko"></div>

                <p>
                    Ein Tag voller Liebe, Freude und
                    unvergesslicher Momente.
                </p>

            </div>

            <div class="ablauf-liste">

                <div class="ablauf-punkt">
                    <span class="ablauf-uhrzeit">15:30</span>
                    <div class="ablauf-details">
                        <h3>Eintreffen der Gäste</h3>
                        <p>Schön, dass ihr da seid - macht es euch gemütlich, bis es los geht</p>
                    </div>
                </div>

                <div class="ablauf-punkt">
                    <span class="ablauf-uhrzeit">16:00</span>
                    <div class="ablauf-details">
                        <h3>Trauung</h3>
                        <p>Der schönste Moment unseres Tages</p>
                    </div>
                </div>

                <div class="ablauf-punkt">
                    <span class="ablauf-uhrzeit">16:30</span>
                    <div class="ablauf-details">
                        <h3>Anstoßen & Genießen</h3>
                        <p>Zeit zum Drücken, Anstoßen & für kleine Snacks</p>
                    </div>
                </div>

                <div class="ablauf-punkt">
                    <span class="ablauf-uhrzeit">18:30</span>
                    <div class="ablauf-details">
                        <h3>Abendessen</h3>
                        <p>Leckeres BBQ als Stärkung für den Abend - bevor die Party losgeht</p>
                    </div>
                </div>

            </div>

        </section>


        <!-- RÜCKMELDUNG -->

        <section class="rueckmeldung-einladung">

            <div class="rueckmeldung-einladung-inhalt">

                <p class="rueckmeldung-klein">
                    Wir freuen uns auf euch
                </p>

                <h2>Seid ihr dabei?</h2>

                <div class="rueckmeldung-deko">
                    <span></span>
                    ♡
                    <span></span>
                </div>

                <p>
                    Wir freuen uns sehr, diesen besonderen Tag
                    mit euch zu feiern.

                    Gebt uns bitte eine kurze Rückmeldung,
                    damit wir gemeinsam planen können.
                </p>

                <a
                    href="./rueckmeldung.html"
                    class="rueckmeldung-einladung-button"
                >
                    Jetzt Rückmeldung geben ♡
                </a>

                <p class="rueckmeldung-datum">
                    14. August 2027 · Julia & Marc
                </p>

            </div>

        </section>

    `;
}


// =========================
// LOCATION
// =========================

function getLocationTemplate() {
    return `
        <section class="location" id="location">

            <h2>Unsere Location</h2>

            <h3>Sonnenhof Eventlocation</h3>

            <div class="location-images">

                <img
                    src="./assets/img/sonnenhof1.webp"
                    alt="Sonnenhof Eventlocation"
                >

                <img
                    src="./assets/img/sonnenhof2.webp"
                    alt="Sonnenhof Eventlocation"
                >

                <img
                    src="./assets/img/sonnenhof3.webp"
                    alt="Sonnenhof Eventlocation"
                >

            </div>

            <p>
                Hier feiern Marc & Julia ihren besonderen Tag.
            </p>

           <a href="./location.html" class="location-button" target="_blank">
    Zur Location
</a>

        </section>
    `;
}


// =========================
// FOOTER
// =========================

function getFooterTemplate() {
    return `
        <footer>

            <p>© Marc & Julia – Unsere Hochzeit</p>

            <p>Wir freuen uns auf euch!</p>

            <a
                href="./impresum.html"
                target="_blank"
                rel="noopener"
            >
                Impressum
            </a>
            <a href="./datenschutz.html">
    Datenschutz
</a>

        </footer>
    `;
}
