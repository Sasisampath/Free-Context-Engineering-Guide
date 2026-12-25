import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Free Context Engineering Guide | All That Jazz Episode 04 | JazzHQ',description:'A practical guide to selecting and managing AI context, with an interactive playground and a free context engineering toolkit.',robots:{index:false,follow:false},icons:{icon:'/assets/jazzhq.svg'},openGraph:{title:'Better context. Better AI outcomes. | JazzHQ',description:'Learn how to design the information environment for better AI responses.'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
