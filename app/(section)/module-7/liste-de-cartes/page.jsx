import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import { DownloadBlock, File as DownloadFile } from "@/components/DownloadBlock";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Projet: une main de cartes à jouer",
    description: "Afficher les cartes pigées dans un ListView avec un ArrayAdapter, en ajouter avec le bouton flottant et en retirer d'un toucher.",
    keywords: ["listview", "arrayadapter", "notifyDataSetChanged", "snackbar", "cartes"],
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

    <ListView
        android:id="@+id/cartesListView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fab"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_margin="16dp"
        android:contentDescription="Piger une carte"
        app:srcCompat="@drawable/ic_add_entry"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const proprietes =
`class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    // Le paquet de 52 cartes duquel on pige
    private val paquet = PaquetDeCartes()

    // La source de données: les cartes dans la main du joueur
    private val mainJoueur = ArrayList<Carte>()

    // L'adaptateur entre la main du joueur et le ListView
    private lateinit var adaptateur: ArrayAdapter<Carte>
    ...
}`;

const oncreate =
`override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    binding = ActivityMainBinding.inflate(layoutInflater)
    setContentView(binding.root)
    // (gardez ici le code setOnApplyWindowInsetsListener généré par le gabarit)

    // Créer l'adaptateur et le relier au ListView
    adaptateur = ArrayAdapter(this, android.R.layout.simple_list_item_1, mainJoueur)
    binding.cartesListView.adapter = adaptateur

    // Piger 5 cartes au départ
    repeat(5) { ajouterCarte() }
}

private fun ajouterCarte(): Carte? {
    val carte = paquet.piger() ?: return null   // null s'il ne reste plus de carte
    mainJoueur.add(carte)
    adaptateur.notifyDataSetChanged()
    binding.cartesListView.smoothScrollToPosition(mainJoueur.size - 1)
    return carte
}`;

const retirer =
`binding.cartesListView.setOnItemClickListener { _, view, position, _ ->
    val carteRetirée = mainJoueur.removeAt(position)
    adaptateur.notifyDataSetChanged()
    Snackbar.make(view, "\${carteRetirée.descriptionAbrégée()} retirée", Snackbar.LENGTH_SHORT)
        .setAnchorView(binding.fab)
        .show()
}`;

const fab =
`binding.fab.setOnClickListener { view ->
    val carte = ajouterCarte()
    if (carte != null) {
        Snackbar.make(view, "Il reste \${paquet.taille()} cartes", Snackbar.LENGTH_LONG)
            .setAnchorView(binding.fab)
            .setAction("Annuler") { annulerDernierAjout() }
            .show()
    }
    else {
        Snackbar.make(view, "Il n'y a plus de cartes", Snackbar.LENGTH_LONG)
            .setAnchorView(binding.fab)
            .show()
    }
}`;

const annuler =
`private fun annulerDernierAjout() {
    if (mainJoueur.isEmpty()) return
    mainJoueur.removeAt(mainJoueur.size - 1)
    adaptateur.notifyDataSetChanged()
}`;

export default function Page() {
    return <>
        <section>
            <h2>L'objectif</h2>
            <p>
                Nous allons simuler la main d'un joueur de cartes. Au démarrage, l'application pige 5 cartes dans un paquet de 52
                et les affiche dans un <IC>ListView</IC>. Le bouton flottant pige une carte de plus, et toucher une carte la
                retire de la main.
            </p>
        </section>

        <section>
            <h2>Préparer le projet</h2>
            <ol>
                <li>Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Cartes</IC> et activez la liaison de vue.</li>
                <li>
                    Téléchargez les fichiers ci-dessous. Collez <IC>Carte.java</IC> et <IC>PaquetDeCartes.java</IC> dans le même
                    dossier que <IC>MainActivity.kt</IC>, et <IC>ic_add_entry.png</IC> dans <IC>res → drawable</IC>.
                </li>
                <li>
                    Dans les deux fichiers Java, remplacez la première ligne <IC>package com.collegelacite.fabsnack;</IC> par le
                    nom de paquet de votre projet. Un projet Kotlin peut sans problème utiliser des classes Java.
                </li>
            </ol>
            <DownloadBlock>
                <DownloadFile path="/fichiers/module-7/Carte.java" />
                <DownloadFile path="/fichiers/module-7/PaquetDeCartes.java" />
                <DownloadFile path="/fichiers/module-7/ic_add_entry.png" />
            </DownloadBlock>
            <p>Prenez le temps de lire les deux classes:</p>
            <ul>
                <li>
                    <IC>Carte</IC> représente une carte: une valeur de 2 à 14 et une famille (pique, cœur, carreau ou trèfle). Sa
                    fonction <IC>toString()</IC> retourne sa description complète, et <IC>descriptionAbrégée()</IC> une version
                    courte avec le symbole de la famille.
                </li>
                <li>
                    <IC>PaquetDeCartes</IC> crée les 52 cartes et les mélange. <IC>piger()</IC> retire la première carte du paquet,
                    ou retourne <IC>null</IC> s'il est vide; <IC>taille()</IC> donne le nombre de cartes restantes.
                </li>
            </ul>
        </section>

        <section>
            <h2>Le layout</h2>
            <p>
                Remplacez le contenu de <IC>activity_main.xml</IC>. Le <IC>ListView</IC> (dans la catégorie <em>Legacy</em> de la
                <em> Palette</em>) occupe tout l'écran grâce à ses dimensions de <IC>0dp</IC> et à ses quatre contraintes.
            </p>
            <CodeBlock language="xml">{layout}</CodeBlock>
        </section>

        <section>
            <h2>Relier les données au ListView</h2>
            <p>Déclarez la source de données et l'adaptateur comme propriétés de l'activité:</p>
            <CodeBlock language="kotlin">{proprietes}</CodeBlock>
            <p>
                Dans <IC>onCreate()</IC>, créez l'adaptateur en lui donnant le contexte (<IC>this</IC>), le layout d'item
                prédéfini et la source de données, puis reliez-le au <IC>ListView</IC>. La fonction <IC>ajouterCarte()</IC> pige
                une carte, l'ajoute à la main et avertit l'adaptateur:
            </p>
            <CodeBlock language="kotlin">{oncreate}</CodeBlock>
            <p>Exécutez l'application: cinq cartes s'affichent.</p>
        </section>

        <section>
            <h2>Retirer une carte d'un toucher</h2>
            <p>
                <IC>setOnItemClickListener</IC> est appelé quand l'utilisateur touche un item. Sa lambda reçoit quatre
                paramètres: le <IC>ListView</IC>, la vue de l'item touché, sa position et son identifiant. On remplace par
                <IC> _</IC> ceux dont on n'a pas besoin.
            </p>
            <CodeBlock language="kotlin">{retirer}</CodeBlock>
        </section>

        <section>
            <h2>Piger avec le bouton flottant</h2>
            <p>
                Le bouton flottant pige une carte et affiche le nombre de cartes restantes dans un Snackbar. Son bouton
                « Annuler » retire la dernière carte ajoutée:
            </p>
            <CodeBlock language="kotlin">{fab}</CodeBlock>
            <CodeBlock language="kotlin">{annuler}</CodeBlock>
            <ColoredBox title="À essayer">
                La carte retirée par « Annuler » ne retourne pas dans le paquet. Ajoutez à <IC>PaquetDeCartes</IC> une fonction
                qui remet une carte dans le paquet, et utilisez-la dans <IC>annulerDernierAjout()</IC>.
            </ColoredBox>
        </section>
    </>
}
