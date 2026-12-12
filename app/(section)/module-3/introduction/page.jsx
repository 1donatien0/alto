import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgPlayground from "@/public/img/module-3/kotlin-playground.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction à Kotlin",
    description: "Présentation du langage Kotlin et de l'interpréteur en ligne Kotlin Playground.",
    keywords: ["kotlin", "java", "playground"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Pourquoi Kotlin?</h2>
            <p>
                Kotlin est un langage de programmation créé par JetBrains, l'entreprise derrière IntelliJ IDEA sur lequel est
                basé Android Studio. Depuis 2019, Google en a fait le langage recommandé pour le développement Android, à la
                place de Java.
            </p>
            <ul>
                <li>Sa syntaxe est plus concise que celle de Java: on écrit moins de code pour faire la même chose.</li>
                <li>Il protège contre les erreurs liées aux valeurs <IC>null</IC>, l'une des causes de plantage les plus fréquentes.</li>
                <li>
                    Il est entièrement compatible avec Java: un même projet peut contenir du code Kotlin et du code Java. Si vous
                    collez du code Java dans un fichier Kotlin, Android Studio propose même de le convertir automatiquement.
                </li>
            </ul>
            <p>
                Si vous connaissez Java ou C#, vous reconnaîtrez beaucoup de choses: les opérateurs, les boucles et les classes
                fonctionnent de façon très semblable.
            </p>
        </section>

        <section>
            <h2>Kotlin Playground</h2>
            <p>
                Pour apprendre les bases du langage, nous n'avons pas besoin de créer un projet Android complet. Nous utiliserons
                l'interpréteur en ligne <a href="https://play.kotlinlang.org" target="_blank" rel="noopener noreferrer">Kotlin Playground</a>,
                qui permet d'écrire et d'exécuter du code Kotlin directement dans le navigateur.
            </p>
            <Image src={imgPlayground} alt="Kotlin Playground affichant un programme Hello, world" />
            <p>
                Tout programme Kotlin commence par la fonction <IC>main()</IC>. Le bouton <em>Run</em> exécute le code et
                affiche le résultat dans la console au bas de la page.
            </p>
            <ColoredBox title="À essayer">
                Pour chaque exemple des pages suivantes, tapez le code dans Kotlin Playground et exécutez-le. Modifiez-le ensuite
                pour voir ce qui se passe: c'est la meilleure façon d'apprendre un langage.
            </ColoredBox>
        </section>
    </>
}
