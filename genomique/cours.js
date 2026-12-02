
// ==========================================
// OMICSCODE - FORMATION GÉNOMIQUE & NGS
// ==========================================


// ==========================================
// LAB 01 - ANALYSEUR DE SÉQUENCES ADN
// ==========================================

const sequenceInitiale = "ATGCGGCTATCGATCGGCTA";

const champADN = document.getElementById("sequence-adn");
const boutonAnalyse = document.getElementById("analyser-adn");
const boutonReset = document.getElementById("reset-adn");
const resultatsADN = document.getElementById("resultats-adn");

function analyserADN() {

    // Nettoyage de la séquence
    const sequence = champADN.value
        .toUpperCase()
        .replace(/\s/g, "");

    // Vérification de la séquence
    if (!/^[ATGCN]+$/.test(sequence)) {

        resultatsADN.textContent =
            "Erreur : saisissez une séquence non vide contenant uniquement A, T, G, C ou N.";

        return;
    }

    // Comptage des nucléotides
    const comptes = {
        A: 0,
        T: 0,
        G: 0,
        C: 0,
        N: 0
    };

    for (const base of sequence) {
        comptes[base]++;
    }

    const longueur = sequence.length;

    // Calcul du contenu en GC
    // Les bases N sont exclues du dénominateur

    const basesConnues = longueur - comptes.N;

    const gc = basesConnues > 0
        ? ((comptes.G + comptes.C) / basesConnues * 100).toFixed(2) + " %"
        : "Non défini";

    // Calcul du contenu en AT

    const at = basesConnues > 0
        ? ((comptes.A + comptes.T) / basesConnues * 100).toFixed(2) + " %"
        : "Non défini";

    // Dictionnaire des bases complémentaires

    const complements = {
        A: "T",
        T: "A",
        G: "C",
        C: "G",
        N: "N"
    };

    // Calcul de la séquence complémentaire

    const complementaire = sequence
        .split("")
        .map(base => complements[base])
        .join("");

    // Calcul du reverse complement

    const reverseComplement = complementaire
        .split("")
        .reverse()
        .join("");

    // Couleurs des nucléotides

    const couleurs = {
        A: "#16835d",
        T: "#d97706",
        G: "#2563eb",
        C: "#9333a8",
        N: "#64748b"
    };

    // Construction du graphique

    let graphique = "";

    for (const base of ["A", "T", "G", "C", "N"]) {

        const pourcentage =
            (comptes[base] / longueur * 100).toFixed(2);

        graphique += `
            <div class="ligne-base">

                <strong style="color:${couleurs[base]}">
                    ${base}
                </strong>

                <div class="barre-fond">

                    <div class="barre-base"
                         style="width:${pourcentage}%;
                                background:${couleurs[base]}">
                    </div>

                </div>

                <span>
                    ${comptes[base]} (${pourcentage} %)
                </span>

            </div>
        `;
    }

    // Affichage des résultats

    resultatsADN.innerHTML = `

        <h3>Résultats de l'analyse</h3>

        <div class="statistiques-adn">

            <div class="stat-adn">
                <span>Longueur</span>
                <strong>${longueur}</strong>
                <small>nucléotides</small>
            </div>

            <div class="stat-adn">
                <span>Contenu GC</span>
                <strong>${gc}</strong>
            </div>

            <div class="stat-adn">
                <span>Contenu AT</span>
                <strong>${at}</strong>
            </div>

            <div class="stat-adn">
                <span>Bases indéterminées</span>
                <strong>${comptes.N}</strong>
            </div>

        </div>

        <h3>Composition nucléotidique</h3>

        ${graphique}

        <h3>Séquence initiale (5′ → 3′)</h3>

        <div class="sequence-resultat">
            ${sequence}
        </div>

        <h3>Séquence complémentaire (3′ → 5′)</h3>

        <div class="sequence-resultat">
            ${complementaire}
        </div>

        <h3>Reverse complement (5′ → 3′)</h3>

        <div class="sequence-resultat">
            ${reverseComplement}
        </div>

        <p class="note-scientifique">
            Les bases N sont exclues du calcul
            des pourcentages GC et AT.
            Les pourcentages du graphique sont calculés
            sur la longueur totale de la séquence.
        </p>

    `;
}


