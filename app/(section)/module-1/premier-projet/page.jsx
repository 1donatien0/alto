import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { FileExplorer, Folder, File } from "@/components/FileExplorer";

import imgGabarits from "@/public/img/module-1/nouveau-projet-gabarits.png";
import imgConfig from "@/public/img/module-1/nouveau-projet-configuration.png";
import imgIde from "@/public/img/module-1/ide-apercu.png";
import imgDesigner from "@/public/img/module-1/designer-attributs.png";
import imgSplit from "@/public/img/module-1/mode-split.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Première application Android",
    description: "Création d'un premier projet Android Studio, modification de l'interface avec le Designer et utilisation des ressources de chaînes.",
    keywords: ["projet", "activité", "layout", "xml", "strings.xml", "designer"],
    group: "notes"
}

const stringsXml =
`<resources>
    <string name="app_name">BonjourLeMonde</string>
    <string name="bonjour_le_monde">Bonjour le Monde!</string>
</resources>`;

const fondXml =
`<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    ...
    android:background="#ff2438">`;

export default function Page() {
    return <>
        <section>
            <h2>Créer un projet</h2>
            <p>
                Démarrez Android Studio et cliquez sur <em>New Project</em>. Android Studio propose plusieurs gabarits de projet.
                Dans la catégorie <em>Phone and Tablet</em>, sélectionnez <strong>Empty Views Activity</strong>, puis cliquez
                sur <em>Next</em>. C'est le gabarit que nous utiliserons pour presque tous les projets du cours: il crée une
                application avec un seul écran dont l'interface est définie en XML.
            </p>
            <Image src={imgGabarits} alt="Fenêtre de choix du gabarit de projet avec Empty Views Activity sélectionné" />
            <p>Configurez ensuite le projet:</p>
            <ul>
                <li><strong>Name</strong>: <IC>BonjourLeMonde</IC></li>
                <li><strong>Package name</strong>: <IC>com.collegelacite.bonjourlemonde</IC></li>
                <li><strong>Save location</strong>: le répertoire de votre choix</li>
                <li><strong>Language</strong>: Kotlin</li>
                <li><strong>Minimum SDK</strong>: API 26 ("Oreo"; Android 8.0)</li>
            </ul>
            <Image src={imgConfig} alt="Fenêtre de configuration du nouveau projet" />
            <p>
                Le lien <em>Help me choose</em> affiche la proportion d'appareils capables d'exécuter votre application selon
                le niveau d'API minimal choisi. Plus le niveau est bas, plus votre application rejoint d'appareils, mais moins
                vous avez accès aux fonctionnalités récentes d'Android.
            </p>
            <p>
                Cliquez sur <em>Finish</em>. Lors du tout premier projet, Android Studio télécharge des composants
                supplémentaires: l'opération peut prendre quelques minutes. Les projets suivants se créeront beaucoup plus
                rapidement, et Android Studio retiendra vos choix de configuration.
            </p>
        </section>

        <section>
            <h2>Structure du projet</h2>
            <p>
                Le panneau <em>Project</em>, à gauche, affiche les fichiers du projet. Laissez-le en mode <strong>Android</strong>,
                qui regroupe les fichiers de façon logique. Les fichiers les plus importants pour l'instant sont:
            </p>
            <FileExplorer>
                <Folder name="app">
                    <Folder name="manifests">
                        <File name="AndroidManifest.xml"></File>
                    </Folder>
                    <Folder name="kotlin+java">
                        <Folder name="com.collegelacite.bonjourlemonde">
                            <File name="MainActivity.kt"></File>
                        </Folder>
                    </Folder>
                    <Folder name="res">
                        <Folder name="layout">
                            <File name="activity_main.xml"></File>
                        </Folder>
                        <Folder name="values">
                            <File name="colors.xml"></File>
                            <File name="strings.xml"></File>
                        </Folder>
                    </Folder>
                </Folder>
                <Folder name="Gradle Scripts"></Folder>
            </FileExplorer>
            <p>
                Une <strong>activité</strong> correspond à un écran de l'application. Elle est composée de deux fichiers: un
                fichier Kotlin qui contient son comportement (<IC>MainActivity.kt</IC>) et un fichier XML qui décrit son
                interface (<IC>activity_main.xml</IC>, appelé un <em>layout</em>).
            </p>
            <Image src={imgIde} alt="Vue d'ensemble d'Android Studio avec un projet ouvert" />
        </section>

        <section>
            <h2>Modifier l'interface avec le Designer</h2>
            <p>
                Ouvrez <IC>activity_main.xml</IC>. Il est possible de créer les éléments d'interface par programmation, mais il
                est beaucoup plus simple de les glisser-déposer à partir de la <em>Palette</em> dans le <em>Designer</em>.
                Le <em>Designer</em> peut afficher l'écran sur différents appareils et dans différentes orientations: choisissez
                le <strong>Pixel 5</strong> en mode portrait.
            </p>
            <p>
                Sélectionnez le <IC>TextView</IC> qui affiche « Hello World! » puis, dans le panneau <em>Attributes</em> à droite,
                changez son attribut <IC>text</IC> pour « Bonjour le monde! ».
            </p>
            <Image src={imgDesigner} alt="Le Designer avec le TextView sélectionné et le panneau Attributes" />
        </section>

        <section>
            <h2>Les ressources de chaînes</h2>
            <p>
                Une icône d'avertissement orange apparaît en haut à droite du <em>Designer</em>. En cliquant dessus, vous verrez
                le message <em>Hardcoded text</em>: le texte est écrit directement dans le layout. Android recommande plutôt de
                placer tous les textes dans le fichier de ressources <IC>strings.xml</IC>. Cela permet, entre autres, de traduire
                facilement l'application dans plusieurs langues.
            </p>
            <ol>
                <li>Sélectionnez l'avertissement et cliquez sur le bouton <em>Fix</em>.</li>
                <li>Choisissez <em>Extract string resource</em> et acceptez le nom proposé.</li>
            </ol>
            <p>
                L'attribut <IC>text</IC> du <IC>TextView</IC> vaut maintenant <IC>@string/bonjour_le_monde</IC>. Ouvrez
                <IC>res/values/strings.xml</IC>: la nouvelle ressource s'y trouve. Changez sa valeur pour « Bonjour le Monde! »
                puis revenez au layout pour constater le changement.
            </p>
            <CodeBlock language="xml">{stringsXml}</CodeBlock>
        </section>

        <section>
            <h2>Le code XML du layout</h2>
            <p>
                Les boutons <em>Code</em>, <em>Split</em> et <em>Design</em>, en haut à droite de l'éditeur, permettent de
                voir le layout sous forme de code XML, de dessin, ou des deux à la fois. Passez en mode <strong>Split</strong>
                et ajoutez l'attribut suivant à la balise <IC>ConstraintLayout</IC> pour changer la couleur de fond:
            </p>
            <CodeBlock language="xml">{fondXml}</CodeBlock>
            <Image src={imgSplit} alt="Le layout en mode Split avec un fond rouge" />
            <p>
                Changez ensuite la couleur de fond pour du vert (<IC>#4CAF50</IC>), mais cette fois en passant par le panneau
                 <em>Attributes</em>. Vous constaterez que le code XML est mis à jour automatiquement: le <em>Designer</em> et
                le code XML sont deux façons de modifier le même fichier.
            </p>
            <ColoredBox title="À retenir">
                Tout ce que vous faites dans le <em>Designer</em> est enregistré dans le fichier XML du layout. Il est important
                d'être capable de lire ce code: c'est souvent plus rapide de corriger un attribut directement dans le XML.
            </ColoredBox>
        </section>
    </>
}
