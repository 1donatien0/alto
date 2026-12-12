import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Anatomie d'une application Android",
    description: "Le vocabulaire des composants d'une application Android: activités, fragments, intentions, services, receveurs, fournisseurs de contenu, manifeste et ressources.",
    keywords: ["activité", "fragment", "intention", "service", "broadcast receiver", "content provider", "manifeste"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Une structure différente</h2>
            <p>
                Une application Android n'est pas organisée comme un programme Windows classique, qui démarre par une fonction
                <IC> main()</IC> et se termine quand on le ferme. Elle est formée de <strong>composants</strong> que le système
                démarre et arrête selon les besoins. Voici le vocabulaire à connaître.
            </p>
        </section>

        <section>
            <h2>Les activités</h2>
            <p>
                Une application compte une ou plusieurs <strong>activités</strong>. Une activité correspond généralement à un écran
                de l'interface. Elle doit être indépendante des autres:
            </p>
            <ul>
                <li>une activité peut en démarrer une autre, mais ne peut pas appeler directement ses fonctions ni lire ses données;</li>
                <li>une activité peut être démarrée par une <em>autre</em> application: elle ne doit pas supposer qu'elle est toujours appelée par la sienne;</li>
                <li>pour communiquer, les activités utilisent les intentions et les fournisseurs de contenu.</li>
            </ul>
        </section>

        <section>
            <h2>Les fragments</h2>
            <p>
                Un <strong>fragment</strong> est une portion d'activité: un sous-ensemble de ses widgets, avec sa propre classe
                Kotlin. Une activité peut contenir plusieurs fragments et afficher l'un ou l'autre, et un même fragment peut être
                réutilisé dans plusieurs activités, un peu comme une fonction appelée à plusieurs endroits.
            </p>
        </section>

        <section>
            <h2>Les intentions</h2>
            <p>
                Une <strong>intention</strong> (<em>intent</em>) décrit une opération à effectuer et, au besoin, les données
                nécessaires. C'est le mécanisme qui permet à une activité d'en démarrer une autre:
            </p>
            <ul>
                <li><strong>explicite</strong>: on nomme la classe de l'activité à démarrer;</li>
                <li><strong>implicite</strong>: on décrit l'action voulue et Android choisit l'activité capable de la réaliser.</li>
            </ul>
            <p>Nous les utiliserons en détail au module 10.</p>
        </section>

        <section>
            <h2>Les autres composants</h2>
            <OverflowContainer label="Composants d'une application">
                <table>
                    <thead><tr><th>Composant</th><th>Rôle</th></tr></thead>
                    <tbody>
                        <tr>
                            <td>Diffusion d'intentions (<em>broadcast</em>)</td>
                            <td>
                                Intention transmise à toutes les applications intéressées. Android en diffuse lorsque son état change, par
                                exemple au démarrage de l'appareil ou quand la batterie est faible.
                            </td>
                        </tr>
                        <tr>
                            <td>Receveur de diffusion (<em>broadcast receiver</em>)</td>
                            <td>
                                Composant qui s'inscrit, à l'aide d'un filtre d'intentions, pour réagir à certaines diffusions. Il
                                s'exécute en arrière-plan, sans interface, et doit terminer son travail rapidement (quelques secondes).
                            </td>
                        </tr>
                        <tr>
                            <td>Service</td>
                            <td>
                                Tâche d'arrière-plan sans interface, par exemple la lecture de musique ou un téléchargement. Android peut
                                le suspendre pour récupérer des ressources, puis le redémarrer.
                            </td>
                        </tr>
                        <tr>
                            <td>Fournisseur de contenu (<em>content provider</em>)</td>
                            <td>Permet à une application de partager des données avec d'autres, accessibles par une adresse (URI).</td>
                        </tr>
                    </tbody>
                </table>
            </OverflowContainer>
        </section>

        <section>
            <h2>Le manifeste, les ressources et la classe R</h2>
            <ul>
                <li>
                    Le <strong>manifeste</strong> (<IC>AndroidManifest.xml</IC>) déclare tous les composants de l'application
                    (activités, services, receveurs, fournisseurs) ainsi que les permissions dont elle a besoin.
                </li>
                <li>
                    Les <strong>ressources</strong> (textes, images, couleurs, polices, layouts) sont regroupées dans le dossier
                    <IC> res</IC> du projet.
                </li>
                <li>
                    À la compilation, Android génère une classe <IC>R</IC> qui permet de désigner ces ressources dans le code, par
                    exemple <IC>R.layout.activity_main</IC> ou <IC>R.string.app_name</IC>.
                </li>
            </ul>
            <ColoredBox title="À retenir">
                Une activité = un écran. Les activités sont indépendantes et communiquent par des intentions. Tout composant doit être
                déclaré dans le manifeste.
            </ColoredBox>
        </section>
    </>
}
