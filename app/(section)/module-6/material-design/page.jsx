import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Material Design: bouton flottant, Snackbar et Toast",
    description: "Les principes de Material Design et trois composants: le FloatingActionButton, le Snackbar et le Toast.",
    keywords: ["material design", "floatingactionbutton", "fab", "snackbar", "toast"],
    group: "notes"
}

const fabXml =
`<com.google.android.material.floatingactionbutton.FloatingActionButton
    android:id="@+id/fab"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:layout_margin="16dp"
    android:contentDescription="Ajouter"
    app:srcCompat="@android:drawable/ic_input_add"
    app:layout_constraintBottom_toBottomOf="parent"
    app:layout_constraintEnd_toEndOf="parent" />`;

const fabKt =
`binding.fab.setOnClickListener {
    binding.textView.text = "Bouton flottant touché"
}`;

const snack =
`binding.fab.setOnClickListener { view ->
    Snackbar.make(view, "Voici le Snackbar", Snackbar.LENGTH_LONG)
        .setAnchorView(binding.fab)
        .show()
}`;

const snackAction =
`binding.fab.setOnClickListener { view ->
    val snackbar = Snackbar.make(view, "Voici le Snackbar", Snackbar.LENGTH_LONG)
        .setAnchorView(binding.fab)

    snackbar.setAction("Fermer") {
        binding.textView.text = "Snackbar fermé"
        snackbar.dismiss()
    }
    snackbar.show()
}`;

const toast =
`binding.fab.setOnClickListener {
    Toast.makeText(this, "Ceci est un message Toast", Toast.LENGTH_SHORT).show()
}`;

export default function Page() {
    return <>
        <section>
            <h2>Material Design</h2>
            <p>
                Material Design est le système de conception de Google: un ensemble de règles sur l'apparence et le comportement
                des écrans et des widgets. L'objectif est que les applications Android se ressemblent assez pour que
                l'utilisateur s'y retrouve facilement. Les composants qui suivent en font partie; ils sont fournis par la
                bibliothèque Material Components, déjà incluse dans les projets Android Studio.
            </p>
        </section>

        <section>
            <h2>Le bouton flottant</h2>
            <p>
                Le bouton d'action flottant (<em>floating action button</em>, ou FAB) semble flotter au-dessus de l'écran. Il
                donne accès à l'action la plus importante de l'écran, par exemple « Nouveau message ». Material Design impose
                quelques règles:
            </p>
            <ul>
                <li>une forme prédéfinie, en taille normale (56 dp) ou mini (40 dp);</li>
                <li>une icône de 24 dp, sans texte;</li>
                <li>un seul bouton flottant par écran.</li>
            </ul>
            <p>Dans le projet <IC>Menus</IC>, ajoutez un bouton flottant en bas à droite du layout:</p>
            <CodeBlock language="xml">{fabXml}</CodeBlock>
            <p>Comme pour un bouton ordinaire, on lui installe un écouteur:</p>
            <CodeBlock language="kotlin">{fabKt}</CodeBlock>
            <ColoredBox title="Accessibilité">
                Un bouton qui ne contient qu'une icône doit avoir un <IC>contentDescription</IC>: c'est ce que lira un lecteur
                d'écran.
            </ColoredBox>
        </section>

        <section>
            <h2>Le Snackbar</h2>
            <p>
                Un Snackbar est une barre qui apparaît au bas de l'écran avec un court message et, au besoin, un bouton
                d'action. Il disparaît de lui-même après quelques secondes.
            </p>
            <CodeBlock language="kotlin">{snack}</CodeBlock>
            <p>
                <IC>setAnchorView()</IC> affiche la barre au-dessus du bouton flottant plutôt que par-dessus. La durée est
                <IC> LENGTH_SHORT</IC> (environ 2 secondes), <IC>LENGTH_LONG</IC> (environ 4 secondes) ou
                <IC> LENGTH_INDEFINITE</IC>.
            </p>
            <p>Le bouton d'action reçoit son propre écouteur:</p>
            <CodeBlock language="kotlin">{snackAction}</CodeBlock>
            <p>
                L'action d'un Snackbar sert très souvent à <strong>annuler</strong> l'opération qui vient d'être faite, par
                exemple la suppression d'un élément.
            </p>
        </section>

        <section>
            <h2>Le Toast</h2>
            <p>
                Un Toast est une petite bulle qui affiche brièvement un message, puis disparaît. Il n'occupe que la place
                nécessaire à son texte et l'activité reste utilisable pendant qu'il est affiché.
            </p>
            <CodeBlock language="kotlin">{toast}</CodeBlock>
            <OverflowContainer>
                <table>
                    <thead><tr><th></th><th>Snackbar</th><th>Toast</th></tr></thead>
                    <tbody>
                        <tr><td>Position</td><td>Bas de l'écran de l'application</td><td>Bulle par-dessus l'écran</td></tr>
                        <tr><td>Bouton d'action</td><td>Oui, facultatif</td><td>Non</td></tr>
                        <tr><td>Fermeture par l'utilisateur</td><td>Oui, par glissement</td><td>Non</td></tr>
                        <tr><td>Utilisation typique</td><td>Confirmer une action et permettre de l'annuler</td><td>Information brève, sans action</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <ColoredBox title="À retenir">
                N'oubliez pas d'appeler <IC>show()</IC>: sans lui, ni le Snackbar ni le Toast ne s'affichent. C'est l'oubli le
                plus fréquent.
            </ColoredBox>
        </section>
    </>
}
