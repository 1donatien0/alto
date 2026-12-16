import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgDrawable from "@/public/img/module-4/dossier-drawable.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Exemple complet: une fiche produit",
    description: "Construction pas à pas d'un écran avec un titre, une image et trois boutons positionnés avec des contraintes et une chaîne.",
    keywords: ["constraintlayout", "imageview", "drawable", "chaîne", "exemple"],
    group: "notes"
}

const layout =
`<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <TextView
        android:id="@+id/titreTextView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="24dp"
        android:text="Samsung Galaxy S8"
        android:textAlignment="center"
        android:textSize="24sp"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <ImageView
        android:id="@+id/produitImageView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:contentDescription="Photo du téléphone"
        android:scaleType="fitCenter"
        app:srcCompat="@drawable/galaxy"
        app:layout_constraintTop_toBottomOf="@id/titreTextView"
        app:layout_constraintBottom_toTopOf="@id/prixButton"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <Button
        android:id="@+id/acheterButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="8dp"
        android:text="Acheter"
        app:layout_constraintHorizontal_chainStyle="spread"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toStartOf="@id/prixButton" />

    <Button
        android:id="@+id/prixButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Prix"
        app:layout_constraintBaseline_toBaselineOf="@id/acheterButton"
        app:layout_constraintStart_toEndOf="@id/acheterButton"
        app:layout_constraintEnd_toStartOf="@id/detailsButton" />

    <Button
        android:id="@+id/detailsButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Détails"
        app:layout_constraintBaseline_toBaselineOf="@id/acheterButton"
        app:layout_constraintStart_toEndOf="@id/prixButton"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

export default function Page() {
    return <>
        <section>
            <h2>L'objectif</h2>
            <p>
                Nous allons reproduire l'application du chapitre 28 du livre de référence: une fiche produit composée d'un titre en
                haut, d'une grande image au centre et de trois boutons (« Acheter », « Prix » et « Détails ») en bas. L'écran
                doit rester correct en mode portrait comme en mode paysage.
            </p>
            <p>
                Partez du projet <IC>Layouts</IC>: supprimez tous ses widgets et gardez <strong>Autoconnect désactivé</strong>.
            </p>
        </section>

        <section>
            <h2>Ajouter une image au projet</h2>
            <p>
                Téléchargez l'image <IC>galaxy.jpg</IC> fournie sur eCité. Les images s'ajoutent à un projet par
                <strong> copier-coller</strong>, pas par glisser-déposer: copiez le fichier, puis collez-le sur le dossier
                <IC> app → res → drawable</IC>. Choisissez bien le dossier <IC>drawable</IC> et non <IC>drawable-v24</IC>, et
                gardez le même nom de fichier.
            </p>
            <Image src={imgDrawable} alt="Fenêtre de choix du dossier de destination avec le dossier drawable sélectionné" />
            <ColoredBox title="Noms de ressources">
                Le nom d'un fichier de ressource devient un identifiant Kotlin (<IC>R.drawable.galaxy</IC>). Il ne doit contenir
                que des minuscules, des chiffres et des traits de soulignement: pas d'espace, de tiret ni d'accent.
            </ColoredBox>
        </section>

        <section>
            <h2>Construire l'écran</h2>
            <ol>
                <li>
                    Déposez un <IC>ImageView</IC> au centre et choisissez <IC>galaxy</IC> comme image. Essayez les différentes
                    valeurs de son attribut <IC>scaleType</IC>, puis gardez <IC>fitCenter</IC>, qui affiche l'image en entier
                    sans la déformer.
                </li>
                <li>
                    Déposez un <IC>TextView</IC> au-dessus de l'image avec <IC>textAlignment</IC> = <IC>center</IC>,
                    <IC> textSize</IC> = <IC>24sp</IC> et le texte « Samsung Galaxy S8 ».
                </li>
                <li>Déposez trois <IC>Button</IC> côte à côte au bas de l'écran.</li>
                <li>Exécutez l'application et faites pivoter l'appareil: sans contraintes, l'écran est inutilisable.</li>
            </ol>
        </section>

        <section>
            <h2>Ajouter les contraintes</h2>
            <ol>
                <li><strong>Le titre</strong>: deux contraintes latérales vers le parent (biais de 50 %) et une contrainte vers le haut, à <IC>24dp</IC>.</li>
                <li>
                    <strong>L'image</strong>: une contrainte vers le bas du titre, une vers le haut du bouton du milieu et deux
                    contraintes latérales vers le parent. Donnez-lui une hauteur et une largeur de <IC>0dp</IC>
                    (<em>match_constraint</em>) pour qu'elle occupe tout l'espace disponible sans chevaucher les autres widgets.
                </li>
                <li>
                    <strong>Les boutons</strong>: sélectionnez les trois et créez une chaîne horizontale
                    (<em>Chains → Create Horizontal Chain</em>), puis alignez-les avec <em>Align → Vertical Centers</em>.
                    Repérez dans le XML le bouton qui sert de référence verticale (normalement « Acheter ») et ajoutez-lui une
                    contrainte vers le bas du parent, à <IC>8dp</IC>.
                </li>
            </ol>
            <p>Voici le layout complet. Les deux derniers boutons sont alignés sur la ligne de base du premier:</p>
            <CodeBlock language="xml">{layout}</CodeBlock>
            <p>
                Affichez l'écran dans les deux orientations pour vérifier le résultat. Essayez ensuite les styles de chaîne
                <IC> spread</IC>, <IC>spread_inside</IC> et <IC>packed</IC> sur le bouton « Acheter ».
            </p>
            <ColoredBox title="Accessibilité">
                L'attribut <IC>contentDescription</IC> d'un <IC>ImageView</IC> décrit l'image aux personnes qui utilisent un
                lecteur d'écran. Donnez-en un à toutes les images qui transmettent une information.
            </ColoredBox>
        </section>
    </>
}
