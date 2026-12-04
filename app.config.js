import vsBase from 'react-syntax-highlighter/dist/cjs/styles/prism/vs'
import vsdark from 'react-syntax-highlighter/dist/cjs/styles/prism/vsc-dark-plus'
import kotlin from 'react-syntax-highlighter/dist/cjs/languages/prism/kotlin'
import xml from 'react-syntax-highlighter/dist/cjs/languages/prism/markup'
import terminal from 'react-syntax-highlighter/dist/cjs/languages/prism/bash'
import properties from 'react-syntax-highlighter/dist/cjs/languages/prism/properties'

// Couleurs du thème « vs » assombries pour atteindre un contraste de 4,5:1 sur fond blanc (WCAG 2.2 AA)
const couleursAccessibles = { '#ff0000': '#c40000', '#36acaa': '#1d6f6d', '#e90': '#8a5300', '#2b91af': '#1d6a82' };
const vs = Object.fromEntries(Object.entries(vsBase).map(([cle, style]) => [
    cle,
    style.color && couleursAccessibles[style.color.toLowerCase()]
        ? { ...style, color: couleursAccessibles[style.color.toLowerCase()] }
        : style
]));

const appConfig = {
    // À ajuster selon le compte GitHub qui hébergera le site
    domain: 'https://1donatien0.github.io/dev-android',
    title: 'Développement Android',
    description: 'Ce cours vous initie au développement d\'applications mobiles natives pour Android avec Android Studio et le langage Kotlin. Module par module, vous apprendrez à concevoir des interfaces avec les vues et les layouts XML, à gérer le cycle de vie des activités, à réagir aux actions de l\'utilisateur, à afficher des listes de données et à naviguer entre les écrans. Chaque module se termine par une évaluation formative qui vous permet de vérifier vos acquis avant de passer à la suite.',
    sectionName: 'module',
    code: {
        languages: {
            'kotlin': { tag: 'Kotlin', renderer: kotlin },
            'xml': { tag: 'XML', renderer: xml },
            'terminal': { tag: 'Terminal', renderer: terminal },
            'gradle': { tag: 'Gradle', renderer: kotlin },
            'properties': { tag: 'Configuration', renderer: properties }
        },
        themes: {
            light: vs,
            dark: vsdark
        }
    }
}

export default appConfig;
