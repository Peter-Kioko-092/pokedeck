import "./globals.css";

export const metadata = {
  title: "Pokédex",
  description: "Browse and search Pokémon using PokéAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}