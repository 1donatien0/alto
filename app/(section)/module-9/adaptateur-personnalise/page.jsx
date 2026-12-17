import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { FileExplorer, Folder, File } from "@/components/FileExplorer";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Un ListView personnalisé: la liste de pokémons",
    description: "Créer un layout d'item et un adaptateur personnalisé pour afficher une image et plusieurs lignes de texte dans chaque item d'un ListView.",
    keywords: ["listview", "adaptateur personnalisé", "getView", "layout d'item", "json", "assets"],
    group: "notes"
}

const main =
`<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <ListView
        android:id="@+id/listView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const item =
`<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:padding="8dp">

    <ImageView
        android:id="@+id/imageView"
        android:layout_width="120dp"
        android:layout_height="120dp"
        tools:srcCompat="@tools:sample/avatars"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent" />

    <TextView
        android:id="@+id/nomTextView"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:textSize="24sp"
        tools:text="Nom"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toEndOf="@id/imageView"
        app:layout_constraintEnd_toEndOf="parent" />

    <TextView
        android:id="@+id/typeTextView"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:textSize="18sp"
        tools:text="Type"
        app:layout_constraintTop_toBottomOf="@id/nomTextView"
        app:layout_constraintStart_toEndOf="@id/imageView"
        app:layout_constraintEnd_toEndOf="parent" />

    <TextView
        android:id="@+id/descTextView"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginStart="8dp"
        android:textSize="16sp"
        android:textStyle="italic"
        tools:text="Description"
        app:layout_constraintTop_toBottomOf="@id/typeTextView"
        app:layout_constraintStart_toEndOf="@id/imageView"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const adaptateur =
`import android.app.Activity
import android.view.View
import android.view.ViewGroup
import android.widget.ArrayAdapter
import android.widget.ImageView
import android.widget.TextView

class AdaptateurDePokemon(
    private val context: Activity,
    private val pokemons: ArrayList<Pokemon>
) : ArrayAdapter<Pokemon>(context, R.layout.item_list_pokemon, pokemons) {

    override fun getView(position: Int, convertView: View?, parent: ViewGroup): View {
        // Réutiliser la vue d'un item sorti de l'écran, sinon en créer une
        val vue = convertView
            ?: context.layoutInflater.inflate(R.layout.item_list_pokemon, parent, false)

        val pokemon = pokemons[position]

        val imageView = vue.findViewById<ImageView>(R.id.imageView)
        pokemon.intoImageView(imageView)
        imageView.contentDescription = pokemon.nomFrançais

        vue.findViewById<TextView>(R.id.nomTextView).text = pokemon.nomFrançais
        vue.findViewById<TextView>(R.id.typeTextView).text = pokemon.type
        vue.findViewById<TextView>(R.id.descTextView).text = pokemon.description

        return vue
    }
}`;

