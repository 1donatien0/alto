import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgArguments from "@/public/img/module-3/playground-arguments.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Fonctions et lambdas",
    description: "Déclaration de fonctions, paramètres, valeurs de retour, surcharge et expressions lambda en Kotlin.",
    keywords: ["fonctions", "fun", "lambda", "paramètres", "arguments"],
    group: "notes"
}

const fn1 =
`fun main() {
    bonjour()
}

fun bonjour() {
    println("Bonjour!")
}`;

const fn2 =
`fun main() {
    bonjour()
    bonjour("Gustave")
}

fun bonjour() {
    bonjour(null)
}

fun bonjour(nom: String?) {
    println(messageBonjour(nom))
}

fun messageBonjour(nom: String?): String {
    var msg = "Bonjour"
    if (nom != null) {
        msg += " $nom"
    }
    return "$msg!"
}
// Bonjour!
// Bonjour Gustave!`;

const fnDefaut =
`fun bonjour(nom: String? = null) {
    println(if (nom != null) "Bonjour $nom!" else "Bonjour!")
}

fun main() {
    bonjour()            // Bonjour!
    bonjour("Gustave")   // Bonjour Gustave!
}`;

const fnArgs =
`fun main(args: Array<String>) {
    val (a0, a1) = args[0].split(',')
    val e0 = a0.toInt()
    val e1 = a1.toInt()
    println("La plus grande valeur est \${max(e0, e1)}")
}

fun max(v1: Int, v2: Int): Int {
    return if (v1 > v2) v1 else v2
}`;

const lambda =
`fun main(args: Array<String>) {
    val (a0, a1) = args[0].split(',')
    val e0 = a0.toInt()
    val e1 = a1.toInt()

    val max = { v1: Int, v2: Int -> if (v1 > v2) v1 else v2 }

    println("La plus grande valeur est \${max(e0, e1)}")
}
// Avec l'argument 25,42:
// La plus grande valeur est 42`;

export default function Page() {
    return <>
        <section>
            <h2>Déclarer une fonction</h2>
            <p>Une fonction se déclare avec le mot-clé <IC>fun</IC>:</p>
            <CodeBlock language="kotlin">{fn1}</CodeBlock>
            <p>
                Les paramètres s'écrivent sous la forme <IC>nom: Type</IC>, et le type de retour s'indique après les parenthèses.
                Comme en Java ou en C#, on peut <strong>surcharger</strong> une fonction, c'est-à-dire déclarer plusieurs
                fonctions du même nom avec des paramètres différents:
            </p>
            <CodeBlock language="kotlin">{fn2}</CodeBlock>
        </section>

        <section>
            <h2>Les valeurs par défaut</h2>
            <p>
                Kotlin permet aussi de donner une valeur par défaut à un paramètre. C'est souvent plus simple que la surcharge:
                l'exemple précédent peut s'écrire avec une seule fonction.
            </p>
            <CodeBlock language="kotlin">{fnDefaut}</CodeBlock>
        </section>

        <section>
            <h2>Lire des données dans Kotlin Playground</h2>
            <p>
                Kotlin Playground ne permet pas de lire ce que l'utilisateur tape dans la console. Pour fournir des données à un
                programme, on utilise plutôt le champ <em>Program arguments</em>, en haut de la page. Ces arguments sont reçus
                dans le paramètre <IC>args</IC> de la fonction <IC>main()</IC>.
            </p>
            <Image src={imgArguments} alt="Kotlin Playground avec la valeur 25,42 dans le champ Program arguments" />
            <CodeBlock language="kotlin">{fnArgs}</CodeBlock>
            <p>
                La ligne <IC>val (a0, a1) = args[0].split(',')</IC> sépare le premier argument à chaque virgule et place les
                deux morceaux dans deux constantes à la fois. On appelle cela une <em>déstructuration</em>.
            </p>
        </section>

        <section>
            <h2>Les expressions lambda</h2>
            <p>
                Une lambda est une fonction sans nom, écrite directement là où on en a besoin. On s'en sert surtout pour de
                petits bouts de code utilisés à un seul endroit. Elle s'écrit entre accolades: les paramètres, une flèche
                 <IC>-&gt;</IC>, puis le corps. La dernière expression du corps est la valeur retournée.
            </p>
            <CodeBlock language="kotlin">{lambda}</CodeBlock>
            <ColoredBox title="À retenir">
                Les lambdas sont omniprésentes en Android, en particulier pour réagir aux actions de l'utilisateur. Vous les
                reverrez au module 5, lorsqu'on programmera le clic d'un bouton.
            </ColoredBox>
        </section>
    </>
}
