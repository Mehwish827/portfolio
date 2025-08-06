import '../styles/globals.css'
import { Share_Tech_Mono } from 'next/font/google'

const shareTechMono = Share_Tech_Mono({ weight: '400', subsets: ['latin'] })

export default function MyApp({ Component, pageProps }) {
  return (
    <main className={shareTechMono.className}>
      <Component {...pageProps} />
    </main>
  )
}
