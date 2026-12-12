import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgExemple from "@/public/img/module-1/ef01-exemple.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 01",
    description: "Créer un premier projet Android Studio qui affiche votre nom au centre de l'écran sur fond vert.",
    keywords: ["évaluation formative", "android studio", "premier projet"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec l'environnement de développement Android Studio.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Créez un projet Android Studio basé sur le gabarit <strong>Empty Views Activity</strong>,
                nommé <IC>Evaluation_Formative_01_#######</IC>, où <IC>#######</IC> est remplacé par votre matricule étudiant.
            </p>
            <p>L'application doit afficher votre nom complet au centre de l'écran, sur un fond vert.</p>
            <p>
                Voici un exemple de l'application en exécution, réalisée par un étudiant nommé Gustave Labrie dont le matricule
                est 9876543:
            </p>
            <Image src={imgExemple} alt="Android Studio exécutant l'application qui affiche Gustave Labrie sur fond vert" />
            <ColoredBox title="Bonne pratique">
                Votre nom ne doit pas être écrit directement dans le layout: placez-le dans une ressource
                de <IC>strings.xml</IC>, comme vu dans les notes de cours.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>
                Lorsque l'application fonctionne, prenez une capture d'écran d'Android Studio pendant son exécution (comme
                l'image ci-dessus) et déposez-la dans la boîte de dépôt prévue à cet effet sur eCité.
            </p>
        </section>
    </>
}
