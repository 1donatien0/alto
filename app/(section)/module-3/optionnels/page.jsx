import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les types optionnels",
    description: "Variables pouvant contenir null, opérateur d'appel sécurisé, assertion non nulle, fonction let et opérateur Elvis.",
    keywords: ["null", "nullable", "optionnel", "elvis", "let"],
    group: "notes"
}

const nonNull =
`fun main() {
    var nomUsager: String = null   // Erreur: Null can not be a value of a non-null type String
}`;

const nullable =
`fun main() {
    var nomUsager: String? = null
    println(nomUsager)   // null
}`;

const erreurAppel =
`fun main() {
    var nomUsager: String? = "Gustave"
    println(nomUsager.uppercase())   // Erreur: Only safe (?.) or non-null asserted (!!.) calls are allowed
}`;

const verif =
`fun main() {
    var nomUsager: String? = "Gustave"

    // 1. Vérification avec un if
    if (nomUsager != null) {
        println(nomUsager.uppercase())
    }

    // 2. Appel sécurisé: retourne null si nomUsager est null
    println(nomUsager?.uppercase())

    // 3. Assertion non nulle: plante si nomUsager est null!
    println(nomUsager!!.uppercase())
}`;

const crash =
`fun main() {
    var nomUsager: String? = null
    println(nomUsager!!.uppercase())
}
// Exception in thread "main" java.lang.NullPointerException`;

const letCode =
`fun main() {
    val premierNombre = 10
    val deuxièmeNombre: Int? = 20

    // premierNombre.times(deuxièmeNombre)  // Erreur: Int? au lieu de Int

    deuxièmeNombre?.let {
        // Ici, "it" est un Int non optionnel
        println(premierNombre.times(it))   // 200
    }
}`;

const elvis =
`fun main() {
    val premierNombre = 10
    val deuxièmeNombre: Int? = null

    val résultat = premierNombre.times(deuxièmeNombre ?: 1)
    println(résultat)   // 10
}`;

export default function Page() {
    return <>
        <section>
            <h2>Le problème du null</h2>
            <p>
                Dans plusieurs langages, n'importe quel objet peut valoir <IC>null</IC>. Si on appelle une fonction sur un objet
                 <IC>null</IC>, le programme plante. En Kotlin, par défaut, une variable <strong>ne peut pas</strong> contenir
                 <IC>null</IC>:
            </p>
            <CodeBlock language="kotlin">{nonNull}</CodeBlock>
            <p>
                Pour qu'une variable puisse valoir <IC>null</IC>, on ajoute un <IC>?</IC> après son type. On parle alors de
                variable <strong>optionnelle</strong> (<em>nullable</em> en anglais).
            </p>
            <CodeBlock language="kotlin">{nullable}</CodeBlock>
        </section>

        <section>
            <h2>Utiliser une variable optionnelle</h2>
            <p>
                Le compilateur refuse qu'on appelle directement une fonction sur une variable optionnelle, puisqu'elle pourrait
                valoir <IC>null</IC>:
            </p>
            <CodeBlock language="kotlin">{erreurAppel}</CodeBlock>
            <p>Il y a trois façons de régler ce problème:</p>
            <CodeBlock language="kotlin">{verif}</CodeBlock>
            <ul>
                <li>Le <IC>if</IC> vérifie explicitement que la variable n'est pas nulle.</li>
                <li>
                    L'<strong>opérateur d'appel sécurisé</strong> <IC>?.</IC> appelle la fonction seulement si la variable
                    n'est pas nulle; sinon, l'expression vaut <IC>null</IC>.
                </li>
                <li>
                    L'<strong>opérateur d'assertion non nulle</strong> <IC>!!</IC> force l'appel. On l'utilise seulement quand on
                    est certain que la variable n'est pas nulle, car sinon l'application plante:
                </li>
            </ul>
            <CodeBlock language="kotlin">{crash}</CodeBlock>
        </section>

        <section>
            <h2>La fonction let</h2>
            <p>
                La fonction <IC>let</IC>, combinée à <IC>?.</IC>, exécute un bloc de code seulement si la variable n'est pas
                nulle. À l'intérieur du bloc, la valeur est accessible sous le nom <IC>it</IC>, avec un type non optionnel.
            </p>
            <CodeBlock language="kotlin">{letCode}</CodeBlock>
        </section>

        <section>
            <h2>L'opérateur Elvis</h2>
            <p>
                L'opérateur Elvis <IC>?:</IC> fournit une valeur par défaut lorsqu'une expression vaut <IC>null</IC>. Ici, si
                 <IC>deuxièmeNombre</IC> est nul, on utilise <IC>1</IC>:
            </p>
            <CodeBlock language="kotlin">{elvis}</CodeBlock>
            <ColoredBox title="À retenir">
                Les variables optionnelles sont partout dans Android: par exemple, le paramètre <IC>savedInstanceState</IC>
                de <IC>onCreate()</IC> est de type <IC>Bundle?</IC>. Évitez <IC>!!</IC> autant que possible et privilégiez
                 <IC>?.</IC>, <IC>let</IC> et <IC>?:</IC>.
            </ColoredBox>
        </section>
    </>
}
