import "./globals.css";

export const metadata = {
  title: "Quizify – Test Your Knowledge",
  description:
    "A fun and interactive quiz app featuring questions from all categories including geography, science, history, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
