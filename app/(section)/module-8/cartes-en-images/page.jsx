import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

import imgEcran from "@/public/img/module-8/blackjack-ecran.png";
import imgItem from "@/public/img/module-8/item-carte.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Des cartes en images dans un ListView",
    description: "Créer un layout d'item et un adaptateur personnalisé pour afficher des images de cartes à jouer dans un ListView.",
    keywords: ["listview", "adaptateur personnalisé", "getView", "imageview", "cartes"],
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
    android:background="#4E6A54"
    tools:context=".MainActivity">

    <ListView
        android:id="@+id/listView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:layout_marginBottom="16dp"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toTopOf="@id/parieurTextView"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <TextView
        android:id="@+id/parieurTextView"
        android:layout_width="140dp"
        android:layout_height="wrap_content"
        android:layout_marginStart="16dp"
        android:layout_marginBottom="16dp"
        android:text="0"
        android:textAlignment="textEnd"
        android:textColor="@color/white"
        android:textSize="96sp"
        app:layout_constraintBottom_toTopOf="@id/dealButton"
        app:layout_constraintStart_toStartOf="parent" />

    <TextView
        android:id="@+id/maisonTextView"
        android:layout_width="140dp"
        android:layout_height="wrap_content"
        android:layout_marginEnd="16dp"
        android:layout_marginBottom="16dp"
        android:text="0"
        android:textAlignment="textStart"
        android:textColor="@color/white"
        android:textSize="96sp"
        app:layout_constraintBottom_toTopOf="@id/stayButton"
        app:layout_constraintEnd_toEndOf="parent" />

    <Button
        android:id="@+id/dealButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"
        android:backgroundTint="#FFFF00"
        android:text="Deal"
        android:textColor="#000000"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toStartOf="@id/hitButton" />

    <Button
        android:id="@+id/hitButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:backgroundTint="#FFFF00"
        android:text="Hit"
        android:textColor="#000000"
        app:layout_constraintBaseline_toBaselineOf="@id/dealButton"
        app:layout_constraintStart_toEndOf="@id/dealButton"
        app:layout_constraintEnd_toStartOf="@id/stayButton" />

    <Button
        android:id="@+id/stayButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:backgroundTint="#FFFF00"
        android:text="Stay"
        android:textColor="#000000"
        app:layout_constraintBaseline_toBaselineOf="@id/dealButton"
        app:layout_constraintStart_toEndOf="@id/hitButton"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const item =
`<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="wrap_content">

    <ImageView
        android:id="@+id/imageView"
        android:layout_width="120dp"
        android:layout_height="180dp"
        android:layout_marginTop="8dp"
        android:layout_marginBottom="8dp"
        app:srcCompat="@drawable/carreau_10"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const adaptateur =
`import android.app.Activity
import android.view.View
import android.view.ViewGroup
import android.widget.ArrayAdapter
import android.widget.ImageView

