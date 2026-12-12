import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Cycle de vie d'une activité",
    description: "Les états par lesquels passe une activité et les fonctions que le système appelle à chaque transition.",
    keywords: ["cycle de vie", "activité", "onCreate", "onPause", "onDestroy"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les états d'une activité</h2>
            <p>
                Entre le moment où elle est créée et celui où elle est détruite, une activité passe par plusieurs états. Elle peut
                être en cours de création, visible et active, partiellement cachée, complètement cachée en arrière-plan, puis
                détruite. À chaque changement d'état, Android appelle une fonction de l'activité. En redéfinissant
                (<IC>override</IC>) ces fonctions, on peut exécuter notre propre code au bon moment.
            </p>
        </section>

        <section>
            <h2>Android a le dernier mot</h2>
            <p>
                Un appareil mobile a peu de ressources, et l'application au premier plan doit toujours répondre rapidement. C'est
                pourquoi Android garde le plein contrôle sur les applications: il peut suspendre, et même terminer, les processus
                les moins importants pour récupérer de la mémoire. Il classe les processus selon cinq états, du plus prioritaire au
                moins prioritaire:
            </p>
            <OverflowContainer label="États d'un processus">
                <table>
                    <thead><tr><th>État</th><th>Description</th></tr></thead>
                    <tbody>
                        <tr><td>Avant-plan</td><td>L'utilisateur interagit avec lui: l'arrêter aurait un effet immédiat.</td></tr>
                        <tr><td>Visible</td><td>Lié à une activité visible, mais avec laquelle l'utilisateur n'interagit pas (sous une fenêtre surgissante, par exemple).</td></tr>
                        <tr><td>Service</td><td>Exécute un service en cours.</td></tr>
                        <tr><td>Arrière-plan</td><td>Lié à une activité qui n'est plus visible.</td></tr>
                        <tr><td>Inactif</td><td>Gardé en réserve pour démarrer plus vite une prochaine activité.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <p>
                Un processus qui rend service à un processus plus important hérite de sa priorité: un service qui travaille pour
                l'application au premier plan ne sera pas arrêté avant elle.
            </p>
        </section>

        <section>
            <h2>La pile d'activités</h2>
            <p>
                Android range les activités ouvertes dans une <strong>pile</strong>: l'activité active est au sommet, et les
                précédentes sont en dessous, de la plus récente à la plus ancienne. Quand l'utilisateur appuie sur Retour,
                l'activité du sommet est retirée et la précédente redevient active. Pour libérer des ressources, Android peut
                détruire les activités du bas de la pile.
            </p>
            <p>Une activité peut donc être:</p>
            <ul>
                <li><strong>active</strong>: au sommet de la pile, visible et en interaction avec l'utilisateur;</li>
                <li><strong>en pause</strong>: visible, mais sans le focus;</li>
                <li><strong>arrêtée</strong>: invisible, mais pas fermée;</li>
                <li><strong>détruite</strong>: fermée par l'utilisateur, ou tuée par Android pour récupérer des ressources.</li>
            </ul>
        </section>

        <section>
            <h2>Les fonctions du cycle de vie</h2>
            <OverflowContainer>
                <table>
                    <thead>
                        <tr><th>Fonction</th><th>Quand est-elle appelée?</th><th>Utilisation typique</th></tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><IC>onCreate()</IC></td>
                            <td>À la création de l'activité.</td>
                            <td>Charger le layout, initialiser les variables et les widgets.</td>
                        </tr>
                        <tr>
                            <td><IC>onStart()</IC></td>
                            <td>Juste avant que l'activité devienne visible.</td>
                            <td>Préparer ce qui doit être à jour à l'affichage.</td>
                        </tr>
                        <tr>
                            <td><IC>onResume()</IC></td>
                            <td>L'activité est au premier plan et l'utilisateur peut interagir avec elle.</td>
                            <td>Démarrer les animations, la caméra, les capteurs.</td>
                        </tr>
                        <tr>
                            <td><IC>onPause()</IC></td>
                            <td>L'activité perd le premier plan (une autre fenêtre passe devant).</td>
                            <td>Mettre en pause ce qui consomme des ressources.</td>
                        </tr>
                        <tr>
                            <td><IC>onStop()</IC></td>
                            <td>L'activité n'est plus visible du tout.</td>
                            <td>Libérer les ressources, sauvegarder les données importantes.</td>
                        </tr>
                        <tr>
                            <td><IC>onRestart()</IC></td>
                            <td>Une activité arrêtée redevient visible (suivi de <IC>onStart()</IC>).</td>
                            <td>Rafraîchir des données qui ont pu changer.</td>
                        </tr>
                        <tr>
                            <td><IC>onDestroy()</IC></td>
                            <td>Juste avant la destruction de l'activité.</td>
                            <td>Dernier nettoyage.</td>
                        </tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <p>
                Par exemple, lorsque l'utilisateur ouvre l'application, Android appelle dans l'ordre <IC>onCreate()</IC>,
                <IC>onStart()</IC> et <IC>onResume()</IC>. S'il appuie sur le bouton d'accueil, l'activité passe
                par <IC>onPause()</IC> puis <IC>onStop()</IC>. S'il revient dans l'application, on obtient
                <IC>onRestart()</IC>, <IC>onStart()</IC> et <IC>onResume()</IC>.
            </p>
        </section>

        <section>
            <h2>Trois périodes de vie</h2>
            <ul>
                <li><strong>Vie entière</strong>: de <IC>onCreate()</IC> à <IC>onDestroy()</IC>.</li>
                <li><strong>Période visible</strong>: de <IC>onStart()</IC> à <IC>onStop()</IC>; l'activité est à l'écran, même partiellement.</li>
                <li><strong>Période d'avant-plan</strong>: de <IC>onResume()</IC> à <IC>onPause()</IC>; l'utilisateur interagit avec elle.</li>
            </ul>
        </section>

        <section>
            <h2>Les changements de configuration</h2>
            <p>
                Certains événements, comme la <strong>rotation de l'appareil</strong>, un changement de langue ou de taille de
                police, modifient la configuration de l'appareil. Pour s'y adapter, Android <strong>détruit l'activité et la
                recrée</strong> complètement. Toutes les fonctions de destruction puis de création sont donc appelées.
            </p>
            <ColoredBox title="Attention">
                Comme l'activité est recréée, les données qu'elle contenait en mémoire sont perdues lors d'une rotation, à moins
                de les sauvegarder. Nous verrons comment le faire dans la page sur la sauvegarde de l'état.
            </ColoredBox>
        </section>
    </>
}
