import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les intentions explicites",
    description: "Ajouter une deuxième activité, l'ouvrir avec une intention explicite, lui transmettre des données et gérer le bouton Retour.",
    keywords: ["intent", "intention", "explicite", "putExtra", "webview", "activité"],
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
    tools:context=".WikiActivity">

    <WebView
        android:id="@+id/webView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toTopOf="@id/retournerButton"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <Button
        android:id="@+id/retournerButton"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_margin="8dp"
        android:text="Retourner"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>`;

const manifeste =
`<manifest xmlns:android="http://schemas.android.com/apk/res/android" ...>

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:label="Pokémons"
        ... >
        <activity
            android:name=".WikiActivity"
            android:exported="false" />
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`;

const ouvrir =
`binding.listView.setOnItemClickListener { _, _, position, _ ->
    val pokemon = listeDePokemons[position]
    val intention = Intent(this, WikiActivity::class.java)
    intention.putExtra("url", pokemon.wikiUrl)
    intention.putExtra("nom", pokemon.nomFrançais)
    startActivity(intention)
}`;

const wiki =
`import android.os.Bundle
import android.webkit.WebViewClient
import androidx.activity.addCallback
import androidx.appcompat.app.AppCompatActivity

class WikiActivity : AppCompatActivity() {

    private lateinit var binding: ActivityWikiBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityWikiBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Récupérer les données transmises par l'intention
        val url = intent.getStringExtra("url") ?: return finish()
        val nom = intent.getStringExtra("nom")
        if (nom != null)
            title = nom

        // Afficher la page dans le WebView
        binding.webView.webViewClient = WebViewClient()
        binding.webView.loadUrl(url)

        // Le bouton Retourner ferme l'activité
        binding.retournerButton.setOnClickListener {
            finish()
        }

        // Le bouton Retour de l'appareil revient d'abord à la page précédente du WebView
        onBackPressedDispatcher.addCallback(this) {
            if (binding.webView.canGoBack())
                binding.webView.goBack()
            else
                finish()
        }
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>Garder l'utilisateur dans l'application</h2>
            <p>
                Plutôt que d'envoyer l'utilisateur vers le navigateur, nous allons afficher le wiki du pokémon dans une deuxième
                activité de notre application, à l'aide d'un <IC>WebView</IC>: un widget qui affiche une page web. Cette activité
                sera ouverte avec une <strong>intention explicite</strong>.
            </p>
        </section>

        <section>
            <h2>Ajouter une activité</h2>
            <ol>
                <li>
                    Faites un clic droit sur <IC>app</IC>, puis <em>New → Activity → Empty Views Activity</em>. Nommez-la
                    <IC> WikiActivity</IC> et vérifiez le nom de paquet.
                </li>
                <li>Android Studio crée la classe <IC>WikiActivity.kt</IC> et son layout <IC>activity_wiki.xml</IC>. Remplacez ce layout:</li>
            </ol>
            <CodeBlock language="xml">{layout}</CodeBlock>
            <p>
                Toute activité doit être déclarée dans le manifeste (<IC>AndroidManifest.xml</IC>), ce qu'Android Studio a fait
                pour vous. Il faut aussi y ajouter la permission d'accéder à Internet: sans elle, le <IC>WebView</IC> ne peut
                rien afficher. Profitez-en pour donner le titre « Pokémons » à l'application:
            </p>
            <CodeBlock language="xml">{manifeste}</CodeBlock>
        </section>

        <section>
            <h2>Ouvrir l'activité et lui transmettre des données</h2>
            <p>
                Une intention explicite nomme la classe de l'activité à ouvrir. Avec <IC>putExtra()</IC>, on y ajoute des paires
                clé-valeur que l'activité ouverte pourra lire, ici l'adresse du wiki et le nom du pokémon:
            </p>
            <CodeBlock language="kotlin">{ouvrir}</CodeBlock>
        </section>

        <section>
            <h2>L'activité WikiActivity</h2>
            <p>
                Dans <IC>WikiActivity</IC>, la propriété <IC>intent</IC> donne accès à l'intention qui a ouvert l'activité. On y
                lit les données, on affiche le nom du pokémon comme titre et on charge la page:
            </p>
            <CodeBlock language="kotlin">{wiki}</CodeBlock>
            <ul>
                <li>
                    Le <IC>WebViewClient</IC> fait en sorte que les liens touchés dans la page s'ouvrent dans le
                    <IC> WebView</IC> plutôt que dans le navigateur.
                </li>
                <li><IC>finish()</IC> ferme l'activité: Android revient alors à l'activité précédente, <IC>MainActivity</IC>.</li>
                <li>
                    Par défaut, le bouton Retour de l'appareil ferme l'activité, même si l'utilisateur a navigué dans plusieurs
                    pages. Le rappel enregistré dans <IC>onBackPressedDispatcher</IC> le fait plutôt revenir à la page
                    précédente du <IC>WebView</IC>.
                </li>
            </ul>
            <ColoredBox title="Afficher le titre">
                Pour que le titre s'affiche, l'activité doit avoir une barre d'application: retirez <IC>.NoActionBar</IC> du
                thème, comme au module 6.
            </ColoredBox>
        </section>
    </>
}
