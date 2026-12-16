import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

import imgExemple from "@/public/img/module-5/ef05-exemple.png";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Évaluation formative 05",
    description: "Créer une application qui évalue la robustesse d'un mot de passe et change la couleur de fond selon le résultat.",
    keywords: ["évaluation formative", "événements", "liaison de vue", "couleur"],
    group: "evaluations"
}

const fonction =
`// Évaluation de la robustesse d'un mot de passe (0.0 = faible, 1.0 = fort)
private fun évaluerRobustesseMotDePasse(motDePasse: String): Float {
    var robustesse = 0f
    // Y a-t-il au moins une minuscule?
    if (motDePasse.matches(Regex(".*[a-z]+.*")))
        robustesse += 0.25f
    // Y a-t-il au moins une majuscule?
    if (motDePasse.matches(Regex(".*[A-Z]+.*")))
        robustesse += 0.25f
    // Y a-t-il au moins un chiffre?
    if (motDePasse.matches(Regex(".*\\\\d+.*")))
        robustesse += 0.25f
    // Y a-t-il au moins un symbole?
    if (motDePasse.matches(Regex(".*[@#$%]+.*")))
        robustesse += 0.25f
    // Y a-t-il moins de six caractères?
    if (motDePasse.length < 6)
        robustesse -= 0.2f
    return robustesse
}`;

const texte = `val motDePasse: String = binding.motDePasseEditText.text.toString()`;

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>Se familiariser avec la capture et la gestion d'événements.</p>
        </section>

        <section>
            <h2>Problème</h2>
            <p>Concevez une application Android qui évalue la robustesse d'un mot de passe. Voici les spécifications:</p>
            <Image src={imgExemple} alt="Émulateur avec un fond vert, un champ contenant Qwerty@1234 et un bouton Valider" />
            <ol>
                <li>Un <IC>EditText</IC> permet d'entrer, en clair, le mot de passe à tester.</li>
                <li>Un <IC>Button</IC> permet de lancer la vérification.</li>
                <li>
                    Lorsque l'utilisateur touche le bouton, l'application calcule la robustesse du mot de passe avec la fonction
                    <IC> évaluerRobustesseMotDePasse()</IC> ci-dessous, puis change la couleur de fond de l'activité:
                    <ul>
                        <li>moins de 0,50: rouge;</li>
                        <li>plus de 0,75: vert;</li>
                        <li>sinon: jaune.</li>
                    </ul>
                </li>
            </ol>
        </section>

        <section>
            <h2>Matériel fourni</h2>
            <p>La fonction d'évaluation, à copier dans votre classe <IC>MainActivity</IC>:</p>
            <CodeBlock language="kotlin">{fonction}</CodeBlock>
        </section>

        <section>
            <h2>Suggestions</h2>
            <ol>
                <li>Utilisez la liaison de vue (n'oubliez pas de l'activer dans Gradle).</li>
                <li>
                    La propriété <IC>text</IC> d'un <IC>EditText</IC> retourne un objet <IC>Editable</IC>. Convertissez-le en
                    <IC> String</IC> avec <IC>toString()</IC>:
                    <CodeBlock language="kotlin">{texte}</CodeBlock>
                </li>
                <li>
                    Pour changer la couleur de fond d'une vue, utilisez <IC>setBackgroundColor()</IC>. Cherchez comment exprimer
                    une couleur en Kotlin sur Android (la classe <IC>Color</IC>, par exemple).
                </li>
            </ol>
            <ColoredBox title="Indice">
                Les chapitres 18 et 33 du livre de référence couvrent cette matière.
            </ColoredBox>
        </section>

        <section>
            <h2>À remettre</h2>
            <p>Une fois l'exercice terminé, montrez à l'enseignant que votre application fonctionne.</p>
        </section>

    </>
}
