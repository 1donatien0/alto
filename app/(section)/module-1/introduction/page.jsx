import ColoredBox from "@/components/ColoredBox";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au cours",
    description: "Présentation du cours de développement Android, de son fonctionnement par modules et évaluations formatives, ainsi que du livre de référence.",
    keywords: ["android", "kotlin", "intro", "plan de cours"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Bienvenue dans le monde d'Android</h2>
            <p>
                Android est le système d'exploitation mobile le plus utilisé au monde. On le retrouve dans les téléphones, mais
                aussi dans les tablettes, les montres, les téléviseurs et même les voitures. Dans ce cours, vous apprendrez à
                développer des applications natives pour Android, c'est-à-dire des applications installées directement sur
                l'appareil et qui ont accès à toutes ses fonctionnalités.
            </p>
            <p>
                Nous utiliserons <strong>Android Studio</strong>, l'environnement de développement officiel de Google, ainsi que
                le langage <strong>Kotlin</strong>, qui est aujourd'hui le langage recommandé pour le développement Android. Les
                interfaces seront construites avec les <strong>vues</strong> et les <strong>layouts XML</strong>, la façon
                classique de concevoir des écrans Android, que l'on retrouve dans la grande majorité des applications existantes.
            </p>
        </section>

        <section>
            <h2>Fonctionnement du cours</h2>
            <p>
                Le cours est divisé en modules. Chaque module correspond à une séance de cours et contient deux types de
                pages:
            </p>
            <ul>
                <li>
                    <strong>Les notes de cours</strong> expliquent la matière étape par étape. Elles sont conçues pour être suivies
                    avec Android Studio ouvert: lorsque vous voyez une manipulation, faites-la en même temps sur votre ordinateur.
                </li>
                <li>
                    <strong>L'évaluation formative</strong> vous demande de réaliser seul un petit projet qui met en pratique la
                    matière du module. Elle vous permet, à vous comme à l'enseignant, de vérifier que la matière est bien comprise
                    avant de passer au module suivant.
                </li>
            </ul>
            <ColoredBox title="À retenir">
                Les évaluations formatives sont là pour vous faire pratiquer. Ne restez pas bloqué: si vous n'arrivez pas à
                avancer, relisez les notes du module, consultez le livre de référence ou posez vos questions à l'enseignant.
                Les détails de la pondération se trouvent dans le plan de cours, disponible sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Livre de référence</h2>
            <p>
                Le livre de référence du cours est <em>Android Studio Meerkat Essentials – Kotlin Edition</em> de Neil Smyth
                (Payload Media, 2025), disponible chez
                l'<a href="https://www.payloadbooks.com/product/android-studio-meerkat-essentials-kotlin-edition-ebook/" target="_blank" rel="noopener noreferrer">éditeur Payload Publishing</a>.
                Chaque module indique les chapitres à lire pour approfondir la matière.
            </p>
            <OverflowContainer>
                <table>
                    <thead>
                        <tr><th>Module</th><th>Sujet</th><th>Chapitres</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1</td><td>Android Studio et premier projet</td><td>1 à 8</td></tr>
                        <tr><td>2</td><td>Cycle de vie d'une activité</td><td>9, 10, 19 à 22</td></tr>
                        <tr><td>3</td><td>Le langage Kotlin</td><td>11 à 16</td></tr>
                        <tr><td>4</td><td>Layouts et ConstraintLayout</td><td>23 à 28</td></tr>
                        <tr><td>5</td><td>Gestion des événements simples</td><td>18 et 33</td></tr>
                        <tr><td>6</td><td>Menus et Material Design</td><td>52</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
        </section>

        <section>
            <h2>Matériel requis</h2>
            <p>
                Android Studio et ses émulateurs demandent beaucoup de ressources. Pour travailler confortablement, votre
                ordinateur devrait avoir au minimum:
            </p>
            <ul>
                <li>Windows, macOS ou Linux</li>
                <li>8 Go de mémoire vive (16 Go recommandés)</li>
                <li>8 Go d'espace disque libre, idéalement sur un SSD</li>
                <li>Un écran d'une résolution minimale de 1280 x 800</li>
            </ul>
            <p>
                Un appareil Android physique n'est pas nécessaire: nous testerons nos applications sur des appareils virtuels.
            </p>
        </section>
    </>
}