// Activation du laboratoire

if (champADN && boutonAnalyse && boutonReset && resultatsADN) {

    boutonAnalyse.addEventListener("click", analyserADN);

    boutonReset.addEventListener("click", function () {

        champADN.value = sequenceInitiale;

        analyserADN();

    });

    analyserADN();
}


// ==========================================
// QUIZ - CHAPITRE 1
// ==========================================

const quiz1 = document.getElementById("quiz-chapitre1");
const resultatQuiz1 = document.getElementById("resultat-quiz1");

if (quiz1 && resultatQuiz1) {

    quiz1.addEventListener("submit", function (event) {

        event.preventDefault();

        const bonnesReponses = {
            q1: "b",
            q2: "b",
            q3: "c",
            q4: "b"
        };

        const explications = {

            q1: "Un génome contient des gènes, mais aussi des régions régulatrices, intergéniques et répétées.",

            q2: "Le complément de ATGC est TACG. En inversant son ordre, on obtient GCAT.",

            q3: "Le contenu GC est égal à (30 + 20) / 100 × 100 = 50 %.",

            q4: "La taille du génome ne détermine pas directement la complexité biologique d'un organisme."

        };

        const donnees = new FormData(quiz1);

        let score = 0;
        let correction = "";

        for (const question in bonnesReponses) {

            const reponse = donnees.get(question);

            const correcte =
                reponse === bonnesReponses[question];

            if (correcte) {
                score++;
            }

            correction += `

                <div class="correction-question
                    ${correcte ? "correct" : "incorrect"}">

                    <strong>
                        Question ${question.substring(1)} :
                        ${correcte
                            ? "✓ Bonne réponse"
                            : "✗ Réponse incorrecte"}
                    </strong>

                    <p>${explications[question]}</p>

                </div>

            `;
        }

        const pourcentage = score / 4 * 100;

        let appreciation;

        if (score === 4) {
            appreciation = "Excellent ! Vous maîtrisez les notions essentielles.";
        } else if (score === 3) {
            appreciation = "Très bien ! Encore quelques notions à consolider.";
        } else if (score === 2) {
            appreciation = "Vous progressez. Relisez les explications.";
        } else {
            appreciation = "Prenez le temps de revoir le chapitre et réessayez.";
        }

        resultatQuiz1.innerHTML = `

            <div class="score-quiz">

                <h3>Votre résultat</h3>

                <strong>${score} / 4</strong>

                <p>${pourcentage} % de bonnes réponses</p>

                <p>${appreciation}</p>

            </div>

            ${correction}

        `;

    });

    quiz1.addEventListener("reset", function () {

        resultatQuiz1.innerHTML = "";

    });

}

// ==========================================
// LAB 02 - SIMULATEUR PAIRED-END
// ==========================================

const boutonOverlap = document.getElementById("calculer-overlap");
const resultatOverlap = document.getElementById("resultat-overlap");

