
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "./actions";
import NavLink from "./nav-link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Messline",
  description: "Mess food booking. Plates go down when someone books.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <header className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
            {/* Messline Logo */}
            <Link href="/" className="font-semibold">
              Messline
            </Link>

            <div className="flex items-center gap-3 text-sm">
              {user ? (
                <>
                  <span className="flex items-center gap-2">
                    {user.name}
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
                      {user.role.toLowerCase()}
                    </span>
                  </span>

                  {/* Student Navigation */}
                  {user.role === "STUDENT" && (
                    <>
                      <NavLink href="/schedule">Schedule</NavLink>
                      <NavLink href="/bookings">My bookings</NavLink>
                      <NavLink href="/complaints">Complaints</NavLink>
                    </>
                  )}

                  {/* Kitchen Navigation */}
                  {user.role === "KITCHEN" && (
                    <>
                      <NavLink href="/kitchen">Kitchen</NavLink>
                      <NavLink href="/kitchen/bookings">Bookings</NavLink>
                      <NavLink href="/kitchen/reports">Reports</NavLink>
                      <NavLink href="/kitchen/prep">Prep</NavLink>
                    </>
                  )}

                  {/* Secretary Navigation */}
                  {user.role === "SECRETARY" && (
                    <>
                      <NavLink href="/secretary/complaints">
                        Complaints
                      </NavLink>
                      <NavLink href="/kitchen/reports">Reports</NavLink>
                    </>
                  )}

                  {/* Sign Out */}
                  <form action={signOut}>
                    <button type="submit" className="underline">
                      Sign out
                    </button>
                  </form>
                </>
              ) : (
                <NavLink href="/login">Sign in</NavLink>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        {/* Footer - unchanged */}
        <footer className="mt-auto border-t border-neutral-200 py-4 text-xs text-neutral-500">
          <div className="mx-auto flex max-w-3xl items-center gap-4 px-6">
            <a
              href="https://github.com/sanjana2505006/Messline"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>

            <a
              href="https://github.com/sanjana2505006/Messline/blob/main/docs/rules.md"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Rules
            </a>

            <a
              href="https://github.com/sanjana2505006/Messline/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Contributing
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
