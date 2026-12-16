import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgDepart from "@/public/img/module-5/ecran-depart.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Premier clic: l'attribut onClick",
    description: "Préparation du projet du module, attributs tools du layout et réaction au clic d'un bouton avec l'attribut onClick.",
    keywords: ["onclick", "button", "tools:text", "événements"],
    group: "notes"
}

const effacer =
`override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)

    val messageTV: TextView = findViewById(R.id.messageTextView)
    messageTV.text = null
}`;

const tools =
`<TextView
    android:id="@+id/messageTextView"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    tools:text="Détection de pression du bouton"
    ... />`;

const fonction =
`fun toucherBouton(view: View) {
    val messageTV: TextView = findViewById(R.id.messageTextView)
    messageTV.text = "Bouton pressé"
}`;

const xml =
`<Button
    android:id="@+id/pressezMoiButton"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Pressez-moi"
    android:onClick="toucherBouton"
    app:layout_constraintBottom_toBottomOf="parent"
    app:layout_constraintEnd_toEndOf="parent"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintTop_toTopOf="parent" />`;

export default function Page() {
    return <>
        <section>
            <h2>Le projet du module</h2>
            <p>Créez un projet <strong>Empty Views Activity</strong> (Kotlin, API 26) et construisez l'écran suivant:</p>
            <ul>
                <li>Un <IC>Button</IC> centré, avec le texte « Pressez-moi » et l'identifiant <IC>pressezMoiButton</IC>.</li>
                <li>
                    Un <IC>TextView</IC> au-dessus du bouton, avec le texte « Détection de pression du bouton » et l'identifiant
                    <IC> messageTextView</IC>.
                </li>
            </ul>
            <Image src={imgDepart} alt="Écran avec le texte Détection de pression du bouton au-dessus d'un bouton Pressez-moi" />
        </section>

        <section>
            <h2>Les attributs tools</h2>
            <p>
                On veut que le <IC>TextView</IC> soit vide au démarrage, mais garder un texte visible dans le <em>Designer</em>
                pour faciliter la conception. Une première solution est de vider le texte au démarrage, dans <IC>onCreate()</IC>:
            </p>
            <CodeBlock language="kotlin">{effacer}</CodeBlock>
            <p>
                Il existe une meilleure solution. Les attributs de l'espace de noms <IC>tools</IC> (marqués d'une icône de clé
                dans le panneau <em>Attributes</em>) ne servent qu'au <em>Designer</em>: ils sont ignorés lors de l'exécution.
                Déplacez le texte de l'attribut <IC>android:text</IC> vers <IC>tools:text</IC> et retirez le code ajouté dans
                <IC> onCreate()</IC>:
            </p>
            <CodeBlock language="xml">{tools}</CodeBlock>
        </section>

        <section>
            <h2>L'attribut onClick</h2>
            <p>
                Le moyen le plus rapide de réagir au clic d'un bouton est son attribut <IC>onClick</IC>. Ajoutez d'abord à la
                classe <IC>MainActivity</IC> une fonction qui reçoit un paramètre de type <IC>View</IC>, c'est-à-dire le widget
                touché:
            </p>
            <CodeBlock language="kotlin">{fonction}</CodeBlock>
            <p>Indiquez ensuite le nom de cette fonction dans l'attribut <IC>onClick</IC> du bouton:</p>
            <CodeBlock language="xml">{xml}</CodeBlock>
            <p>Exécutez l'application et touchez le bouton.</p>
            <ColoredBox title="Limites de cette approche">
                L'attribut <IC>onClick</IC> ne permet de détecter qu'un seul type d'événement, le clic court, et la fonction est
                reliée au bouton par son nom écrit dans le XML: une faute de frappe ne sera détectée qu'à l'exécution. Il est
                aujourd'hui déconseillé par Google. La page suivante présente la méthode recommandée, les écouteurs.
            </ColoredBox>
        </section>
    </>
}