function simulerPairedEnd() {

    const fragment = Number(
        document.getElementById("taille-fragment").value
    );

    const read = Number(
        document.getElementById("taille-read").value
    );

    // Vérification des valeurs

    if (
        !Number.isInteger(fragment) ||
        !Number.isInteger(read) ||
        fragment <= 0 ||
        read <= 0
    ) {

        resultatOverlap.textContent =
            "Veuillez saisir des nombres entiers strictement positifs.";

        return;
    }

    if (read > fragment) {

        resultatOverlap.textContent =
            "La longueur du read dépasse celle du fragment. Ce cas peut entraîner la lecture des adaptateurs et n'est pas représenté dans ce modèle simplifié.";

        return;
    }

    // Calcul du chevauchement

    const overlap = Math.max(0, 2 * read - fragment);

    // Calcul de la région non séquencée

    const regionNonLue = Math.max(0, fragment - 2 * read);

    // Proportion du fragment couverte

    const proportionCouverte =
        Math.min(100, (2 * read / fragment) * 100);

    // Interprétation scientifique

    let interpretation;

    if (overlap >= 12) {

        interpretation =
            "Le chevauchement atteint le minimum de 12 bases utilisé par défaut dans DADA2. La fusion reste conditionnée à la concordance des séquences.";

    } else if (overlap > 0) {

        interpretation =
            "Les reads se chevauchent, mais le chevauchement est inférieur au minimum utilisé par défaut dans DADA2.";

    } else if (regionNonLue === 0) {

        interpretation =
            "Les deux reads se rejoignent sans chevauchement. Une fusion classique fondée sur le chevauchement n'est pas possible.";

    } else {

        interpretation =
            "Les deux reads sont séparés par une région non séquencée. Ils ne peuvent pas être fusionnés par chevauchement.";

    }

    // Dimensions du schéma SVG

    const largeur = 500;
    const debut = 50;
    const fin = debut + largeur;

    const largeurRead = largeur * read / fragment;

    const largeurOverlap =
        largeur * overlap / fragment;

    const largeurNonLue =
        largeur * regionNonLue / fragment;

    const pointe = Math.min(12, largeurRead / 2);

    // Zone de chevauchement

    const zoneOverlap = overlap > 0
        ? `
            <rect
                x="${fin - largeurRead}"
                y="65"
                width="${largeurOverlap}"
                height="140"
                fill="#f5c451"
                opacity="0.35"
                rx="4"
            />
        `
        : "";

    // Zone non séquencée

    const zoneNonLue = regionNonLue > 0
        ? `
            <rect
                x="${debut + largeurRead}"
                y="65"
                width="${largeurNonLue}"
                height="140"
                fill="#dc2626"
                opacity="0.12"
            />
        `
        : "";

    // Affichage des résultats

    resultatOverlap.innerHTML = `

        <h3>Résultats de la simulation</h3>

        <svg viewBox="0 0 600 260"
             xmlns="http://www.w3.org/2000/svg"
             role="img"
             aria-label="Simulation du chevauchement des reads">

            <rect width="600" height="260"
                  rx="12" fill="#f4f8fb"/>

            <text x="300" y="30"
                  text-anchor="middle"
                  font-size="17" fill="#123b59">

                Fragment biologique : ${fragment} pb

            </text>

            <rect x="${debut}" y="45"
                  width="${largeur}" height="18"
                  rx="5" fill="#94a3b8"/>

            ${zoneOverlap}
            ${zoneNonLue}

            <!-- Read 1 -->

            <polygon
                points="
                    ${debut},90
                    ${debut + largeurRead - pointe},90
                    ${debut + largeurRead},105
                    ${debut + largeurRead - pointe},120
                    ${debut},120
                "
                fill="#2563eb"
            />

            <text x="50" y="145"
                  font-size="16" fill="#2563eb">

                R1 : ${read} nt

            </text>

            <!-- Read 2 -->

            <polygon
                points="
                    ${fin},165
                    ${fin - largeurRead + pointe},165
                    ${fin - largeurRead},180
                    ${fin - largeurRead + pointe},195
                    ${fin},195
                "
                fill="#16835d"
            />

            <text x="550" y="220"
                  text-anchor="end"
                  font-size="16" fill="#16835d">

                R2 : ${read} nt

            </text>

            <text x="300" y="247"
                  text-anchor="middle"
                  font-size="15" fill="#123b59">

                ${overlap > 0
                    ? "Chevauchement : " + overlap + " pb"
                    : regionNonLue > 0
                    ? "Région non lue : " + regionNonLue + " pb"
                    : "Aucun chevauchement"}

            </text>

        </svg>

        <div class="statistiques-adn">

            <div class="stat-adn">
                <span>Fragment</span>
                <strong>${fragment}</strong>
                <small>pb</small>
            </div>

            <div class="stat-adn">
                <span>Chevauchement</span>
                <strong>${overlap}</strong>
                <small>pb</small>
            </div>

            <div class="stat-adn">
                <span>Région non lue</span>
                <strong>${regionNonLue}</strong>
                <small>pb</small>
            </div>

            <div class="stat-adn">
                <span>Fragment couvert</span>
                <strong>${proportionCouverte.toFixed(1)} %</strong>
            </div>

        </div>

        <h3>Interprétation bioinformatique</h3>

        <p>${interpretation}</p>

        <p class="note-scientifique">
            Chevauchement théorique =
            max(0, 2 × longueur du read − longueur du fragment).
        </p>

    `;
}

