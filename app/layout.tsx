import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceHealth – Smart Health Reminders for Remote Workers",
  description: "Personalized health reminders for posture, eye breaks, hydration, and movement. Built for freelancers and remote workers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1ac89a8f-3557-435e-b5af-36ba6eff5b39"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
