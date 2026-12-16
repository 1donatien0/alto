import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "La liaison de vue (view binding)",
    description: "Activer la liaison de vue dans Gradle et remplacer findViewById par la classe de liaison générée.",
    keywords: ["view binding", "liaison de vue", "gradle", "findViewById"],
    group: "notes"
}

const gradle =
`android {
    ...
    buildFeatures {
        viewBinding = true
    }
}`;

const code =
`import android.os.Bundle
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.collegelacite.evenements.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        ViewCompat.setOnApplyWindowInsetsListener(binding.main) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        binding.pressezMoiButton.setOnClickListener {
            afficherMessage("Bouton pressé")
        }
        binding.pressezMoiButton.setOnLongClickListener {
            afficherMessage("Bouton pressé longuement")
            true
        }
        binding.main.setOnClickListener {
            afficherMessage("Fond d'écran pressé")
        }
    }

    private fun afficherMessage(message: String) {
        binding.messageTextView.text = message
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>Pourquoi la liaison de vue?</h2>
            <p>
                Appeler <IC>findViewById()</IC> pour chaque widget est répétitif, et une erreur de type ou d'identifiant ne se
                voit qu'à l'exécution. La <strong>liaison de vue</strong> (<em>view binding</em>) règle ces deux problèmes:
                pour chaque layout, Android Studio génère une classe qui contient une propriété par widget ayant un
                identifiant, déjà du bon type.
            </p>
            <p>
                Le nom de la classe générée dérive du nom du layout: <IC>activity_main.xml</IC> donne
                <IC> ActivityMainBinding</IC>, et le widget <IC>messageTextView</IC> devient la propriété
                <IC> binding.messageTextView</IC>.
            </p>
        </section>

        <section>
            <h2>Activer la liaison de vue</h2>
            <p>
                Le gabarit <em>Empty Views Activity</em> n'active pas la liaison de vue: il faut le faire dans chaque nouveau
                projet. Ouvrez le fichier <IC>build.gradle.kts (Module :app)</IC>, sous <em>Gradle Scripts</em>, et ajoutez le
                bloc <IC>buildFeatures</IC> dans la section <IC>android</IC>:
            </p>
            <CodeBlock language="gradle">{gradle}</CodeBlock>
            <p>
                Cliquez ensuite sur <em>Sync Now</em>, en haut de l'éditeur, puis recompilez le projet
                (<em>Build → Make Project</em>) pour générer les classes de liaison.
            </p>
        </section>

        <section>
            <h2>Utiliser la classe de liaison</h2>
            <p>
                Dans l'activité, on déclare une propriété <IC>binding</IC>, on la crée avec <IC>inflate()</IC>, puis on
                passe sa racine à <IC>setContentView()</IC> à la place de <IC>R.layout.activity_main</IC>. Tous les
                <IC> findViewById()</IC> disparaissent:
            </p>
            <CodeBlock language="kotlin">{code}</CodeBlock>
            <p>
                Adaptez la ligne <IC>import ...databinding.ActivityMainBinding</IC> au nom de paquet de votre projet: Android
                Studio la propose automatiquement. Exécutez l'application: elle fonctionne comme avant.
            </p>
            <ColoredBox title="À retenir">
                <ul>
                    <li>
                        <IC>lateinit</IC> indique que la propriété sera initialisée plus tard (ici dans <IC>onCreate()</IC>), ce qui
                        évite de la déclarer optionnelle.
                    </li>
                    <li>
                        Les lignes <IC>enableEdgeToEdge()</IC> et <IC>setOnApplyWindowInsetsListener</IC> sont générées par le
                        gabarit: elles empêchent le contenu de passer sous les barres du système. Gardez-les.
                    </li>
                    <li>Le livre de référence utilise la liaison de vue partout: nous l'utiliserons nous aussi jusqu'à la fin de la session.</li>
                </ul>
            </ColoredBox>
        </section>
    </>
}
