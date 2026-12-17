import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Le menu d'options",
    description: "Afficher la barre d'application, créer un fichier de menu, gérer la sélection des items et les items cochables.",
    keywords: ["menu", "options", "onCreateOptionsMenu", "onOptionsItemSelected", "barre d'application"],
    group: "notes"
}

const theme =
`<!-- Avant -->
<style name="Base.Theme.Menus" parent="Theme.Material3.DayNight.NoActionBar">

<!-- Après -->
<style name="Base.Theme.Menus" parent="Theme.Material3.DayNight">`;

const menu =
`<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">

    <item
        android:id="@+id/menu_rouge"
        android:title="Rouge"
        app:showAsAction="never" />
    <item
        android:id="@+id/menu_vert"
        android:title="Vert"
        app:showAsAction="never" />
    <item
        android:id="@+id/menu_bleu"
        android:title="Bleu"
        app:showAsAction="never" />
</menu>`;

const creer =
`override fun onCreateOptionsMenu(menu: Menu): Boolean {
    menuInflater.inflate(R.menu.menu_main, menu)
    return true
}`;

const selection =
`override fun onOptionsItemSelected(item: MenuItem): Boolean {
    when (item.itemId) {
        R.id.menu_rouge -> binding.main.setBackgroundColor(Color.RED)
        R.id.menu_vert -> binding.main.setBackgroundColor(Color.GREEN)
        R.id.menu_bleu -> binding.main.setBackgroundColor(Color.BLUE)
        else -> return super.onOptionsItemSelected(item)
    }
    return true
}`;

const groupe =
`<menu ...>
    <group android:checkableBehavior="single">
        <item android:id="@+id/menu_rouge" android:title="Rouge" app:showAsAction="never" />
        <item android:id="@+id/menu_vert" android:title="Vert" app:showAsAction="never" />
        <item android:id="@+id/menu_bleu" android:title="Bleu" app:showAsAction="never" />
    </group>
</menu>`;

const coche =
`override fun onOptionsItemSelected(item: MenuItem): Boolean {
    item.isChecked = true
    when (item.itemId) {
        ...
    }
    return true
}`;

export default function Page() {
    return <>
        <section>
            <h2>Qu'est-ce qu'un menu d'options?</h2>
            <p>
                Le menu d'options est le menu qui s'ouvre avec l'icône à trois points (<em>overflow menu</em>), dans la barre en
                haut d'une application. Pour en voir un exemple, ouvrez l'application Messages de l'émulateur. Ses items
                peuvent aussi apparaître directement dans la barre sous forme d'icônes.
            </p>
        </section>

        <section>
            <h2>Préparer le projet</h2>
            <ol>
                <li>Créez un projet <strong>Empty Views Activity</strong> nommé <IC>Menus</IC> et activez la liaison de vue.</li>
                <li>
                    Le gabarit masque la barre d'application. Pour l'afficher, ouvrez les deux fichiers
                    <IC> res → values → themes → themes.xml</IC> et <IC>themes.xml (night)</IC>, et retirez
                    <IC> .NoActionBar</IC> du thème parent:
                    <CodeBlock language="xml">{theme}</CodeBlock>
                </li>
            </ol>
        </section>

        <section>
            <h2>Créer le fichier de menu</h2>
            <ol>
                <li>
                    Si le dossier <IC>res → menu</IC> n'existe pas, faites un clic droit sur <IC>res</IC> puis
                    <em> New → Android Resource Directory</em>, et choisissez <IC>menu</IC> comme <em>Resource type</em>.
                </li>
                <li>Faites un clic droit sur le dossier <IC>menu</IC>, puis <em>New → Menu Resource File</em>, et nommez-le <IC>menu_main.xml</IC>.</li>
                <li>Définissez trois items:</li>
            </ol>
            <CodeBlock language="xml">{menu}</CodeBlock>
            <p>L'attribut <IC>showAsAction</IC> indique où l'item s'affiche:</p>
            <OverflowContainer>
                <table>
                    <thead><tr><th>Valeur</th><th>Effet</th></tr></thead>
                    <tbody>
                        <tr><td><IC>never</IC></td><td>Toujours dans le menu à trois points.</td></tr>
                        <tr><td><IC>ifRoom</IC></td><td>Dans la barre s'il y a de la place, sinon dans le menu.</td></tr>
                        <tr><td><IC>always</IC></td><td>Toujours dans la barre (à utiliser avec modération).</td></tr>
                        <tr><td><IC>withText</IC></td><td>Affiche aussi le titre à côté de l'icône dans la barre.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <p>
                En ouvrant <IC>menu_main.xml</IC> en mode <em>Design</em>, vous accédez à un éditeur visuel de menus. S'il ne
                s'affiche pas correctement, fermez puis rouvrez le projet.
            </p>
        </section>

        <section>
            <h2>Afficher le menu et réagir aux choix</h2>
            <p>Dans <IC>MainActivity</IC>, redéfinissez <IC>onCreateOptionsMenu()</IC> pour charger le menu dans la barre:</p>
            <CodeBlock language="kotlin">{creer}</CodeBlock>
            <p>
                Redéfinissez ensuite <IC>onOptionsItemSelected()</IC>, appelée quand l'utilisateur choisit un item. Ici, chaque
                item change la couleur de fond du layout (identifiant <IC>main</IC>):
            </p>
            <CodeBlock language="kotlin">{selection}</CodeBlock>
            <p>Retourner <IC>true</IC> indique qu'on a traité la sélection.</p>
        </section>

        <section>
            <h2>Des items cochables</h2>
            <p>
                Un item peut afficher une case à cocher grâce à l'attribut <IC>android:checkable="true"</IC>, mais Android ne le
                coche pas tout seul, et ne décoche pas les autres. Le plus simple pour obtenir des choix exclusifs est de
                placer les items dans un groupe dont le comportement est <IC>single</IC>:
            </p>
            <CodeBlock language="xml">{groupe}</CodeBlock>
            <p>Il suffit alors de cocher l'item choisi dans <IC>onOptionsItemSelected()</IC>:</p>
            <CodeBlock language="kotlin">{coche}</CodeBlock>
            <ColoredBox title="À retenir">
                Avec <IC>checkableBehavior="single"</IC>, les items s'affichent avec un bouton radio (un cercle) plutôt qu'une
                case carrée, et cocher un item décoche automatiquement les autres.
            </ColoredBox>
        </section>
    </>
}
