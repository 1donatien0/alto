import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgExemple from "@/public/img/module-2/ef02-exemple.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 02",
    description: "Créer un écran de connexion qui conserve le nom d'utilisateur, mais pas le mot de passe, lors d'une rotation.",
    keywords: ["évaluation formative", "widgets", "état", "rotation"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec Android Studio et ses widgets.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Créez un projet Android Studio basé sur le gabarit <strong>Empty Views Activity</strong>,
                nommé <IC>Evaluation_Formative_02_#######</IC>, où <IC>#######</IC> est remplacé par votre matricule étudiant.
                L'application demande à l'utilisateur d'entrer un nom d'utilisateur et un mot de passe.
            </p>
            <Image src={imgExemple} alt="Émulateur affichant un champ de nom d'utilisateur rempli et un champ de mot de passe vide" />
            <p>Voici les spécifications de l'application:</p>
            <ol>
                <li>Les deux champs affichent un texte d'aide (<IC>hint</IC>) indiquant ce que l'utilisateur doit y entrer.</li>
                <li>Le nom d'utilisateur s'affiche normalement, mais le mot de passe est masqué, comme dans tout champ de mot de passe.</li>
                <li>
                    Lors d'un changement de configuration de l'appareil (une rotation, par exemple), le nom d'utilisateur est
                    conservé, mais le mot de passe ne l'est pas.
                </li>
                <li>
                    En exécutant l'application, vous constaterez probablement que le champ du mot de passe se retrouve en haut
                    de l'écran. Demandez à l'enseignant comment le fixer sous le champ du nom d'utilisateur. Cette matière
                    (le <IC>ConstraintLayout</IC>) sera étudiée au module 4.
                </li>
            </ol>
            <ColoredBox title="Indices">
                Toute la matière nécessaire n'a pas été présentée en classe: le type de widget qui masque un mot de passe, par
                exemple. Explorez la <em>Palette</em> du <em>Designer</em> pour le trouver. Aucune programmation Kotlin n'est
                nécessaire pour réaliser cet exercice. Les chapitres 19 à 22 du livre de référence peuvent vous aider.
            </ColoredBox>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <p>Aucun.</p>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>
                Compressez votre projet Android Studio en format ZIP et déposez le fichier <IC>.zip</IC> dans la boîte de dépôt
                prévue à cet effet sur eCité.
            </p>
        </section>
    </>
}