const activite =
`class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    // Source de données
    private lateinit var listeDePokemons: ArrayList<Pokemon>

    // Adaptateur
    private lateinit var adaptateur: AdaptateurDePokemon

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        // (gardez ici le code setOnApplyWindowInsetsListener généré par le gabarit)

        listeDePokemons = Pokemon.lireDonnées(this)
        adaptateur = AdaptateurDePokemon(this, listeDePokemons)
        binding.listView.adapter = adaptateur
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>L'objectif</h2>
            <p>
                Au module 8, chaque item du <IC>ListView</IC> n'affichait qu'une image de carte. Dans ce module, nous allons
                afficher une liste de pokémons où chaque item contient une image, un nom, un type et une description. Pour cela,
                il faut deux choses: un <strong>layout d'item</strong> sur mesure et un <strong>adaptateur personnalisé</strong>
                qui sait le remplir.
            </p>
        </section>

        <section>
            <h2>Préparer le projet</h2>
            <ol>
                <li>Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Pokemon</IC> et activez la liaison de vue.</li>
                <li>Téléchargez les trois fichiers ci-dessous.</li>
                <li>Collez <IC>Pokemon.java</IC> dans le même dossier que <IC>MainActivity.kt</IC>, et corrigez sa ligne <IC>package</IC>.</li>
                <li>Décompressez <IC>Pokemon_distribue.zip</IC> et collez toutes les images de son dossier <IC>pokemons</IC> dans <IC>res → drawable</IC>.</li>
                <li>
                    Créez le dossier des <em>assets</em>: clic droit sur <IC>app</IC>, puis <em>New → Folder → Assets Folder</em>.
                    Collez-y le fichier <IC>pokemon.json</IC>.
                </li>
            </ol>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-9/Pokemon.java" />
                <DownloadFile path="/fichiers/module-9/pokemon.json" />
                <DownloadFile path="/fichiers/module-9/Pokemon_distribue.zip" />
            </DownloadBlock>
            <FileExplorer>
                <Folder name="app">
                    <Folder name="assets">
                        <File name="pokemon.json"></File>
                    </Folder>
                    <Folder name="kotlin+java">
                        <Folder name="(votre paquet)">
                            <File name="AdaptateurDePokemon.kt"></File>
                            <File name="MainActivity.kt"></File>
                            <File name="Pokemon.java"></File>
                        </Folder>
                    </Folder>
                    <Folder name="res">
                        <Folder name="drawable">
                            <File name="pokemon_001.png"></File>
                            <File name="..."></File>
                        </Folder>
                        <Folder name="layout">
                            <File name="activity_main.xml"></File>
                            <File name="item_list_pokemon.xml"></File>
                        </Folder>
                    </Folder>
                </Folder>
            </FileExplorer>
            <p>
                Le dossier <IC>assets</IC> contient des fichiers bruts livrés avec l'application. La fonction
                <IC> Pokemon.lireDonnées()</IC> lit <IC>pokemon.json</IC> et retourne une <IC>ArrayList&lt;Pokemon&gt;</IC>.
                La fonction <IC>intoImageView()</IC> d'un pokémon place son image dans un <IC>ImageView</IC>.
            </p>
        </section>

        <section>
            <h2>Le layout de l'activité</h2>
            <p>Un simple <IC>ListView</IC> qui occupe tout l'écran:</p>
            <CodeBlock language="xml">{main}</CodeBlock>
        </section>

        <section>
            <h2>Le layout d'item</h2>
            <p>
                Créez dans <IC>res → layout</IC> un nouveau fichier nommé <IC>item_list_pokemon.xml</IC>. Il décrit
                l'apparence d'<strong>un seul</strong> item de la liste. Remarquez la hauteur de la racine:
                <IC> wrap_content</IC>, pour que chaque item ne prenne que la place nécessaire.
            </p>
            <CodeBlock language="xml">{item}</CodeBlock>
        </section>

        <section>
            <h2>L'adaptateur personnalisé</h2>
            <p>
                Créez une classe Kotlin <IC>AdaptateurDePokemon</IC> qui hérite d'<IC>ArrayAdapter&lt;Pokemon&gt;</IC>. Le
                travail se fait dans <IC>getView()</IC>, que le <IC>ListView</IC> appelle pour obtenir la vue de l'item à la
                position demandée:
            </p>
            <CodeBlock language="kotlin">{adaptateur}</CodeBlock>
            <p>
                Le paramètre <IC>convertView</IC> contient une ancienne vue d'item qui n'est plus visible. La réutiliser plutôt
                que d'en créer une nouvelle à chaque appel rend le défilement beaucoup plus fluide: c'est le principe du
                <em> recyclage</em> des vues, poussé encore plus loin par le <IC>RecyclerView</IC>.
            </p>
            <p>
                Kotlin donne accès aux accesseurs Java comme à des propriétés: <IC>pokemon.nomFrançais</IC> appelle
                <IC> getNomFrançais()</IC>.
            </p>
        </section>

        <section>
            <h2>Relier le tout</h2>
            <p>Dans l'activité, on lit les données, on crée l'adaptateur et on le relie au <IC>ListView</IC>:</p>
            <CodeBlock language="kotlin">{activite}</CodeBlock>
            <p>Exécutez l'application: la liste des pokémons s'affiche, chacun avec son image.</p>
            <ColoredBox title="À essayer">
                Installez un <IC>setOnItemClickListener</IC> sur le <IC>ListView</IC> qui affiche dans un Toast le nom du pokémon
                touché. C'est le point de départ du module 10.
            </ColoredBox>
        </section>
    </>
}
