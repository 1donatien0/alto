import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgExemple from "@/public/img/module-3/ef03-exemple.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 03",
    description: "Écrire une fonction Kotlin qui compte les années bissextiles entre deux années.",
    keywords: ["évaluation formative", "kotlin", "fonctions", "boucles"],
    group: "evaluations"
}

const main =
`fun main(args: Array<String>) {
    val (a0, a1) = args[0].split(',')
    var annéeDébut = a0.toInt()
    val annéeFin = a1.toInt()

    var nb = bissextiles(annéeDébut, annéeFin, true)
    println("Il y a \${nb} années bissextiles entre l'an \${annéeDébut} et l'an \${annéeFin}.")

    annéeDébut += 1000
    nb = bissextiles(annéeDébut, annéeFin, false)
    println("\\nIl y a \${nb} années bissextiles entre l'an \${annéeDébut} et l'an \${annéeFin}.")
}`;

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Se familiariser avec les éléments de base du langage Kotlin, comme les structures conditionnelles et
                répétitives.
            </p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>
                Utilisez <a href="https://play.kotlinlang.org" target="_blank" rel="noopener noreferrer">Kotlin Playground</a> pour
                écrire une fonction qui compte toutes les années bissextiles entre deux années données.
            </p>
            <p>
                Rappel: une année est bissextile si elle est divisible par 4, sauf si elle est divisible par 100 sans l'être par
                400. Par exemple, les années 1200 et 1600 sont bissextiles, mais pas les années 1700, 1800 et 1900.
            </p>
            <p>Voici les spécifications de la fonction:</p>
            <ol>
                <li>
                    La fonction se nomme <IC>bissextiles</IC> et accepte trois paramètres: l'année de début (<IC>Int</IC>),
                    l'année de fin (<IC>Int</IC>) et un booléen qui indique si les années bissextiles trouvées doivent être
                    affichées à la console.
                </li>
                <li>Si les années de début et de fin sont fournies dans le mauvais ordre, la fonction corrige la situation et poursuit normalement.</li>
                <li>La fonction retourne le nombre d'années bissextiles trouvées entre les deux années, inclusivement.</li>
            </ol>
            <p>
                Le programme principal suivant utilise votre fonction. Il reçoit les deux années dans le champ
                 <em>Program arguments</em>, séparées par une virgule:
            </p>
            <CodeBlock language="kotlin">{main}</CodeBlock>
            <p>Voici le résultat attendu avec les arguments <IC>1950,2000</IC>:</p>
            <Image src={imgExemple} alt="Kotlin Playground affichant les années bissextiles entre 1950 et 2000, soit 13 années" />
            <ColoredBox title="Indice">
                Les chapitres 11 à 16 du livre de référence présentent la syntaxe du langage. Pensez à l'opérateur modulo
                (<IC>%</IC>) pour tester la divisibilité.
            </ColoredBox>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <p>Aucun.</p>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>
                Une fois l'exercice terminé, copiez votre code complet dans un fichier texte et déposez-le dans la boîte de dépôt
                prévue à cet effet sur eCité. Les captures d'écran ne sont pas acceptées.
            </p>
        </section>

    </>
}
