import Link from "next/link";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 10",
    description: "Reproduire le projet des intentions: deuxième activité avec un WebView, intention explicite et bouton Retour.",
    keywords: ["évaluation formative", "intentions", "webview", "activité"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec les intentions pour naviguer entre les activités.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>Vous devez reproduire le projet présenté dans les notes de cours de ce module.</p>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <p>
                Le projet de départ est un projet Android Studio complet: il affiche les pokémons dans un <IC>ListView</IC>, et
                toucher un pokémon affiche son nom dans un Toast. C'est le résultat attendu de l'évaluation formative 09.
            </p>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-10/Projet_depart_EF10.zip" />
            </DownloadBlock>
            <ol>
                <li>Décompressez le fichier, puis ouvrez le dossier <IC>Projet_depart_EF10</IC> dans Android Studio (<em>File → Open</em>).</li>
                <li>Laissez Gradle se synchroniser, puis exécutez le projet pour vérifier qu'il fonctionne.</li>
            </ol>
            <p>
                Vous pouvez aussi partir de votre propre solution de l'évaluation formative 09, ou reconstruire le projet à partir
                des fichiers séparés suivants:
            </p>
            <ol>
                <li><IC>Pokemon.java</IC>: la classe qui représente un pokémon et lit les données.</li>
                <li><IC>pokemon.json</IC>: les données des 151 pokémons.</li>
                <li><IC>Pokemon_distribue.zip</IC>: les images des pokémons, dans son dossier <IC>pokemons</IC>, à décompresser.</li>
                <li><IC>AdaptateurDePokemon.kt</IC>: l'adaptateur personnalisé du module 9.</li>
                <li><IC>MainActivity.kt</IC>: l'activité qui affiche la liste et le nom du pokémon touché dans un Toast.</li>
            </ol>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-9/Pokemon.java" />
                <DownloadFile path="/fichiers/module-9/pokemon.json" />
                <DownloadFile path="/fichiers/module-9/Pokemon_distribue.zip" />
                <DownloadFile path="/fichiers/module-10/AdaptateurDePokemon.kt" />
                <DownloadFile path="/fichiers/module-10/MainActivity.kt" />
            </DownloadBlock>
            <p>
                Dans ce cas, créez un projet <strong>Empty Views Activity</strong> nommé <IC>Evaluation_Formative_10_#######</IC>
                avec la liaison de vue, placez les fichiers comme au module 9 (<Link href="/module-9/adaptateur-personnalise">Un
                ListView personnalisé: la liste de pokémons</Link>) et corrigez les lignes <IC>package</IC>.
            </p>
        </section>

        <section>
            <h2>Travail à faire</h2>
            <p>Complétez le projet comme dans les notes de cours:</p>
            <ol>
                <li>
                    Ajoutez une deuxième activité (<IC>WikiActivity.kt</IC> et <IC>activity_wiki.xml</IC>) qui affiche une page
                    web dans un <IC>WebView</IC>.
                </li>
                <li>Utilisez une intention explicite pour afficher le wiki du pokémon touché dans cette nouvelle activité.</li>
                <li>Reprogrammez le bouton Retour de la nouvelle activité pour permettre de naviguer en arrière dans le <IC>WebView</IC>.</li>
                <li>Affichez la barre d'application et faites-y apparaître votre matricule.</li>
            </ol>
            <ColoredBox title="Indice">
                N'oubliez pas la permission <IC>INTERNET</IC> dans le manifeste: c'est la cause la plus fréquente d'un
                <IC> WebView</IC> vide.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>Compressez votre projet Android Studio en format ZIP et déposez-le dans la boîte de dépôt prévue sur eCité.</p>
        </section>
    </>
}
