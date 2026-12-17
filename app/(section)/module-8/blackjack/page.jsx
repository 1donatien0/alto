import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Une partie de blackjack",
    description: "Programmer les boutons Deal, Hit et Stay, calculer le pointage et gérer les manches d'une partie de blackjack.",
    keywords: ["blackjack", "listview", "propriété calculée", "toast", "logique de jeu"],
    group: "notes"
}

const piger =
`// Pige une carte et l'ajoute à la main; retourne false s'il n'y a plus de cartes
private fun pigerCarte(): Boolean {
    val carte = paquet.piger() ?: return false
    cartesEnMain.add(carte)
    adaptateur.notifyDataSetChanged()
    binding.listView.setSelection(adaptateur.count - 1)
    return true
}`;

const pointage =
`// Pointage des cartes affichées dans le ListView
private val pointage: Int
    get() {
        // Valeur de chaque carte: 2 à 10, 10 pour les figures, 1 pour l'as
        val points = cartesEnMain.map { carte ->
            when (carte.valeur) {
                in 2..10 -> carte.valeur
                in 11..13 -> 10
                14 -> 1
                else -> 0
            }
        }.toMutableList()

        // Cinq cartes sans dépasser 21: blackjack
        if (points.sum() <= 21 && points.size == 5)
            return 21

        // Main déjà perdue
        if (points.sum() > 21)
            return points.sum()

        // Compter les as pour 11 tant qu'on ne dépasse pas 21
        while (points.contains(1) && points.sum() + 10 <= 21) {
            points.remove(1)
            points.add(11)
        }
        return points.sum()
    }`;

const etat =
`// La manche en cours est-elle terminée?
private var mancheTerminée = true

// Un seul Toast, réutilisé pour tous les messages
private var toast: Toast? = null

private fun afficherMessage(message: String) {
    toast?.cancel()
    toast = Toast.makeText(this, message, Toast.LENGTH_LONG)
    toast?.show()
}`;

const boutons =
`binding.dealButton.setOnClickListener {
    if (!mancheTerminée) {
        afficherMessage("Terminez la manche en cours")
        return@setOnClickListener
    }
    cartesEnMain.clear()
    adaptateur.notifyDataSetChanged()
    binding.parieurTextView.text = "0"
    binding.maisonTextView.text = "0"
    mancheTerminée = false
    piocherPourLeParieur()
}

binding.hitButton.setOnClickListener {
    if (mancheTerminée) {
        afficherMessage("La manche est terminée")
        return@setOnClickListener
    }
    piocherPourLeParieur()
}

binding.stayButton.setOnClickListener {
    if (mancheTerminée) {
        afficherMessage("La manche est terminée")
        return@setOnClickListener
    }
    jouerLaMaison()
}`;

const fonctions =
`private fun piocherPourLeParieur() {
    if (!pigerCarte()) {
        afficherMessage("Il n'y a plus de cartes")
        mancheTerminée = true
        return
    }
    binding.parieurTextView.text = pointage.toString()
    if (pointage > 21) {
        afficherMessage("Vous avez perdu")
        mancheTerminée = true
    }
}

private fun jouerLaMaison() {
    val pointageParieur = pointage

    // La maison repart d'une main vide
    cartesEnMain.clear()
    adaptateur.notifyDataSetChanged()

    // Le croupier pige tant qu'il n'a pas atteint 17
    while (pointage < 17) {
        if (!pigerCarte()) break
    }
    binding.maisonTextView.text = pointage.toString()

    // La maison gagne avec 21, ou avec un pointage égal ou supérieur à celui du parieur sans dépasser 21
    val maisonGagnante = pointage == 21 || pointage in pointageParieur..20
    afficherMessage(if (maisonGagnante) "Vous avez perdu" else "Vous avez gagné")
    mancheTerminée = true
}`;

export default function Page() {
    return <>
        <section>
            <h2>Les règles du jeu</h2>
            <p>
                Au blackjack (ou 21), le parieur cherche à obtenir un pointage plus élevé que celui de la maison sans dépasser 21.
                Les cartes de 2 à 10 valent leur valeur, les figures valent 10, et l'as vaut 1 ou 11, au choix du joueur.
            </p>
            <OverflowContainer label="Rôle des boutons">
                <table>
                    <thead><tr><th>Bouton</th><th>Rôle</th></tr></thead>
                    <tbody>
                        <tr><td>Deal</td><td>Commence une nouvelle manche et pige une première carte pour le parieur.</td></tr>
                        <tr><td>Hit</td><td>Pige une autre carte. Le parieur continue jusqu'à ce qu'il soit satisfait de sa main, ou qu'il dépasse 21.</td></tr>
                        <tr><td>Stay</td><td>Le parieur s'arrête: c'est au tour de la maison, qui pige jusqu'à atteindre au moins 17.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
        </section>

        <section>
            <h2>Une fonction pour piger</h2>
            <p>
                Les boutons « Deal » et « Hit » pigent tous deux une carte. Regroupons ce code dans une fonction qui indique si la
                pige a réussi:
            </p>
            <CodeBlock language="kotlin">{piger}</CodeBlock>
        </section>

        <section>
            <h2>Calculer le pointage</h2>
            <p>
                Le pointage dépend des cartes affichées: c'est une <strong>propriété calculée</strong>, recalculée chaque fois
                qu'on la lit grâce à son accesseur <IC>get()</IC>. Les as comptent d'abord pour 1, puis on les passe à 11 tant que
                le total ne dépasse pas 21. Cinq cartes sans dépasser 21 donnent automatiquement un blackjack.
            </p>
            <CodeBlock language="kotlin">{pointage}</CodeBlock>
        </section>

        <section>
            <h2>Gérer les manches</h2>
            <p>
                Il faut empêcher qu'un mauvais bouton interrompe une manche: par exemple, « Hit » n'a pas de sens quand la manche
                est terminée. Ajoutez à l'activité une propriété qui suit l'état de la manche, et une fonction pour afficher les
                messages:
            </p>
            <CodeBlock language="kotlin">{etat}</CodeBlock>
            <p>
                Réutiliser un seul Toast évite que les messages s'empilent quand l'utilisateur touche plusieurs fois un bouton.
            </p>
        </section>

        <section>
            <h2>Programmer les boutons</h2>
            <p>Dans <IC>onCreate()</IC>, remplacez l'écouteur du bouton « Hit » par ceux-ci:</p>
            <CodeBlock language="kotlin">{boutons}</CodeBlock>
            <p>
                Dans une lambda, <IC>return@setOnClickListener</IC> quitte la lambda seulement, et non la fonction
                <IC> onCreate()</IC>. Ajoutez enfin les deux fonctions qui font jouer le parieur et la maison:
            </p>
            <CodeBlock language="kotlin">{fonctions}</CodeBlock>
            <ColoredBox title="À essayer">
                Le paquet n'est jamais remis à neuf: après quelques manches, il n'y a plus de cartes. Ajoutez au menu d'options
                (module 6) un item « Nouveau paquet » qui crée un nouveau <IC>PaquetDeCartes</IC>.
            </ColoredBox>
        </section>
    </>
}
