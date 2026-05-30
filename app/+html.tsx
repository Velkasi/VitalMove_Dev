// Template HTML racine du build web Expo Router.
// Force le mode clair et bloque l'inversion automatique des couleurs (Dark Reader /
// dark mode navigateur) — sans quoi le fond crème "chaleur" est inversé en brun sombre.
import { ScrollViewStyleReset } from 'expo-router/html'
import { type PropsWithChildren } from 'react'

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        {/* Anti-inversion : le thème VitalMove est conçu en clair uniquement. */}
        <meta name="color-scheme" content="only light" />
        <meta name="darkreader-lock" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: rootStyle }} />
      </head>
      <body>{children}</body>
    </html>
  )
}

const rootStyle = `
:root { color-scheme: only light !important; }
html, body { color-scheme: only light; background-color: #F3ECE2; }
`
