import { Head, Html, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#f5f5f3" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0b0d11" media="(prefers-color-scheme: dark)" />
      </Head>
      <body className="antialiased">
        {/*
          Resolves the theme before first paint so there is no flash of the
          wrong palette. Kept inline because it must run before React hydrates.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`,
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