if (boutonOverlap && resultatOverlap) {

    boutonOverlap.addEventListener(
        "click",
        simulerPairedEnd
    );

    simulerPairedEnd();

}


// ==========================================
// LAB 03 - PROFONDEUR DE SÉQUENÇAGE
// ==========================================

const boutonCouverture =
    document.getElementById("calculer-couverture");

const resultatCouverture =
    document.getElementById("resultat-couverture");

function calculerProfondeur() {

    const genomeMb = Number(
        document.getElementById("taille-genome").value
    );

    const nombre = Number(
        document.getElementById("nombre-reads").value
    );

    const longueur = Number(
        document.getElementById("longueur-read").value
    );

    const mode = Number(
        document.getElementById("mode-sequencage").value
    );

    // Validation des données

    if (
        !Number.isFinite(genomeMb) ||
        !Number.isSafeInteger(nombre) ||
        !Number.isFinite(longueur) ||
        genomeMb <= 0 ||
        nombre <= 0 ||
        longueur <= 0 ||
        ![1, 2].includes(mode)
    ) {

        resultatCouverture.textContent =
            "Veuillez saisir des valeurs positives et un nombre entier valide de reads ou de paires.";

        return;
    }

    // Conversion de Mb en bases

    const genomeBases = genomeMb * 1000000;

    // Nombre total de reads

    const totalReads = nombre * mode;

    // Quantité totale de bases séquencées

    const totalBases = totalReads * longueur;

    // Profondeur moyenne théorique

    const profondeur = totalBases / genomeBases;

    if (
        !Number.isSafeInteger(totalReads) ||
        !Number.isFinite(totalBases) ||
        !Number.isFinite(profondeur) ||
        !Number.isFinite(genomeBases)
    ) {

        resultatCouverture.textContent =
            "Les valeurs saisies dépassent les limites du calculateur.";

        return;
    }

    // Formatage des nombres

    const format = valeur =>
        valeur.toLocaleString("fr-FR", {
            maximumFractionDigits: 4
        });

    // Affichage des résultats

    resultatCouverture.innerHTML = `

        <h3>Résultats du calcul</h3>

        <div class="score-quiz">

            <p>Profondeur moyenne théorique</p>

            <strong>${format(profondeur)} ×</strong>

        </div>

        <div class="tableau-scroll">

            <table>

                <tbody>

                    <tr>
                        <th>Taille du génome</th>
                        <td>${format(genomeMb)} Mb</td>
                    </tr>

                    <tr>
                        <th>Nombre total de reads</th>
                        <td>${format(totalReads)}</td>
                    </tr>

                    <tr>
                        <th>Longueur moyenne</th>
                        <td>${format(longueur)} nt</td>
                    </tr>

                    <tr>
                        <th>Total des bases séquencées</th>
                        <td>${format(totalBases)}</td>
                    </tr>

                    <tr>
                        <th>Quantité de données</th>
                        <td>${format(totalBases / 1000000)} Mb</td>
                    </tr>

                </tbody>

            </table>

        </div>

        <h3>Détail du calcul</h3>

        <pre><code>C = (N × L) / G

C = (${format(totalReads)} × ${format(longueur)})
    / ${format(genomeBases)}

C = ${format(profondeur)} ×</code></pre>

        <div class="a-retenir">

            <strong>Interprétation scientifique</strong>

            <p>
                La quantité de bases produites représente
                environ ${format(profondeur)} fois
                la taille du génome cible.
            </p>

            <p>
                Cette estimation théorique ne garantit
                pas que toutes les régions du génome
                sont couvertes de manière uniforme.
            </p>

        </div>

        <p class="note-scientifique">

            Ce calcul suppose que toutes les bases
            séquencées proviennent du génome cible.
            Il ne tient pas compte des contaminants,
            du filtrage, des duplications techniques
            ni des biais de séquençage.

        </p>

    `;
}

if (boutonCouverture && resultatCouverture) {

    boutonCouverture.addEventListener(
        "click",
        calculerProfondeur
    );

    calculerProfondeur();

}


// ==========================================
// QUIZ - CHAPITRE 2
// ==========================================

const quiz2 = document.getElementById("quiz-chapitre2");
const resultatQuiz2 = document.getElementById("resultat-quiz2");