class AdaptateurDeCartes(
    private val context: Activity,
    private val cartes: ArrayList<Carte>
) : ArrayAdapter<Carte>(context, R.layout.carte_listview, cartes) {

    override fun getView(position: Int, convertView: View?, parent: ViewGroup): View {
        // Réutiliser la vue d'un item sorti de l'écran, sinon en créer une
        val vue = convertView
            ?: context.layoutInflater.inflate(R.layout.carte_listview, parent, false)

        val carte = cartes[position]
        val imageView = vue.findViewById<ImageView>(R.id.imageView)
        carte.intoImageView(imageView, context)
        imageView.contentDescription = carte.descriptionTextuelle

        return vue
    }
}`;

const activite =
`class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    // Source de données: le paquet et les cartes en main
    private lateinit var paquet: PaquetDeCartes
    private val cartesEnMain = ArrayList<Carte>()

    // Adaptateur personnalisé
    private lateinit var adaptateur: AdaptateurDeCartes

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        // (gardez ici le code setOnApplyWindowInsetsListener généré par le gabarit)

        paquet = PaquetDeCartes()

        adaptateur = AdaptateurDeCartes(this, cartesEnMain)
        binding.listView.adapter = adaptateur

        binding.hitButton.setOnClickListener {
            val carte = paquet.piger()
            if (carte != null) {
                cartesEnMain.add(carte)
                adaptateur.notifyDataSetChanged()
                binding.listView.setSelection(adaptateur.count - 1)
            }
        }
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>L'objectif</h2>
            <p>
                Au module 7, le <IC>ListView</IC> affichait les cartes sous forme de texte, avec l'adaptateur prédéfini
                <IC> ArrayAdapter</IC>. Cette fois, nous allons afficher l'<strong>image</strong> de chaque carte. Pour cela, il faut
                deux choses:
            </p>
            <ul>
                <li>un <strong>layout d'item</strong>, qui décrit l'apparence d'une seule ligne de la liste;</li>
                <li>un <strong>adaptateur personnalisé</strong>, qui remplit ce layout pour chaque carte.</li>
            </ul>
            <p>
                Le projet servira ensuite de base à une partie de blackjack (le jeu du 21), programmée dans la page suivante.
                Les évaluations formatives des modules 9 et 10 poursuivent ces exercices avec une liste de pokémons.
            </p>
        </section>

        <section>
            <h2>Préparer le projet</h2>
            <ol>
                <li>Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Blackjack</IC> et activez la liaison de vue.</li>
                <li>
                    Téléchargez les fichiers ci-dessous. Collez <IC>Carte.kt</IC> et <IC>PaquetDeCartes.kt</IC> dans le dossier de
                    votre activité et corrigez leur ligne <IC>package</IC>. Décompressez <IC>cartes.zip</IC> et collez les 52 images
                    dans <IC>res → drawable</IC>.
                </li>
            </ol>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-8/Carte.kt" />
                <DownloadFile path="/fichiers/module-8/PaquetDeCartes.kt" />
                <DownloadFile path="/fichiers/module-8/cartes.zip" />
            </DownloadBlock>
            <p>
                Ces deux classes sont les versions Kotlin de celles du module 7. Remarquez les différences: la description abrégée
                et la taille du paquet sont maintenant des <strong>propriétés</strong> (<IC>carte.descriptionAbrégée</IC>,
                <IC> paquet.taille</IC>), et la carte connaît le nom de son image (<IC>nomImage</IC>, par exemple
                <IC> coeur_12</IC>). Sa fonction <IC>intoImageView()</IC> place cette image dans un <IC>ImageView</IC>.
            </p>
        </section>

        <section>
            <h2>Le layout de l'activité</h2>
            <p>
                L'écran contient trois boutons au bas (« Deal », « Hit » et « Stay »), deux grands <IC>TextView</IC> pour le
                pointage du parieur et de la maison, et un <IC>ListView</IC> qui occupe le reste. Le fond vert rappelle le tapis
                d'une table de casino.
            </p>
            <Image src={imgEcran} alt="Écran du blackjack: liste de cartes, deux pointages et les boutons Deal, Hit et Stay" />
            <CodeBlock language="xml">{layout}</CodeBlock>
        </section>

        <section>
            <h2>Le layout d'item</h2>
            <p>Créez dans <IC>res → layout</IC> un fichier nommé <IC>carte_listview.xml</IC>, qui ne contient qu'un <IC>ImageView</IC>:</p>
            <Image src={imgItem} alt="Aperçu du layout d'item avec une carte, le dix de carreau" />
            <CodeBlock language="xml">{item}</CodeBlock>
        </section>

        <section>
            <h2>L'adaptateur personnalisé</h2>
            <p>
                Créez une classe <IC>AdaptateurDeCartes</IC> qui hérite d'<IC>ArrayAdapter&lt;Carte&gt;</IC>, la classe utilisée au
                module 7. Le <IC>ListView</IC> appelle sa fonction <IC>getView()</IC> pour obtenir la vue de chaque item:
            </p>
            <CodeBlock language="kotlin">{adaptateur}</CodeBlock>
            <p>
                Le paramètre <IC>convertView</IC> contient une ancienne vue d'item qui n'est plus visible. La réutiliser, plutôt que
                d'en créer une nouvelle à chaque appel, rend le défilement plus fluide.
            </p>
        </section>

        <section>
            <h2>Relier le tout</h2>
            <p>
                Dans l'activité, on crée le paquet, l'adaptateur relié aux cartes en main, et on programme le bouton « Hit » pour
                piger une carte:
            </p>
            <CodeBlock language="kotlin">{activite}</CodeBlock>
            <p>
                <IC>setSelection()</IC> fait défiler la liste jusqu'à la dernière carte ajoutée. Exécutez l'application et touchez
                « Hit » plusieurs fois.
            </p>
            <ColoredBox title="onClick ou écouteur?">
                Le tutoriel en classe peut utiliser l'attribut <IC>onClick</IC> des boutons (<IC>android:onClick="hitOnClick"</IC>).
                Les écouteurs, vus au module 5, font la même chose et sont la méthode recommandée.
            </ColoredBox>
        </section>
    </>
}
