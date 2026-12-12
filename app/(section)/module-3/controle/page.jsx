import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Opérateurs et structures de contrôle",
    description: "Opérateurs, conditions avec if et when, boucles for, while et do-while en Kotlin.",
    keywords: ["opérateurs", "if", "when", "for", "while", "boucles"],
    group: "notes"
}

const ifCode =
`fun main() {
    val x = 10
    val y = 20

    if (x > 0 && y > 0) {
        println("Ok")
    }
    else {
        println("Bad")
    }

    // Le if peut aussi retourner une valeur
    val max = if (x > y) x else y
    println(max)   // 20
}`;

const whenCode =
`fun main() {
    val x = 10

    when (x) {
        10 -> println("x = 10")
        8 -> println("x = 8")
        2, 4, 6 -> println("x = 2, 4 ou 6")
        in 11..20 -> println("x est entre 11 et 20")
        else -> println("x n'est pas pair entre 2 et 10")
    }
}`;

const forCode =
`fun main() {
    print("j =")
    for (j in 0..9) {
        print(" $j")
    }

    val s = "bonjour"
    print("\\nCaractères dans $s:")
    for (c in s) {
        print(" $c")
    }

    print("\\nk =")
    for (k in 20 downTo 10 step 2) {
        print(" $k")
    }
}
// j = 0 1 2 3 4 5 6 7 8 9
// Caractères dans bonjour: b o n j o u r
// k = 20 18 16 14 12 10`;

const whileCode =
`fun main() {
    var i = 0
    while (i < 10) {
        print("$i ")
        i += 1
    }

    do {
        print("$i ")
        i -= 2
    } while (i > 0)
}
// 0 1 2 3 4 5 6 7 8 9 10 8 6 4 2`;

export default function Page() {
    return <>
        <section>
            <h2>Les opérateurs</h2>
            <p>La plupart des opérateurs de Java et de C# existent aussi en Kotlin:</p>
            <ul>
                <li>Arithmétiques: <IC>+</IC>, <IC>-</IC>, <IC>*</IC>, <IC>/</IC> et <IC>%</IC></li>
                <li>Affectation: <IC>=</IC>, <IC>+=</IC>, <IC>-=</IC>, <IC>*=</IC>, <IC>/=</IC></li>
                <li>Comparaison: <IC>==</IC>, <IC>!=</IC>, <IC>&lt;</IC>, <IC>&lt;=</IC>, <IC>&gt;</IC> et <IC>&gt;=</IC></li>
                <li>Logiques: <IC>&amp;&amp;</IC>, <IC>||</IC> et <IC>!</IC></li>
                <li>Incrémentation et décrémentation: <IC>++</IC> et <IC>--</IC></li>
            </ul>
        </section>

        <section>
            <h2>La condition if</h2>
            <p>
                Le <IC>if</IC> fonctionne comme dans les autres langages. N'oubliez pas les accolades lorsqu'un bloc contient plus
                d'une instruction. En Kotlin, un <IC>if</IC> peut aussi retourner une valeur, ce qui remplace l'opérateur
                ternaire <IC>? :</IC> qui n'existe pas dans ce langage.
            </p>
            <CodeBlock language="kotlin">{ifCode}</CodeBlock>
        </section>

        <section>
            <h2>La condition when</h2>
            <p>
                Le <IC>switch</IC> de Java et de C# est remplacé par <IC>when</IC>, plus souple: une branche peut tester
                plusieurs valeurs, un intervalle, et il n'y a pas de <IC>break</IC> à écrire.
            </p>
            <CodeBlock language="kotlin">{whenCode}</CodeBlock>
        </section>

        <section>
            <h2>La boucle for</h2>
            <p>
                En Kotlin, la boucle <IC>for</IC> parcourt toujours une collection d'éléments: un intervalle (<IC>0..9</IC>),
                une chaîne de caractères, une liste, etc. Les mots-clés <IC>downTo</IC> et <IC>step</IC> permettent de compter
                à rebours ou par bonds. Pour exclure la borne de fin, on utilise <IC>until</IC> ou <IC>..&lt;</IC>:
                 <IC>0 until 10</IC> va de 0 à 9.
            </p>
            <CodeBlock language="kotlin">{forCode}</CodeBlock>
        </section>

        <section>
            <h2>Les boucles while et do-while</h2>
            <CodeBlock language="kotlin">{whileCode}</CodeBlock>
            <ColoredBox title="À retenir">
                La boucle <IC>do-while</IC> exécute toujours son bloc au moins une fois, car la condition est vérifiée à la fin.
            </ColoredBox>
        </section>
    </>
}
