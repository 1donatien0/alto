import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgAutoconnect from "@/public/img/module-2/autoconnect.png";
import imgLogcat from "@/public/img/module-2/logcat.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Observer le cycle de vie avec Logcat",
    description: "Création du projet TransitionsEtats et journalisation des appels aux fonctions du cycle de vie dans Logcat.",
    keywords: ["logcat", "log", "journalisation", "cycle de vie"],
    group: "notes"
}

const code =
`package com.collegelacite.transitionsetats

import android.os.Bundle
import android.util.Log
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    private val TAG = "TransitionsEtatsTAG"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        Log.i(TAG, "onCreate a été invoquée")
    }

    override fun onStart() {
        super.onStart()
        Log.i(TAG, "onStart a été invoquée")
    }

    override fun onResume() {
        super.onResume()
        Log.i(TAG, "onResume a été invoquée")
    }

    override fun onPause() {
        super.onPause()
        Log.i(TAG, "onPause a été invoquée")
    }

    override fun onStop() {
        super.onStop()
        Log.i(TAG, "onStop a été invoquée")
    }

    override fun onRestart() {
        super.onRestart()
        Log.i(TAG, "onRestart a été invoquée")
    }

    override fun onDestroy() {
        super.onDestroy()
        Log.i(TAG, "onDestroy a été invoquée")
    }
}`;

export default function Page() {
    return <>
        <section>
            <h2>Créer le projet</h2>
            <p>
                Créez un nouveau projet <strong>Empty Views Activity</strong> nommé <IC>TransitionsEtats</IC>, en Kotlin, avec
                l'API 26 comme SDK minimal. Si un autre projet est déjà ouvert, fermez-le d'abord avec <em>File → Close Project</em>.
            </p>
            <p>
                Ouvrez <IC>activity_main.xml</IC> et vérifiez que l'option <strong>Autoconnect</strong> (l'icône en forme
                d'aimant) est activée dans la barre d'outils du <em>Designer</em>. Elle crée automatiquement les contraintes de
                position lorsqu'on dépose un widget.
            </p>
            <Image src={imgAutoconnect} alt="Barre d'outils du Designer avec l'option Autoconnect" />
            <ol>
                <li>Supprimez le <IC>TextView</IC> « Hello World! ».</li>
                <li>Déposez un <em>Plain Text</em> (un <IC>EditText</IC>) au centre de l'écran à l'aide des lignes guides.</li>
                <li>Dans ses attributs, vérifiez que <IC>inputType</IC> vaut <IC>text</IC>. Cet attribut contrôle le type de caractères accepté.</li>
                <li>Donnez-lui une largeur (<IC>layout_width</IC>) de <IC>200dp</IC>.</li>
                <li>Effacez son attribut <IC>text</IC> et entrez « Nom » dans son attribut <IC>hint</IC>, le texte d'aide affiché lorsque le champ est vide.</li>
            </ol>
        </section>

        <section>
            <h2>Journaliser les appels</h2>
            <p>
                Ouvrez <IC>MainActivity.kt</IC>. La classe <IC>MainActivity</IC> hérite d'<IC>AppCompatActivity</IC> et ne
                redéfinit pour l'instant qu'une seule fonction du cycle de vie: <IC>onCreate()</IC>. Ajoutez les autres
                fonctions et faites-leur écrire un message dans le journal du système avec <IC>Log.i()</IC>:
            </p>
            <CodeBlock language="kotlin">{code}</CodeBlock>
            <p>
                Chaque redéfinition doit d'abord appeler la version de la classe parente avec <IC>super</IC>, sinon
                l'application plantera. La constante <IC>TAG</IC> sert d'étiquette à nos messages pour pouvoir les retrouver
                facilement.
            </p>
        </section>

        <section>
            <h2>Lire le journal dans Logcat</h2>
            <p>
                Exécutez l'application puis ouvrez le panneau <strong>Logcat</strong> au bas d'Android Studio. Le journal
                contient énormément de messages du système. Pour n'afficher que les nôtres, tapez <IC>tag:TransitionsEtatsTAG</IC>
                dans le champ de filtre.
            </p>
            <Image src={imgLogcat} alt="Le panneau Logcat filtré sur les messages de l'application" />
            <p>Faites ensuite les expériences suivantes en observant les messages qui apparaissent:</p>
            <ol>
                <li>Appuyez sur le bouton d'accueil de l'émulateur, puis revenez dans l'application.</li>
                <li>Faites pivoter l'appareil avec le bouton de rotation de l'émulateur.</li>
            </ol>
            <p>
                Lors de la rotation, vous verrez l'activité être détruite puis recréée. Pourtant, si vous aviez écrit un nom dans
                le champ, il est toujours là! C'est parce que l'<IC>EditText</IC> possède l'attribut <IC>saveEnabled</IC>, qui
                vaut <IC>true</IC> par défaut et lui permet de conserver son contenu. Changez cet attribut à <IC>false</IC>,
                relancez l'application et refaites la rotation: le texte est maintenant perdu.
            </p>
            <ColoredBox title="À retenir">
                Ce ne sont pas tous les widgets qui conservent leur état d'eux-mêmes. Pour les autres, ou pour les variables de
                notre code, il faut sauvegarder l'état par programmation.
            </ColoredBox>
        </section>
    </>
}
