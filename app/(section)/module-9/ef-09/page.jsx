import Link from "next/link";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 09",
    description: "Afficher la liste des pokémons avec un layout d'item et un adaptateur personnalisé, à partir du dossier distribué.",
    keywords: ["évaluation formative", "listview", "adaptateur personnalisé", "pokémon"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Exploiter un <IC>ListView</IC> avec un layout d'item et un adaptateur personnalisés.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Evaluation_Formative_09_#######</IC>, où
                <IC> #######</IC> est remplacé par votre matricule, et activez la liaison de vue. L'application affiche la liste des
                151 pokémons du dossier distribué. Voici les spécifications:
            </p>
            <ol>
                <li>Le <IC>ListView</IC> occupe tout l'écran.</li>
                <li>Chaque item affiche l'image du pokémon, son nom, son type et sa description.</li>
                <li>
                    Les items sont fournis par une classe <IC>AdaptateurDePokemon</IC> qui hérite d'<IC>ArrayAdapter&lt;Pokemon&gt;</IC>
                    et réutilise les vues d'items (<IC>convertView</IC>).
                </li>
                <li>Toucher un pokémon affiche son nom dans un Toast.</li>
            </ol>
            <ColoredBox title="Un exercice qui se poursuit">
                Votre solution sert de point de départ à l'évaluation formative 10, au module suivant: vous y ajouterez une
                deuxième activité qui affiche le wiki du pokémon touché.
            </ColoredBox>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <p>
                Le dossier distribué contient la classe <IC>Pokemon.java</IC>, le fichier de données <IC>pokemon.json</IC> et le
                dossier <IC>pokemons</IC> avec les 151 images:
            </p>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-9/Pokemon_distribue.zip" />
            </DownloadBlock>
            <ol>
                <li>Décompressez le dossier.</li>
                <li>Collez <IC>Pokemon.java</IC> dans le dossier de votre activité et corrigez sa ligne <IC>package</IC>.</li>
                <li>Collez les images du dossier <IC>pokemons</IC> dans <IC>res → drawable</IC>.</li>
                <li>Créez le dossier <IC>assets</IC> (<em>New → Folder → Assets Folder</em>) et collez-y <IC>pokemon.json</IC>.</li>
            </ol>
            <ColoredBox title="Indice">
                Relisez la page <Link href="/module-9/adaptateur-personnalise">Un ListView personnalisé: la liste de pokémons</Link>.
                <IC> Pokemon.lireDonnées(this)</IC> retourne la liste des pokémons, et <IC>intoImageView()</IC> place l'image d'un
                pokémon dans un <IC>ImageView</IC>.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>Compressez votre projet Android Studio en format ZIP et déposez-le dans la boîte de dépôt prévue sur eCité.</p>
        </section>
    </>
}