if (quiz2 && resultatQuiz2) {

    quiz2.addEventListener("submit", function (event) {

        event.preventDefault();

        const bonnesReponses = {

            q1: "b",
            q2: "a",
            q3: "c",
            q4: "b",
            q5: "b"

        };

        const explications = {

            q1: "Illumina permet de séquencer simultanément de nombreux échantillons grâce au multiplexage. Cette technologie est couramment utilisée pour le métabarcoding.",

            q2: "PacBio HiFi combine des lectures longues et une haute précision, deux caractéristiques particulièrement utiles pour assembler des génomes complexes.",

            q3: "Oxford Nanopore propose des protocoles permettant le séquençage direct de molécules d'ARN.",

            q4: "Le chevauchement théorique est égal à 250 + 250 - 400 = 100 pb.",

            q5: "Une profondeur moyenne élevée ne garantit pas une couverture complète. Certaines régions peuvent être fortement couvertes et d'autres totalement absentes."

        };

        const donnees = new FormData(quiz2);

        let score = 0;
        let correction = "";

        for (const question in bonnesReponses) {

            const correcte =
                donnees.get(question) === bonnesReponses[question];

            if (correcte) {
                score++;
            }

            correction += `

                <div class="correction-question
                    ${correcte ? "correct" : "incorrect"}">

                    <strong>

                        Question ${question.substring(1)} :

                        ${correcte
                            ? "✓ Bonne réponse"
                            : "✗ Réponse incorrecte"}

                    </strong>

                    <p>${explications[question]}</p>

                </div>

            `;
        }

        let appreciation;

        if (score === 5) {

            appreciation =
                "Excellent ! Vous maîtrisez les notions essentielles du chapitre.";

        } else if (score >= 4) {

            appreciation =
                "Très bien ! Vous avez acquis de solides connaissances.";

        } else if (score >= 3) {

            appreciation =
                "Vous progressez. Prenez le temps de relire les corrections.";

        } else {

            appreciation =
                "Revenez sur les concepts du chapitre avant de réessayer.";

        }

        resultatQuiz2.innerHTML = `

            <div class="score-quiz">

                <h3>Votre résultat</h3>

                <strong>${score} / 5</strong>

                <p>${score / 5 * 100} % de bonnes réponses</p>

                <p>${appreciation}</p>

            </div>

            ${correction}

        `;

    });

    quiz2.addEventListener("reset", function () {

        resultatQuiz2.innerHTML = "";

    });

}
// ==========================================
// LAB 04 - INSPECTEUR DE DONNÉES FASTQ
// ==========================================

const champFastq = document.getElementById("contenu-fastq");
const boutonFastq = document.getElementById("analyser-fastq");
const boutonInvalide = document.getElementById("tester-fastq-invalide");
const boutonResetFastq = document.getElementById("reset-fastq");
const resultatsFastq = document.getElementById("resultats-fastq");

