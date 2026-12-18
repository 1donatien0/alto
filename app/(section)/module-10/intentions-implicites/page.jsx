import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les intentions implicites",
    description: "Ce qu'est une intention, la différence entre intention explicite et implicite, et l'ouverture d'une page web dans le navigateur.",
    keywords: ["intent", "intention", "implicite", "ACTION_VIEW", "navigateur"],
    group: "notes"
}

const implicite =
`binding.listView.setOnItemClickListener { _, _, position, _ ->
    val pokemon = listeDePokemons[position]
    val intention = Intent(Intent.ACTION_VIEW, Uri.parse(pokemon.wikiUrl))
    startActivity(intention)
}`;

const verif =
`binding.listView.setOnItemClickListener { _, _, position, _ ->
    val pokemon = listeDePokemons[position]
    val intention = Intent(Intent.ACTION_VIEW, Uri.parse(pokemon.wikiUrl))
    if (fournisseurDisponible(intention))
        startActivity(intention)
    else
        Toast.makeText(this, "Aucune application ne peut ouvrir ce lien", Toast.LENGTH_SHORT).show()
}

private fun fournisseurDisponible(intention: Intent): Boolean {
    val activités = packageManager.queryIntentActivities(intention, PackageManager.MATCH_DEFAULT_ONLY)
    for (info in activités)
        Log.i("Intentions", info.toString())
    return activités.isNotEmpty()
}`;

const queries =
`<manifest xmlns:android="http://schemas.android.com/apk/res/android" ...>

    <queries>
        <intent>
            <action android:name="android.intent.action.VIEW" />
            <data android:scheme="https" />
        </intent>
    </queries>

    <application ...>
        ...
    </application>
</manifest>`;

export default function Page() {
    return <>
        <section>
            <h2>Qu'est-ce qu'une intention?</h2>
            <p>
                Une <strong>intention</strong> (<IC>Intent</IC>) est un message par lequel on demande à Android de démarrer une
                activité: une autre activité de notre application, ou une activité d'une autre application. Il en existe deux
                sortes:
            </p>
            <ul>
                <li>
                    <strong>Explicite</strong>: on nomme la classe exacte de l'activité à ouvrir. On l'utilise surtout à
                    l'intérieur de notre propre application.
                </li>
                <li>
                    <strong>Implicite</strong>: on décrit seulement l'action voulue (« afficher cette page web », « composer ce
                    numéro »), et Android trouve une application capable de la réaliser. Si plusieurs le peuvent, l'utilisateur
                    choisit.
                </li>
            </ul>
            <p>
                Une intention peut transporter des données vers l'activité ouverte, et celle-ci peut en retourner. Une activité
                annonce dans le manifeste les intentions implicites auxquelles elle sait répondre.
            </p>
        </section>

        <section>
            <h2>Ouvrir le wiki d'un pokémon</h2>
            <p>
                Partez du projet du module 9, ou du projet de départ de l'évaluation formative 10. La classe <IC>Pokemon</IC> fournit l'adresse de
                la page wiki de chaque pokémon (<IC>wikiUrl</IC>). Quand l'utilisateur touche un pokémon, nous allons ouvrir
                cette page dans le navigateur de l'appareil avec une intention implicite:
            </p>
            <CodeBlock language="kotlin">{implicite}</CodeBlock>
            <p>
                L'action <IC>ACTION_VIEW</IC> combinée à une adresse <IC>https</IC> indique à Android qu'il faut afficher une page
                web: c'est le navigateur qui répond. Exécutez l'application: le navigateur s'ouvre et l'utilisateur quitte
                temporairement notre application. C'est souvent ce qu'on cherche à éviter, puisqu'on perd le contrôle de ce
                qu'il fait. La page suivante montre une solution.
            </p>
        </section>

        <section>
            <h2>Vérifier qu'une application peut répondre</h2>
            <p>
                Si aucune application ne peut répondre à une intention implicite, <IC>startActivity()</IC> fait planter
                l'application. On peut d'abord demander à Android la liste des activités capables d'y répondre:
            </p>
            <CodeBlock language="kotlin">{verif}</CodeBlock>
            <p>
                Depuis Android 11, une application ne voit pas les autres applications installées, sauf si elle déclare dans son
                manifeste ce qu'elle cherche. Sans la section <IC>queries</IC> ci-dessous, <IC>queryIntentActivities()</IC>
                retourne une liste vide sur les appareils récents:
            </p>
            <CodeBlock language="xml">{queries}</CodeBlock>
            <ColoredBox title="Pour aller plus loin">
                Une autre approche courante consiste à appeler <IC>startActivity()</IC> dans un bloc <IC>try</IC> et à attraper
                l'exception <IC>ActivityNotFoundException</IC>.
            </ColoredBox>
        </section>
    </>
}
