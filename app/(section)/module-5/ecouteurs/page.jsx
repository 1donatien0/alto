import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les écouteurs d'événements",
    description: "Capter les clics courts et longs avec setOnClickListener et setOnLongClickListener, consommation des événements et refactorisation.",
    keywords: ["listener", "écouteur", "setOnClickListener", "setOnLongClickListener", "événements"],
    group: "notes"
}

const court =
`class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val bouton: Button = findViewById(R.id.pressezMoiButton)
        bouton.setOnClickListener {
            val messageTV: TextView = findViewById(R.id.messageTextView)
            messageTV.text = "Bouton pressé"
        }
    }
}`;

const long =
`bouton.setOnLongClickListener {
    val messageTV: TextView = findViewById(R.id.messageTextView)
    messageTV.text = "Bouton pressé longuement"
    true   // l'événement est consommé
}`;

const refacto =
`class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val bouton: Button = findViewById(R.id.pressezMoiButton)
        bouton.setOnClickListener {
            afficherMessage("Bouton pressé")
        }
        bouton.setOnLongClickListener {
            afficherMessage("Bouton pressé longuement")
            true
        }

        val layout: ConstraintLayout = findViewById(R.id.main)
        layout.setOnClickListener {
            afficherMessage("Fond d'écran pressé")
        }
    }

    private fun afficherMessage(message: String) {
        val messageTV: TextView = findViewById(R.id.messageTextView)
        messageTV.text = message
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>Le principe</h2>
            <p>
                La façon recommandée de réagir aux actions de l'utilisateur est d'installer un <strong>écouteur</strong>
                (<em>listener</em>) sur un widget. Cela se fait en deux étapes: on installe l'écouteur pour l'événement qui nous
                intéresse, et on lui donne le code à exécuter lorsque l'événement se produit, sous forme de lambda.
            </p>
            <p>
                Avant de continuer, retirez l'attribut <IC>onClick</IC> du bouton ainsi que la fonction <IC>toucherBouton()</IC>.
            </p>
            <OverflowContainer>
                <table>
                    <thead><tr><th>Écouteur</th><th>Événement</th></tr></thead>
                    <tbody>
                        <tr><td><IC>setOnClickListener</IC></td><td>Toucher bref: le doigt touche l'écran puis se retire rapidement.</td></tr>
                        <tr><td><IC>setOnLongClickListener</IC></td><td>Toucher prolongé.</td></tr>
                        <tr><td><IC>setOnTouchListener</IC></td><td>Tout contact avec l'écran, y compris les gestes de glissement (<em>swipe</em>) et de pincement (<em>pinch</em>).</td></tr>
                        <tr><td><IC>setOnFocusChangeListener</IC></td><td>Le widget gagne ou perd le focus.</td></tr>
                        <tr><td><IC>setOnKeyListener</IC></td><td>Touche d'un clavier physique (pas toujours fiable avec le clavier virtuel).</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
        </section>

        <section>
            <h2>Le clic court</h2>
            <CodeBlock language="kotlin">{court}</CodeBlock>
            <p>
                Remarquez la syntaxe: comme la lambda est le dernier (et le seul) paramètre de <IC>setOnClickListener</IC>, Kotlin
                permet de l'écrire directement entre accolades, sans parenthèses.
            </p>
        </section>

        <section>
            <h2>Le clic long et la consommation des événements</h2>
            <p>Ajoutez un deuxième écouteur, pour le toucher prolongé:</p>
            <CodeBlock language="kotlin">{long}</CodeBlock>
            <p>
                Contrairement au clic court, l'écouteur du clic long doit retourner un booléen, qui indique si l'événement a été
                <strong> consommé</strong>. S'il retourne <IC>true</IC>, l'événement s'arrête là. S'il retourne <IC>false</IC>,
                l'événement est transmis aux autres écouteurs. Essayez de retourner <IC>false</IC>: un toucher prolongé
                déclenchera alors aussi le clic court.
            </p>
        </section>

        <section>
            <h2>Refactoriser</h2>
            <p>
                Les deux écouteurs font presque la même chose. Regroupons le code commun dans une fonction. Profitons-en pour
                montrer qu'on peut installer un écouteur sur n'importe quelle vue, même sur un layout: celui de l'activité porte
                l'identifiant <IC>main</IC> dans les projets récents.
            </p>
            <CodeBlock language="kotlin">{refacto}</CodeBlock>
            <ColoredBox title="À retenir">
                Toutes les vues peuvent recevoir des écouteurs, pas seulement les boutons. N'oubliez pas les <IC>import</IC>:
                Android Studio les propose avec <em>Alt + Entrée</em>.
            </ColoredBox>
        </section>
    </>
}