if (champFastq && boutonFastq && boutonInvalide &&
    boutonResetFastq && resultatsFastq) {

    const fastqInitial = champFastq.value;

    function analyserFastq() {

        const contenu = champFastq.value.trim();

        if (!contenu) {
            resultatsFastq.textContent =
                "Erreur : aucune donnée FASTQ.";
            return;
        }

        const lignes = contenu.split(/\r?\n/);

        if (lignes.length % 4 !== 0) {
            resultatsFastq.textContent =
                "Erreur : le nombre de lignes doit être un multiple de quatre.";
            return;
        }

        let totalReads = 0;
        let totalBases = 0;
        let totalN = 0;
        let totalGC = 0;
        let basesConnues = 0;
        let totalQ20 = 0;
        let totalQ30 = 0;
        let sommeQualites = 0;
        let longueurs = [];
        let tableau = "";

        for (let i = 0; i < lignes.length; i += 4) {

            const identifiant = lignes[i];
            const sequence = lignes[i + 1].toUpperCase();
            const separateur = lignes[i + 2];
            const qualites = lignes[i + 3];

            const numero = i / 4 + 1;

            if (!identifiant.startsWith("@") ||
                !separateur.startsWith("+")) {

                resultatsFastq.textContent =
                    "Erreur de structure dans le read " + numero;
                return;
            }

            if (!/^[ATGCRYSWKMBDHVN]+$/.test(sequence)) {

                resultatsFastq.textContent =
                    "Séquence invalide dans le read " + numero;
                return;
            }

            if (sequence.length !== qualites.length) {

                resultatsFastq.textContent =
                    "Erreur dans le read " + numero +
                    " : la longueur de la séquence ne correspond pas à celle des qualités.";
                return;
            }

            if (!/^[!-~]+$/.test(qualites)) {

                resultatsFastq.textContent =
                    "Caractères de qualité invalides dans le read " + numero;
                return;
            }

            totalReads++;
            totalBases += sequence.length;
            longueurs.push(sequence.length);

            let readN = 0;
            let readQ30 = 0;
            let sommeRead = 0;
            let visualisation = "";

            for (let j = 0; j < sequence.length; j++) {

                const base = sequence[j];

                const phred = qualites.charCodeAt(j) - 33;

                if (base === "N") {
                    totalN++;
                    readN++;
                }

                if ("ATGC".includes(base)) {
                    basesConnues++;
                }

                if (base === "G" || base === "C") {
                    totalGC++;
                }

                if (phred >= 20) {
                    totalQ20++;
                }

                if (phred >= 30) {
                    totalQ30++;
                    readQ30++;
                }

                sommeQualites += phred;
                sommeRead += phred;

                const couleur = phred >= 30
                    ? "#16835d"
                    : phred >= 20
                    ? "#d97706"
                    : "#dc2626";

                visualisation += `
                    <span style="
                        display:inline-flex;
                        flex-direction:column;
                        align-items:center;
                        background:${couleur};
                        color:white;
                        padding:5px;
                        margin:2px;
                        border-radius:4px;
                        min-width:28px;
                    ">
                        <strong>${base}</strong>
                        <small>Q${phred}</small>
                    </span>
                `;
            }

            tableau += `
                <tr>
                    <td>Read ${numero}</td>
                    <td>${sequence.length}</td>
                    <td>${readN}</td>
                    <td>${(sommeRead / sequence.length).toFixed(2)}</td>
                    <td>${(readQ30 / sequence.length * 100).toFixed(2)} %</td>
                </tr>

                <tr>
                    <td colspan="5">
                        ${visualisation}
                    </td>
                </tr>
            `;
        }

        const longueurMoyenne =
            totalBases / totalReads;

        const pourcentageN =
            totalN / totalBases * 100;

        const pourcentageGC = basesConnues > 0
            ? (totalGC / basesConnues * 100).toFixed(2) + " %"
            : "Non défini";

        const pourcentageQ20 =
            totalQ20 / totalBases * 100;

        const pourcentageQ30 =
            totalQ30 / totalBases * 100;

        const qualiteMoyenne =
            sommeQualites / totalBases;

        const longueurMin = longueurs.reduce(
            (a, b) => Math.min(a, b)
        );

        const longueurMax = longueurs.reduce(
            (a, b) => Math.max(a, b)
        );

        resultatsFastq.innerHTML = `

            <h3 style="color:#16835d">
                ✓ Structure FASTQ valide pour les contrôles effectués
            </h3>

            <div class="statistiques-adn">

                <div class="stat-adn">
                    <span>Nombre de reads</span>
                    <strong>${totalReads}</strong>
                </div>

                <div class="stat-adn">
                    <span>Total des bases</span>
                    <strong>${totalBases}</strong>
                </div>

                <div class="stat-adn">
                    <span>Longueur moyenne</span>
                    <strong>${longueurMoyenne.toFixed(2)}</strong>
                    <small>nt</small>
                </div>

                <div class="stat-adn">
                    <span>Bases Q30</span>
                    <strong>${pourcentageQ30.toFixed(2)} %</strong>
                </div>

            </div>

            <h3>Statistiques descriptives</h3>

            <div class="tableau-scroll">
                <table>
                    <tbody>
                        <tr>
                            <th>Longueur minimale</th>
                            <td>${longueurMin} nt</td>
                        </tr>
                        <tr>
                            <th>Longueur maximale</th>
                            <td>${longueurMax} nt</td>
                        </tr>
                        <tr>
                            <th>Contenu GC</th>
                            <td>${pourcentageGC}</td>
                        </tr>
                        <tr>
                            <th>Nombre de bases N</th>
                            <td>${totalN}</td>
                        </tr>
                        <tr>
                            <th>Pourcentage de N</th>
                            <td>${pourcentageN.toFixed(2)} %</td>
                        </tr>
                        <tr>
                            <th>Qualité Phred moyenne</th>
                            <td>${qualiteMoyenne.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Bases Q20 ou plus</th>
                            <td>${pourcentageQ20.toFixed(2)} %</td>
                        </tr>
                        <tr>
                            <th>Bases Q30 ou plus</th>
                            <td>${pourcentageQ30.toFixed(2)} %</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h3>Analyse individuelle des reads</h3>

            <p>
                <span style="color:#16835d">● Q ≥ 30</span>
                &nbsp;
                <span style="color:#d97706">● 20 ≤ Q &lt; 30</span>
                &nbsp;
                <span style="color:#dc2626">● Q &lt; 20</span>
            </p>

            <div class="tableau-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Read</th>
                            <th>Longueur</th>
                            <th>Bases N</th>
                            <th>Phred moyen</th>
                            <th>Q30</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableau}
                    </tbody>
                </table>
            </div>

            <p class="note-scientifique">
                Les scores de qualité sont calculés
                avec l'encodage Phred+33.
                Le contenu GC est calculé uniquement
                sur les bases A, T, G et C.
                Les seuils de couleur sont pédagogiques.
            </p>
        `;
    }

    boutonFastq.addEventListener("click", analyserFastq);

    boutonInvalide.addEventListener("click", function () {

        champFastq.value = `@read_invalide
ATGCGTACGTAA
+
IIIIII`;

        analyserFastq();
    });

    boutonResetFastq.addEventListener("click", function () {

        champFastq.value = fastqInitial;

        analyserFastq();
    });

    analyserFastq();
}
// ==========================================
// QUIZ - CHAPITRE 3
// ==========================================

