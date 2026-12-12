import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Variables, types et constantes",
    description: "Déclaration de variables avec var et de constantes avec val, inférence de type, types de base et gabarits de chaînes.",
    keywords: ["var", "val", "types", "inférence", "chaînes"],
    group: "notes"
}

const varCode =
`fun main() {
    var note = 75
    var message = "Note de Gustave: "
    println(message + note)
}`;

const erreurType =
`fun main() {
    var note = 75
    note = "B-"   // Erreur: Type mismatch
}`;

const typesCode =
`fun main() {
    var entier: Int = 20
    var flottant: Double = 3.14
    var booléen: Boolean = true
    var chaine: String = "Bonjour"

    println(Int.MAX_VALUE)   // 2147483647
}`;

const gabaritCode =
`fun main() {
    val nom = "Gustave"
    val note = 75
    println("Bonjour $nom!")
    println("La somme de 2+3 est \${2 + 3}.")
    println("$nom a obtenu \${note + 5} après le bonus.")
}`;

const valCode =
`fun main() {
    val i = 21
    val j: Int = 12
    val k: Int      // déclarée sans valeur...
    k = i + j       // ...puis assignée une seule fois
    println(k)      // 33

    // k = 0        // Erreur: Val cannot be reassigned
}`;

export default function Page() {
    return <>
        <section>
            <h2>Déclarer une variable</h2>
            <p>On déclare une variable avec le mot-clé <IC>var</IC>:</p>
            <CodeBlock language="kotlin">{varCode}</CodeBlock>
            <p>
                Remarquez qu'on n'a pas eu à préciser le type des variables. Kotlin <strong>infère</strong> le type à partir de
                la valeur assignée: <IC>note</IC> est un <IC>Int</IC> et <IC>message</IC> est un <IC>String</IC>. Le type est
                ensuite fixé: on ne peut pas assigner une valeur d'un autre type à la variable.
            </p>
            <CodeBlock language="kotlin">{erreurType}</CodeBlock>
        </section>

        <section>
            <h2>Les types de base</h2>
            <p>
                On peut aussi indiquer explicitement le type d'une variable après son nom, avec un deux-points. Les types les
                plus courants sont <IC>Int</IC>, <IC>Long</IC>, <IC>Double</IC>, <IC>Float</IC>, <IC>Boolean</IC>,
                <IC>Char</IC> et <IC>String</IC>.
            </p>
            <CodeBlock language="kotlin">{typesCode}</CodeBlock>
            <p>
                En Kotlin, même les types de base sont des classes: ils ont des propriétés et des fonctions, comme
                <IC>Int.MAX_VALUE</IC> ou <IC>"bonjour".uppercase()</IC>. Kotlin accepte aussi les caractères accentués dans les
                noms de variables, comme <IC>booléen</IC>.
            </p>
        </section>

        <section>
            <h2>Les gabarits de chaînes</h2>
            <p>
                Plutôt que de concaténer des chaînes avec <IC>+</IC>, on peut insérer une variable directement dans une chaîne
                avec <IC>$</IC>, ou une expression complète avec <IC>{'${}'}</IC>:
            </p>
            <CodeBlock language="kotlin">{gabaritCode}</CodeBlock>
        </section>

        <section>
            <h2>Les constantes</h2>
            <p>
                Une valeur qui ne doit plus changer se déclare avec <IC>val</IC> plutôt que <IC>var</IC>. Elle peut être
                assignée plus tard que sa déclaration, mais une seule fois.
            </p>
            <CodeBlock language="kotlin">{valCode}</CodeBlock>
            <ColoredBox title="Bonne pratique">
                Utilisez <IC>val</IC> par défaut, et <IC>var</IC> seulement lorsque la valeur doit vraiment changer. Votre code
                sera plus facile à comprendre et contiendra moins d'erreurs.
            </ColoredBox>
        </section>
    </>
}
