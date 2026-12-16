import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";
import { FileExplorer, Folder, File } from "@/components/FileExplorer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Vues, groupes de vues et layouts",
    description: "Ce que sont les vues et les groupes de vues dans Android, et les principaux conteneurs de disposition (layouts).",
    keywords: ["view", "viewgroup", "layout", "constraintlayout", "linearlayout"],
    group: "notes"
}

const arbre =
`<androidx.constraintlayout.widget.ConstraintLayout ...>   <!-- groupe de vues (racine) -->

    <TextView ... />                                       <!-- vue -->
    <Button ... />                                         <!-- vue -->

</androidx.constraintlayout.widget.ConstraintLayout>`;

export default function Page() {
    return <>
        <section>
            <h2>Vues et groupes de vues</h2>
            <p>
                Tout ce qui s'affiche dans une activité est une <strong>vue</strong>, c'est-à-dire un objet de la classe
                <IC> View</IC> ou d'une de ses sous-classes: <IC>TextView</IC>, <IC>Button</IC>, <IC>EditText</IC>,
                <IC> ImageView</IC>, etc. On les appelle aussi des <em>widgets</em>.
            </p>
            <p>
                Un <strong>groupe de vues</strong> (<IC>ViewGroup</IC>) est une vue qui en contient d'autres. Les groupes de vues
                qui servent à positionner leurs enfants à l'écran s'appellent des <strong>layouts</strong>. Le layout d'une
                activité forme donc un arbre: un layout racine qui contient des vues et, parfois, d'autres layouts.
            </p>
            <CodeBlock language="xml">{arbre}</CodeBlock>
        </section>

        <section>
            <h2>Pourquoi les layouts sont-ils importants?</h2>
            <p>
                Une application Android doit s'afficher correctement sur des centaines d'appareils différents: petits et grands
                téléphones, tablettes, en mode portrait ou paysage. On ne peut donc pas placer les widgets à des coordonnées
                fixes. Le rôle d'un layout est de calculer la position et la taille de chaque widget selon des règles, pour que
                l'interface s'adapte à l'écran.
            </p>
        </section>

        <section>
            <h2>Les principaux layouts</h2>
            <p>
                Un layout positionne ses vues selon le type d'appareil, sa taille et son orientation. Chaque layout applique ses
                propres règles:
            </p>
            <OverflowContainer label="Principaux layouts">
                <table>
                    <thead>
                        <tr><th>Layout</th><th>Principe</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><IC>LinearLayout</IC></td><td>Les vues sont placées l'une après l'autre, à la verticale ou à l'horizontale.</td></tr>
                        <tr><td><IC>TableLayout</IC></td><td>Les vues sont rangées en lignes (<IC>TableRow</IC>) et en colonnes, comme un tableau.</td></tr>
                        <tr><td><IC>GridLayout</IC></td><td>Les vues occupent les cases d'une grille.</td></tr>
                        <tr><td><IC>FrameLayout</IC></td><td>Les vues sont superposées. Souvent utilisé pour contenir un seul élément.</td></tr>
                        <tr><td><IC>RelativeLayout</IC></td><td>Chaque vue est placée par rapport à son parent ou à ses voisines. Ancêtre du <IC>ConstraintLayout</IC>.</td></tr>
                        <tr><td><IC>ConstraintLayout</IC></td><td>Chaque vue est positionnée par des contraintes par rapport au parent ou aux autres vues. Combine les possibilités de tous les autres.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <ColoredBox title="La préférence de Google">
                Google recommande le <IC>ConstraintLayout</IC>: les gabarits de projet l'utilisent, l'éditeur graphique d'Android
                Studio (en particulier le mode <em>Blueprint</em>) est conçu pour lui, et Android Studio offre des commandes pour y
                convertir les autres layouts. C'est celui que nous utiliserons dans le cours.
            </ColoredBox>
        </section>

        <section>
            <h2>La hiérarchie de vues</h2>
            <p>
                Une interface se compose d'une vue racine sur laquelle sont disposées d'autres vues, qui peuvent elles-mêmes en
                contenir. Une vue est toujours dessinée devant la vue qui la contient. Par exemple:
            </p>
            <FileExplorer>
                <Folder name="RelativeLayout">
                    <Folder name="LinearLayout">
                        <File name="Button"></File>
                        <File name="Button"></File>
                    </Folder>
                    <Folder name="TableLayout">
                        <Folder name="TableRow">
                            <File name="CheckBox"></File>
                            <File name="CheckBox"></File>
                        </Folder>
                        <Folder name="TableRow">
                            <File name="CheckBox"></File>
                            <File name="CheckBox"></File>
                        </Folder>
                    </Folder>
                </Folder>
            </FileExplorer>
            <p>
                Plus la hiérarchie est profonde, plus Android doit travailler pour calculer l'affichage. Un des avantages du
                <IC> ConstraintLayout</IC> est justement de permettre des interfaces complexes avec une hiérarchie plate, sans
                imbriquer plusieurs layouts. Le panneau <em>Component Tree</em> d'Android Studio affiche la hiérarchie de vues
                de l'écran ouvert.
            </p>
        </section>
    </>
}