const quiz3 = document.getElementById("quiz-chapitre3");
const resultatQuiz3 = document.getElementById("resultat-quiz3");

if (quiz3 && resultatQuiz3) {

    quiz3.addEventListener("submit", function (event) {

        event.preventDefault();

        const bonnesReponses = {
            q1: "b",
            q2: "c",
            q3: "a",
            q4: "b",
            q5: "b",
            q6: "b"
        };

        const explications = {

            q1: "Une entrée FASTA commence par le caractère >.",

            q2: "Chaque nucléotide possède un caractère de qualité correspondant. Un read de 150 nucléotides possède donc 150 caractères de qualité.",

            q3: "Le code IUPAC R représente les purines : A ou G.",

            q4: "400 000 / 4 = 100 000 reads.",

            q5: "La conversion FASTQ vers FASTA entraîne une perte des informations de qualité.",

            q6: "La commande gzip -t vérifie uniquement l'intégrité de la compression."
        };

        const donnees = new FormData(quiz3);

        let score = 0;
        let correction = "";

        for (const question in bonnesReponses) {

            const correcte =
                donnees.get(question) === bonnesReponses[question];

            if (correcte) {
                score++;
            }

            correction += `

                <div class="correction-question
                    ${correcte ? "correct" : "incorrect"}">

                    <strong>
                        Question ${question.substring(1)} :
                        ${correcte
                            ? "✓ Bonne réponse"
                            : "✗ Réponse incorrecte"}
                    </strong>

                    <p>${explications[question]}</p>

                </div>
            `;
        }

        let appreciation;

        if (score === 6) {
            appreciation = "Excellent ! Vous maîtrisez les notions essentielles.";
        } else if (score >= 4) {
            appreciation = "Très bien ! Continuez à consolider vos connaissances.";
        } else {
            appreciation = "Relisez les explications et réessayez.";
        }

        resultatQuiz3.innerHTML = `

            <div class="score-quiz">

                <h3>Votre résultat</h3>

                <strong>${score} / 6</strong>

                <p>${(score / 6 * 100).toFixed(2)} %
                    de bonnes réponses</p>

                <p>${appreciation}</p>

            </div>

            ${correction}
        `;
    });

    quiz3.addEventListener("reset", function () {

        resultatQuiz3.innerHTML = "";
    });
}

