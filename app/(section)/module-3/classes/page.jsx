import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les classes",
    description: "Définition de classes en Kotlin: propriétés, constructeurs primaire et secondaires, bloc init, visibilité, accesseurs et héritage.",
    keywords: ["classes", "constructeur", "init", "propriétés", "héritage"],
    group: "notes"
}

const c1 =
`fun main() {
    val compte = CompteBancaire()
    compte.afficherSolde()
}

class CompteBancaire {
    var numéro: Int = 0
    var solde: Double = 0.0

    fun afficherSolde() {
        val montant = String.format("%.2f $", solde)
        println("Solde du compte #$numéro: $montant")
    }
}
// Solde du compte #0: 0,00 $`;

const c2 =
`fun main() {
    val compte = CompteBancaire(123456, 2045.37)
    compte.afficherSolde()
}

class CompteBancaire(var numéro: Int, var solde: Double) {
    fun afficherSolde() {
        val montant = String.format("%.2f $", solde)
        println("Solde du compte #$numéro: $montant")
    }
}
// Solde du compte #123456: 2045,37 $`;

const c3 =
`fun main() {
    val compte = CompteBancaire(123456, 2045.37, "Tintin")
    compte.afficherSolde()
}

class CompteBancaire(var numéro: Int, var solde: Double) {
    var détenteur: String? = null

    constructor(numéro: Int, solde: Double, détenteur: String) : this(numéro, solde) {
        this.détenteur = détenteur
    }

    fun afficherSolde() {
        val montant = String.format("%.2f $", solde)
        val texteDétenteur = if (détenteur != null) " détenu par $détenteur" else ""
        println("Solde du compte #$numéro$texteDétenteur: $montant")
    }
}
// Solde du compte #123456 détenu par Tintin: 2045,37 $`;

const cInit =
`class CompteBancaire(var numéro: Int, var solde: Double) {
    init {
        require(solde >= 0) { "Le solde initial ne peut pas être négatif" }
        println("Compte #$numéro créé")
    }
}`;

const cAccess =
`class CompteBancaire(val numéro: Int) {
    var solde: Double = 0.0
        private set              // lecture publique, modification privée

    val estÀDécouvert: Boolean
        get() = solde < 0        // propriété calculée

    fun déposer(montant: Double) {
        if (montant > 0) {
            solde += montant
        }
    }
}`;

const cHerit =
`open class Compte(val numéro: Int) {
    open fun description(): String = "Compte #$numéro"
}

class CompteÉpargne(numéro: Int, val taux: Double) : Compte(numéro) {
    override fun description(): String {
        return super.description() + " (épargne, $taux %)"
    }
}

fun main() {
    val c = CompteÉpargne(42, 2.5)
    println(c.description())   // Compte #42 (épargne, 2.5 %)
}`;

export default function Page() {
    return <>
        <section>
            <h2>Une première classe</h2>
            <p>
                Définissons une classe simple qui représente un compte bancaire. Ses variables membres s'appellent des
                 <strong>propriétés</strong>. Remarquez qu'on crée un objet sans le mot-clé <IC>new</IC>, qui n'existe pas en Kotlin.
            </p>
            <CodeBlock language="kotlin">{c1}</CodeBlock>
        </section>

        <section>
            <h2>Le constructeur primaire</h2>
            <p>
                Pour fournir des valeurs lors de la création d'un objet, on déclare un constructeur. En Kotlin, la façon la plus
                courante est le <strong>constructeur primaire</strong>, écrit directement après le nom de la classe. En
                précédant ses paramètres de <IC>var</IC> ou <IC>val</IC>, on déclare et on initialise les propriétés en une
                seule ligne:
            </p>
            <CodeBlock language="kotlin">{c2}</CodeBlock>
        </section>

        <section>
            <h2>Les constructeurs secondaires</h2>
            <p>
                Une classe peut avoir d'autres constructeurs, déclarés avec le mot-clé <IC>constructor</IC>, à condition que
                leurs paramètres soient différents. Lorsqu'il y a un constructeur primaire, chaque constructeur secondaire
                doit l'appeler avec <IC>this(...)</IC>.
            </p>
            <CodeBlock language="kotlin">{c3}</CodeBlock>
        </section>

        <section>
            <h2>Le bloc init</h2>
            <p>
                Le constructeur primaire ne peut pas contenir de code. Pour exécuter des instructions à la création de l'objet,
                on utilise un bloc <IC>init</IC>. Il s'exécute avec le constructeur primaire, donc <strong>avant</strong> le
                corps d'un éventuel constructeur secondaire.
            </p>
            <CodeBlock language="kotlin">{cInit}</CodeBlock>
        </section>

        <section>
            <h2>Visibilité et accesseurs</h2>
            <p>
                Par défaut, tous les membres d'une classe sont <IC>public</IC>. Les autres niveaux de visibilité
                (<IC>private</IC>, <IC>protected</IC> et <IC>internal</IC>) doivent être indiqués pour chaque membre.
            </p>
            <p>
                Une propriété Kotlin possède automatiquement un accesseur (<IC>get</IC>) et, si elle est déclarée
                avec <IC>var</IC>, un mutateur (<IC>set</IC>). On peut les personnaliser ou en restreindre l'accès:
            </p>
            <CodeBlock language="kotlin">{cAccess}</CodeBlock>
        </section>

        <section>
            <h2>L'héritage</h2>
            <p>
                Kotlin supporte l'héritage simple, comme Java et C#. Par contre, les classes et leurs fonctions sont
                 <strong>fermées</strong> par défaut: il faut les marquer avec <IC>open</IC> pour pouvoir en hériter ou les
                redéfinir. La redéfinition se fait avec <IC>override</IC>, et <IC>super</IC> permet d'appeler la version de la
                classe parente.
            </p>
            <CodeBlock language="kotlin">{cHerit}</CodeBlock>
            <ColoredBox title="Lien avec Android">
                Vous avez déjà utilisé l'héritage: <IC>class MainActivity : AppCompatActivity()</IC> déclare une classe qui
                hérite d'<IC>AppCompatActivity</IC>, et <IC>override fun onCreate(...)</IC> redéfinit l'une de ses fonctions en
                appelant d'abord <IC>super.onCreate(...)</IC>.
            </ColoredBox>
        </section>
    </>
}
