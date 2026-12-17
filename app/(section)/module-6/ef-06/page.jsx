import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

import imgAvant from "@/public/img/module-6/ef07-avant.png";
import imgApres from "@/public/img/module-6/ef07-apres.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 06",
    description: "Remplacer les trois boutons d'une application existante par un menu d'options équivalent.",
    keywords: ["évaluation formative", "menu", "options"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec les menus d'options.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Vous devez modifier une application existante qui permet de déposer des carrés de couleur à l'écran, de les
                déplacer et de les supprimer. Ces trois modes de fonctionnement sont choisis avec des boutons en haut de l'écran:
            </p>
            <ul>
                <li><strong>DROP</strong> active le mode qui dépose un nouveau carré à l'endroit touché;</li>
                <li><strong>DRAG</strong> permet de sélectionner un carré existant et de le déplacer du doigt;</li>
                <li><strong>DEL</strong> permet de supprimer un carré existant en le touchant.</li>
            </ul>
            <Image src={imgAvant} alt="Application avec les boutons DRAG, DROP et DEL en haut et deux carrés rouge et bleu" />
            <p>Remplacez les boutons par des items équivalents dans un menu d'options:</p>
            <ol>
                <li>Choisir un item du menu active le mode correspondant.</li>
                <li>Les boutons, devenus inutiles, sont supprimés de l'application.</li>
            </ol>
            <Image src={imgApres} alt="La même application avec un menu d'options ouvert contenant Drag, Drop et Del" />
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-6/activity_main.xml" />
                <DownloadFile path="/fichiers/module-6/MainActivity.kt" />
            </DownloadBlock>
            <ol>
                <li>
                    Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Evaluation_Formative_06_#######</IC>, où
                    <IC> #######</IC> est remplacé par votre matricule, et activez la liaison de vue.
                </li>
                <li>Remplacez le contenu de <IC>activity_main.xml</IC> de votre projet par celui du fichier fourni.</li>
                <li>
                    Faites de même pour <IC>MainActivity.kt</IC>, puis corrigez les deux lignes du début qui contiennent
                    <IC> *** Votre paquetage ici ***</IC> avec le nom de paquet de votre projet.
                </li>
            </ol>
            <ColoredBox title="Indice">
                Relisez la page sur le menu d'options: n'oubliez pas d'afficher la barre d'application en modifiant le thème.
                Le chapitre 52 du livre de référence couvre aussi cette matière.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>Compressez votre projet Android Studio en format ZIP et déposez-le dans la boîte de dépôt prévue sur eCité.</p>
        </section>

    </>
}
