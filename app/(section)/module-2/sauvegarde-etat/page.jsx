import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Sauvegarde et restauration de l'état",
    description: "Utiliser onSaveInstanceState et onRestoreInstanceState avec un Bundle pour conserver l'état d'une activité lors d'une rotation.",
    keywords: ["bundle", "onSaveInstanceState", "onRestoreInstanceState", "état", "rotation"],
    group: "notes"
}

const codeLog =
`override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    Log.i(TAG, "onSaveInstanceState a été invoquée")
}

override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    Log.i(TAG, "onRestoreInstanceState a été invoquée")
}`;

const codeEtat =
`import android.widget.EditText

// ...

override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    Log.i(TAG, "onSaveInstanceState a été invoquée")

    val textBox: EditText = findViewById(R.id.editTextText)
    outState.putCharSequence("savedText", textBox.text)
}

override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    Log.i(TAG, "onRestoreInstanceState a été invoquée")

    val textBox: EditText = findViewById(R.id.editTextText)
    val userText = savedInstanceState.getCharSequence("savedText")
    textBox.setText(userText)
}`;

export default function Page() {
    return <>
        <section>
            <h2>Deux fonctions de plus</h2>
            <p>
                Avant de détruire une activité à cause d'un changement de configuration, Android appelle
                <IC>onSaveInstanceState()</IC>. Lorsqu'il la recrée, il appelle <IC>onRestoreInstanceState()</IC>
                (après <IC>onStart()</IC>). Ajoutez ces deux fonctions au projet <IC>TransitionsEtats</IC>:
            </p>
            <CodeBlock language="kotlin">{codeLog}</CodeBlock>
            <p>Exécutez l'application et faites une rotation pour voir à quel moment ces fonctions sont appelées.</p>
        </section>

        <section>
            <h2>Le Bundle</h2>
            <p>
                Les deux fonctions reçoivent un objet <IC>Bundle</IC>. Un <IC>Bundle</IC> est un ensemble de paires
                clé-valeur: la clé est une chaîne de caractères et la valeur peut être d'un type simple (<IC>Int</IC>,
                <IC>String</IC>, <IC>Boolean</IC>, etc.) ou d'un type qui implémente l'interface <IC>Parcelable</IC>. On y
                dépose les données à conserver dans <IC>onSaveInstanceState()</IC>, et on les récupère dans
                <IC>onRestoreInstanceState()</IC>.
            </p>
            <p>
                Le même <IC>Bundle</IC> est aussi passé à <IC>onCreate()</IC> dans le paramètre <IC>savedInstanceState</IC>.
                Il vaut <IC>null</IC> lors du premier démarrage, et contient l'état sauvegardé lorsque l'activité est recréée.
            </p>
        </section>

        <section>
            <h2>Accéder aux widgets: les identifiants et la classe R</h2>
            <p>
                Android Studio attribue un identifiant unique (<IC>id</IC>) à chaque widget déposé dans un layout. Par défaut,
                c'est le type du widget suivi d'un compteur au besoin, par exemple <IC>editTextText</IC>. On peut le renommer
                dans l'attribut <IC>id</IC>; conservez cependant <IC>editTextText</IC> pour cet exemple.
            </p>
            <p>
                Toutes les ressources de l'application (layouts, chaînes, images, identifiants) sont compilées dans une classe
                générée nommée <IC>R</IC>. La fonction <IC>findViewById(R.id.editTextText)</IC> permet ainsi d'obtenir une
                référence vers le widget à partir du code Kotlin.
            </p>
        </section>

        <section>
            <h2>Sauvegarder le contenu du champ</h2>
            <p>
                Remettez l'attribut <IC>saveEnabled</IC> du champ à <IC>false</IC> si ce n'est pas déjà fait, puis modifiez les
                deux fonctions pour sauvegarder et restaurer vous-même son contenu:
            </p>
            <CodeBlock language="kotlin">{codeEtat}</CodeBlock>
            <p>
                Exécutez l'application, écrivez un nom et faites une rotation: le texte est conservé, cette fois grâce à notre
                code.
            </p>
            <ColoredBox title="À retenir">
                Les widgets standards d'Android savent sauvegarder leur état automatiquement, à condition d'avoir
                un <IC>id</IC>. Le <IC>Bundle</IC> sert surtout pour les données propres à notre code: un compteur, un score,
                une sélection, etc. Il est conçu pour de petites quantités de données.
            </ColoredBox>
        </section>
    </>
}
