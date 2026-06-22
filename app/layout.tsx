import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "API Console",
  description: "Developer tooling dashboard portfolio demo",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
