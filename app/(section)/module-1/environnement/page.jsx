import Image from "next/image";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import KK from "@/components/KeyboardKey";
import OverflowContainer from "@/components/OverflowContainer";

import imgComposants from "@/public/img/module-1/ide-composants.png";
import imgRun from "@/public/img/module-1/bouton-run.png";
import imgEmulateur from "@/public/img/module-1/emulateur-bonjour.png";
import imgEditeur from "@/public/img/module-1/editeur-code.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "L'environnement Android Studio",
    description: "Les panneaux d'Android Studio, l'exécution d'une application sur l'émulateur et les fonctionnalités utiles de l'éditeur de code.",
    keywords: ["android studio", "émulateur", "gradle", "éditeur", "raccourcis"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les panneaux de l'environnement</h2>
            <p>
                Les bords gauche, droit et inférieur de la fenêtre d'Android Studio contiennent des boutons qui affichent ou
                cachent les différents panneaux de l'environnement: <em>Project</em>, <em>Logcat</em>, <em>Build</em>,
                 <em>Terminal</em>, <em>Running Devices</em>, etc. Prenez le temps de les ouvrir un à un pour vous familiariser
                avec l'interface.
            </p>
            <Image src={imgComposants} alt="Android Studio avec les barres de boutons des panneaux sur les côtés" />
            <p>Quelques éléments à connaître:</p>
            <ul>
                <li>
                    Dans la plupart des panneaux, comme <em>Project</em>, il suffit de commencer à taper pour lancer une recherche.
                </li>
                <li>
                    <strong>Gradle</strong> est l'outil qui compile votre projet et produit l'application installable. Il joue un
                    rôle semblable à <IC>make</IC> sous Linux ou à MSBuild en C#. Les fichiers <em>Gradle Scripts</em>
                    décrivent la configuration de la compilation.
                </li>
                <li>
                    Le panneau <strong>TODO</strong> liste tous les commentaires <IC>{'// TODO'}</IC> de votre code, ce qui permet de
                    retrouver rapidement ce qu'il reste à faire.
                </li>
            </ul>
        </section>

        <section>
            <h2>Exécuter l'application</h2>
            <p>
                Pour lancer l'application, sélectionnez votre appareil virtuel (<strong>Pixel 5 API 26</strong>) dans la liste de
                la barre d'outils, puis cliquez sur le bouton <em>Run</em> (le triangle vert) ou appuyez sur <KK>Maj</KK> + <KK>F10</KK>.
            </p>
            <Image src={imgRun} alt="Barre d'outils avec la liste des appareils et le bouton Run" />
            <p>
                L'émulateur s'affiche dans le panneau <em>Running Devices</em>. Son démarrage est long, mais une fois démarré il
                répond rapidement: gardez-le ouvert pendant toute la séance plutôt que de le fermer à chaque exécution. Explorez
                les boutons de l'appareil virtuel et ceux de sa barre d'outils (rotation, volume, capture d'écran, etc.): il se
                comporte comme un vrai appareil.
            </p>
            <Image src={imgEmulateur} alt="L'application Bonjour le Monde exécutée dans l'émulateur" />
            <p>Pour arrêter l'application, utilisez le bouton <em>Stop</em> (carré rouge) de la barre d'outils.</p>
        </section>

        <section>
            <h2>L'éditeur de code</h2>
            <p>Ouvrez <IC>MainActivity.kt</IC>. L'éditeur de code se compose des éléments suivants:</p>
            <Image src={imgEditeur} alt="L'éditeur de code avec le fichier MainActivity.kt" />
            <ul>
                <li><strong>Les onglets de fichiers</strong>: on peut les glisser à l'extérieur pour ouvrir un fichier dans une fenêtre séparée.</li>
                <li><strong>La marge de gauche</strong>: points d'arrêt, repli de code, numéros de ligne et modifications.</li>
                <li><strong>La zone d'édition</strong>: le code lui-même.</li>
                <li>
                    <strong>La marge de droite</strong>: Android Studio analyse votre code en continu et y place des marqueurs
                    d'erreurs et d'avertissements. L'icône en haut indique l'état global du fichier.
                </li>
                <li><strong>La barre d'état</strong>: indique la position du curseur. Cliquez dessus pour aller à une ligne précise.</li>
            </ul>
        </section>

        <section>
            <h2>Raccourcis utiles</h2>
            <p>
                Les raccourcis clavier diffèrent selon le système d'exploitation. Voici les plus utiles:
            </p>
            <OverflowContainer>
                <table>
                    <thead>
                        <tr><th>Action</th><th>Windows / Linux</th><th>macOS</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Accepter une complétion de code</td><td><KK>Entrée</KK> ou <KK>Tab</KK></td><td><KK>Entrée</KK> ou <KK>Tab</KK></td></tr>
                        <tr><td>Commenter / décommenter les lignes</td><td><KK>Ctrl</KK> + <KK>/</KK></td><td><KK>Cmd</KK> + <KK>/</KK></td></tr>
                        <tr><td>Reformater le code</td><td><KK>Ctrl</KK> + <KK>Alt</KK> + <KK>L</KK></td><td><KK>Cmd</KK> + <KK>Option</KK> + <KK>L</KK></td></tr>
                        <tr><td>Corriger une erreur (Quick Fix)</td><td><KK>Alt</KK> + <KK>Entrée</KK></td><td><KK>Option</KK> + <KK>Entrée</KK></td></tr>
                        <tr><td>Exécuter l'application</td><td><KK>Maj</KK> + <KK>F10</KK></td><td><KK>Ctrl</KK> + <KK>R</KK></td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <ColoredBox title="Astuce">
                Un clic droit sur un onglet de fichier permet de diviser l'éditeur horizontalement ou verticalement, pratique
                pour voir le layout XML et le code Kotlin côte à côte.
            </ColoredBox>
        </section>
    </>
}
