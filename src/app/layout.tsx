import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const tanMeringue = localFont({
  src: [{ path: '../../public/fonts/TAN MERINGUE.otf', weight: '400' }],
  variable: '--font-tan-meringue',
});

const canvaSans = localFont({
  src: [
    { path: '../../public/fonts/CanvaSans-Regular.otf', weight: '400' },
    { path: '../../public/fonts/CanvaSans-Medium.otf', weight: '500' },
    { path: '../../public/fonts/CanvaSans-Bold.otf', weight: '700' },
  ],
  variable: '--font-canva-sans',
});

const montserrat = localFont({
  src: [
    { path: '../../public/fonts/Montserrat-Light.otf', weight: '300' },
    { path: '../../public/fonts/Montserrat-SemiBold.woff', weight: '600' },
    { path: '../../public/fonts/Montserrat-Bold.otf', weight: '700' },
  ],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'Matilde na lua',
  description: 'Matilde na Lua — cantautora portuguesa',
  openGraph: {
    title: 'Matilde na lua',
    description: 'Matilde na Lua — cantautora portuguesa',
    url: 'https://matildenalua.com',
    siteName: 'Matilde na lua',
    images: [
      {
        url: 'https://matildenalua.com/images/matilde-na-lua.JPG',
        width: 1536,
        height: 2304,
        alt: 'Matilde na Lua',
      },
    ],
    locale: 'pt_PT',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matilde na lua',
    description: 'Matilde na Lua — cantautora portuguesa',
    images: ['https://matildenalua.com/images/matilde-na-lua.JPG'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body
        className={`${tanMeringue.variable} ${canvaSans.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
