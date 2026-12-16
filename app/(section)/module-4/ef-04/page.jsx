import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

import imgExemple from "@/public/img/module-4/ef04-exemple.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 04",
    description: "Créer un formulaire de coordonnées positionné avec un ConstraintLayout, dont le bouton Effacer vide les champs.",
    keywords: ["évaluation formative", "constraintlayout", "edittext", "onclick"],
    group: "evaluations"
}

const fonction =
`fun effacerButtonOnClick(v: View) {
    // À compléter
}`;

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec Android Studio et les layouts.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Evaluation_Formative_04_#######</IC>, où
                <IC> #######</IC> est remplacé par votre matricule. L'application demande à l'utilisateur d'entrer ses coordonnées.
            </p>
            <Image src={imgExemple} alt="Formulaire avec les champs Nom, Adresse, Téléphone et Courriel, et les boutons Effacer, Accepter et Annuler, par-dessus le logo d'Android" />
            <p>Voici les spécifications:</p>
            <ol>
                <li>
                    Les quatre champs affichent un texte d'aide (<IC>hint</IC>) et imposent un format d'entrée approprié à ce qu'ils
                    doivent recevoir (<IC>inputType</IC>).
                </li>
                <li>Les quatre champs sont placés l'un sous l'autre, et les trois boutons sont alignés horizontalement sous les champs.</li>
                <li>Tous les widgets sont centrés dans l'écran, par-dessus le logo d'Android.</li>
                <li>Les widgets ont des identifiants significatifs (pas <IC>editText2</IC>, <IC>button2</IC>, etc.).</li>
                <li>Le bouton « Effacer » vide les quatre champs. Les deux autres boutons n'ont pas à être programmés.</li>
            </ol>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-4/android.png" />
            </DownloadBlock>
        </section>

        <section>
            <h2>Suggestions</h2>
            <ol>
                <li>Ajoutez <IC>android.png</IC> au dossier <IC>app → res → drawable</IC> par copier-coller.</li>
                <li>Désactivez <em>Autoconnect</em> avant de concevoir l'interface.</li>
                <li>
                    Déposez et configurez les widgets. S'il est difficile de sélectionner un widget dans le <em>Designer</em>,
                    utilisez le panneau <em>Component Tree</em>.
                </li>
                <li>
                    Donnez d'abord des contraintes à l'<IC>ImageView</IC> pour qu'il reste centré, puis sélectionnez les autres
                    widgets et utilisez <em>Infer Constraints</em>. Corrigez ensuite à la main les contraintes qui ne donnent
                    pas le résultat voulu.
                </li>
                <li>
                    Pour programmer le bouton « Effacer », ajoutez cette fonction à la classe <IC>MainActivity</IC>. Android
                    Studio proposera l'<IC>import</IC> nécessaire pour la classe <IC>View</IC>:
                    <CodeBlock language="kotlin">{fonction}</CodeBlock>
                    Choisissez ensuite cette fonction dans l'attribut <IC>onClick</IC> du bouton « Effacer ». Dans la fonction,
                    récupérez chaque champ avec <IC>findViewById()</IC> et videz-le avec <IC>setText("")</IC>.
                </li>
            </ol>
            <ColoredBox title="Indice">
                Les chapitres 23 à 28 du livre de référence couvrent cette matière. Nous verrons une façon plus moderne de
                réagir aux clics au module 5.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>Compressez le dossier de votre projet en format ZIP et déposez-le dans la boîte de dépôt prévue sur eCité.</p>
        </section>
    </>
}
