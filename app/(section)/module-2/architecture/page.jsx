import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";
import OverflowContainer from "@/components/OverflowContainer";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Architecture d'Android",
    description: "Les couches du système Android: noyau Linux, bibliothèques natives, Android Runtime, gestionnaires et applications.",
    keywords: ["architecture", "système d'exploitation", "art", "dex", "gestionnaires", "noyau linux"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Pourquoi connaître l'architecture?</h2>
            <p>
                Comprendre comment Android est construit aide à comprendre comment s'exécutent nos applications, et pourquoi elles
                doivent respecter certaines règles. Android est organisé en couches: chacune s'appuie sur celle du dessous et
                offre des services à celle du dessus.
            </p>
            <OverflowContainer label="Couches d'Android">
                <table>
                    <thead>
                        <tr><th>Couche</th><th>Contenu</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Applications</td><td>Les applications natives, livrées avec Android, et celles de tierces parties, comme les nôtres.</td></tr>
                        <tr><td>Gestionnaires</td><td>Gestionnaires d'activités, de fenêtres, de notifications, de vues, de localisation, de paquets, de ressources et de contenu.</td></tr>
                        <tr><td>Bibliothèques et Android Runtime (ART)</td><td>SQLite, FreeType, SSL, WebKit, OpenGL ES, médias, libc… et l'environnement qui exécute le code des applications.</td></tr>
                        <tr><td>Noyau Linux</td><td>Pilotes (affichage, Wi-Fi, audio, caméra, communication entre processus) et gestion de l'énergie, des processus et de la mémoire.</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
        </section>

        <section>
            <h2>Le noyau Linux</h2>
            <p>
                À la base, Android est un système Linux. Le noyau gère le matériel par ses pilotes ainsi que les ressources de
                l'appareil: processus, mémoire et énergie. Il est écrit en C et en C++.
            </p>
        </section>

        <section>
            <h2>Les bibliothèques natives</h2>
            <p>
                Au-dessus du noyau, des bibliothèques écrites en C/C++ offrent des services de bas niveau: base de données SQLite,
                rendu des polices, chiffrement SSL, affichage web, graphisme 2D et 3D, lecture audio et vidéo.
            </p>
            <p>
                On a rarement besoin de les appeler directement: Android les enveloppe dans des classes Kotlin et Java. Au besoin,
                le <strong>NDK</strong> (<em>Native Development Kit</em>) permet d'écrire du code C/C++ qui y accède directement.
            </p>
        </section>

        <section>
            <h2>L'Android Runtime (ART)</h2>
            <p>
                Android Studio ne produit pas directement du code machine: il compile l'application en <strong>bytecode</strong>
                au format DEX, un peu comme le langage intermédiaire (MSIL) de .NET sous Windows. Lors de l'installation ou des
                premières exécutions, ART compile ce bytecode en code natif adapté au processeur de l'appareil.
            </p>
        </section>

        <section>
            <h2>Les bibliothèques Android</h2>
            <p>Les classes que nous utilisons dans notre code sont regroupées en paquets. En voici quelques-uns:</p>
            <OverflowContainer label="Paquets Android">
                <table>
                    <thead><tr><th>Paquet</th><th>Rôle</th></tr></thead>
                    <tbody>
                        <tr><td><IC>android.app</IC></td><td>Essentiel à toutes les applications (activités, notifications…).</td></tr>
                        <tr><td><IC>android.content</IC></td><td>Manipulation de contenu et communication entre applications.</td></tr>
                        <tr><td><IC>android.database</IC></td><td>Accès aux bases de données SQLite.</td></tr>
                        <tr><td><IC>android.graphics</IC></td><td>Dessin 2D, couleurs.</td></tr>
                        <tr><td><IC>android.view</IC></td><td>Base des interfaces utilisateur.</td></tr>
                        <tr><td><IC>android.widget</IC></td><td>Les widgets: <IC>Button</IC>, <IC>TextView</IC>, <IC>ListView</IC>…</td></tr>
                    </tbody>
                </table>
            </OverflowContainer>
            <p>On retrouve aussi <IC>android.hardware</IC>, <IC>android.os</IC>, <IC>android.net</IC>, <IC>android.media</IC>, <IC>android.webkit</IC>, etc.</p>
        </section>

        <section>
            <h2>Les gestionnaires</h2>
            <p>
                Les gestionnaires (<em>managers</em>) sont des services offerts aux applications: le gestionnaire d'activités
                démarre et suit les activités, le gestionnaire de notifications affiche les notifications, le gestionnaire de
                localisation fournit la position de l'appareil, etc. Les applications peuvent aussi ajouter leurs propres services.
            </p>
            <ColoredBox title="À retenir">
                Nos applications occupent la couche du haut. Elles n'accèdent jamais directement au matériel: elles passent par les
                gestionnaires et les bibliothèques d'Android.
            </ColoredBox>
        </section>
    </>
}
