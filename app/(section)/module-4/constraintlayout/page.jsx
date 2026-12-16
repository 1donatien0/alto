import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import KK from "@/components/KeyboardKey";
import OverflowContainer from "@/components/OverflowContainer";

import imgDesigner from "@/public/img/module-4/designer-contraintes.png";
import imgAncrages from "@/public/img/module-4/ancrages.png";
import imgBaseline from "@/public/img/module-4/baseline.png";
import imgInspecteur from "@/public/img/module-4/inspecteur-contraintes.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Le ConstraintLayout",
    description: "Positionner des widgets avec des contraintes: contraintes opposées, biais, alignements, chaînes et dimensionnement.",
    keywords: ["constraintlayout", "contraintes", "biais", "chaîne", "baseline", "match_constraint"],
    group: "notes"
}

const opposees =
`<Button
    android:id="@+id/button"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:layout_marginTop="8dp"
    android:text="Button"
    app:layout_constraintTop_toTopOf="parent"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintEnd_toEndOf="parent" />`;

const alignement =
`<Button
    android:id="@+id/button2"
    ...
    android:layout_marginTop="24dp"
    app:layout_constraintTop_toBottomOf="@id/button"
    app:layout_constraintStart_toStartOf="@id/button"
    app:layout_constraintEnd_toEndOf="@id/button" />`;

const chaine =
`<Button
    android:id="@+id/acheterButton"
    ...
    app:layout_constraintHorizontal_chainStyle="spread"
    app:layout_constraintStart_toStartOf="parent"
    app:layout_constraintEnd_toStartOf="@id/prixButton" />

<Button
    android:id="@+id/prixButton"
    ...
    app:layout_constraintStart_toEndOf="@id/acheterButton"
    app:layout_constraintEnd_toStartOf="@id/detailsButton" />`;

export default function Page() {
    return <>
        <section>
            <h2>Préparer le projet</h2>
            <p>
                Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Layouts</IC> (Kotlin, API 26). Ouvrez
                <IC> activity_main.xml</IC>, supprimez le <IC>TextView</IC> « Hello World! » et remarquez que la racine du layout
                est un <IC>ConstraintLayout</IC>.
            </p>
            <p>
                Pour bien comprendre les contraintes, nous allons les créer nous-mêmes: <strong>désactivez l'option
                Autoconnect</strong> (l'aimant) dans la barre d'outils du <em>Designer</em>.
            </p>
            <Image src={imgDesigner} alt="Le Designer d'Android Studio avec un widget sélectionné et le panneau de contraintes dans Attributes" />
        </section>

        <section>
            <h2>Qu'est-ce qu'une contrainte?</h2>
            <p>
                Une contrainte relie un côté d'un widget à un autre élément: un côté du parent, un côté d'un autre widget ou une
                ligne guide. Chaque widget a besoin d'<strong>au moins une contrainte horizontale et une contrainte
                verticale</strong>. Sans elles, Android le place en haut à gauche lors de l'exécution, même s'il apparaît
                ailleurs dans le <em>Designer</em>.
            </p>
            <p>
                Déposez un <IC>Button</IC> au centre de l'écran et déplacez-le: des lignes guides apparaissent pour vous aider à
                l'aligner. Attention, ces lignes sont seulement indicatives, elles ne créent <strong>aucune</strong> contrainte.
            </p>
            <ColoredBox title="Les outils du Designer">
                <ul>
                    <li><strong>Infer Constraints</strong> (la baguette magique) crée automatiquement des contraintes selon la position actuelle des widgets.</li>
                    <li><strong>Clear Constraints</strong>, dans le menu contextuel d'un widget, supprime ses contraintes.</li>
                    <li><KK>Ctrl</KK> + <KK>Z</KK> (<KK>Cmd</KK> + <KK>Z</KK> sur macOS) annule la dernière opération.</li>
                </ul>
            </ColoredBox>
        </section>

        <section>
            <h2>Créer des contraintes à la main</h2>
            <p>
                Quand un widget est sélectionné, un cercle (une <strong>ancre</strong>) apparaît au milieu de chacun de ses côtés.
                Glissez une ancre vers le bord du parent ou vers l'ancre d'un autre widget pour créer une contrainte.
            </p>
            <Image src={imgAncrages} alt="Un bouton sélectionné avec ses quatre ancres de contrainte" />
            <p>On distingue deux situations:</p>
            <ul>
                <li>
                    Une <strong>contrainte fixe</strong> sur un seul côté garde le widget à une distance précise de ce côté
                    (la marge), par exemple à <IC>8dp</IC> du haut.
                </li>
                <li>
                    Des <strong>contraintes opposées</strong> (gauche et droite, ou haut et bas) tirent sur le widget dans les
                    deux sens. Le widget se place alors entre les deux, selon son <strong>biais</strong>.
                </li>
            </ul>
            <CodeBlock language="xml">{opposees}</CodeBlock>
        </section>

        <section>
            <h2>Le biais</h2>
            <p>
                Le biais indique où se place un widget entre deux contraintes opposées: <IC>0.5</IC> (50 %) le centre, <IC>0</IC>
                le colle au début et <IC>1</IC> à la fin. On le règle avec les curseurs du panneau de contraintes, dans
                <em> Attributes</em>. On y voit aussi les marges et le type de dimensionnement du widget.
            </p>
            <Image src={imgInspecteur} alt="Le panneau de contraintes avec deux marges de 8 et un curseur de biais à 50" />
        </section>

        <section>
            <h2>Aligner des widgets entre eux</h2>
            <p>
                Déposez deux autres boutons sous le premier, chacun à <IC>24dp</IC> de celui du dessus. Si vous faites pivoter
                l'appareil, vous verrez que seul le bouton qui a des contraintes opposées reste centré.
            </p>
            <p>
                Plutôt que de donner des contraintes opposées à chaque bouton, on peut les <strong>aligner</strong> sur le
                premier: on relie leur début et leur fin au début et à la fin du premier bouton. Le <em>Designer</em> a ses
                limites pour ce genre d'opération; il est souvent plus simple d'écrire ces contraintes directement en XML:
            </p>
            <CodeBlock language="xml">{alignement}</CodeBlock>
        </section>

        <section>
            <h2>Les chaînes</h2>
            <p>
                Une <strong>chaîne</strong> relie plusieurs widgets par des contraintes réciproques (chaque widget est contraint
                par son voisin, dans les deux sens) pour les répartir sur une ligne ou une colonne. Sélectionnez plusieurs
                widgets puis, dans le menu contextuel, choisissez <em>Chains → Create Vertical Chain</em> (ou
                <em> Horizontal Chain</em>).
            </p>
            <p>
                Une chaîne gère seulement l'espacement des widgets, pas leur alignement. Pour les aligner, sélectionnez-les et
                utilisez <em>Align → Horizontal Centers</em> (ou <em>Vertical Centers</em>).
            </p>
            <CodeBlock language="xml">{chaine}</CodeBlock>
            <p>Le premier widget de la chaîne porte l'attribut <IC>chainStyle</IC>, qui accepte trois valeurs:</p>
            <OverflowContainer>
                <table>
                    <thead><tr><th>Style</th><th>Résultat</th></tr></thead>
                    <tbody>
                        <tr><td><IC>spread</IC></td><td>Espace égal entre les widgets et aux extrémités (par défaut).</td></tr>
                        <tr><td><IC>spread_inside</IC></td><td>Les widgets des extrémités sont collés aux bords, l'espace est réparti entre les autres.</td></tr>
                        <tr><td><IC>packed</IC></td><td>Les widgets sont regroupés au centre.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <p>
                On peut aussi faire grandir les widgets d'une chaîne pour remplir l'espace avec des poids
                (<IC>layout_constraintHorizontal_weight</IC>), ce qui se règle en XML.
            </p>
        </section>

        <section>
            <h2>Aligner le contenu: la ligne de base</h2>
            <p>
                Pour qu'un <IC>TextView</IC> reste aligné avec le texte d'un bouton voisin, on utilise une contrainte
                d'<strong>alignement de contenu</strong> plutôt qu'un alignement de widget. Dans le menu contextuel du
                <IC> TextView</IC>, choisissez <em>Show Baseline</em>, puis reliez sa ligne de base à celle du bouton.
            </p>
            <Image src={imgBaseline} alt="Un TextView dont la ligne de base est reliée à celle d'un bouton" />
            <p>
                La différence: un alignement de widget aligne les bords des widgets, alors que l'alignement de ligne de base
                aligne le texte qu'ils contiennent, peu importe leur taille.
            </p>
        </section>

        <section>
            <h2>Dimensionner un widget</h2>
            <p>Les attributs <IC>layout_width</IC> et <IC>layout_height</IC> acceptent trois types de valeurs:</p>
            <OverflowContainer>
                <table>
                    <thead><tr><th>Valeur</th><th>Effet</th></tr></thead>
                    <tbody>
                        <tr><td>Une taille fixe, ex. <IC>60dp</IC></td><td>Le widget a toujours cette taille.</td></tr>
                        <tr><td><IC>wrap_content</IC></td><td>Le widget s'ajuste à son contenu.</td></tr>
                        <tr><td><IC>0dp</IC> (<em>match_constraint</em>)</td><td>Le widget s'étire pour occuper tout l'espace entre ses contraintes.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <ColoredBox title="Attention">
                Dans un <IC>ConstraintLayout</IC>, n'utilisez pas <IC>match_parent</IC> pour un widget enfant: utilisez
                <IC> 0dp</IC> avec des contraintes opposées. L'unité <IC>dp</IC> (<em>density-independent pixel</em>) garde la
                même taille physique sur tous les écrans; pour la taille du texte, on utilise plutôt <IC>sp</IC>, qui respecte
                aussi la taille de police choisie par l'utilisateur.
            </ColoredBox>
        </section>
    </>
}
