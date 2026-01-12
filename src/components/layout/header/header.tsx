import { Folder, Key, LayoutDashboard, UserLock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { paths } from "@/lib/paths";

export interface headerProps {
  title: string;
}

function Header({ title }: headerProps) {
  return (
    <>
      <header className="sticky z-50 p-4 flex justify-around border-b border-gray-200 bg-background/95 backdrop-blur">
        <h1 className="border rounded-lg border-gray-200 p-2 bg-gray-100">
          <Link href={paths.HOME} className="flex items-center justify-center">
            <Folder />
            <span className="ml-2 text-sm font-bold uppercase">{title}</span>
          </Link>
        </h1>
        <nav className="flex space-x-2">
          <Button variant="secondary" asChild>
            <Link href={paths.LOGIN}>
              <Key size={15} />
              <span>Connexion</span>
            </Link>
          </Button>

          <Button variant="secondary" asChild>
            <Link href={paths.REGISTER}>
              <UserLock size={15} />
              <span>Créer un compte</span>
            </Link>
          </Button>

          <Button variant="outline" asChild>
            <Link href={paths.DASHBOARD}>
              <LayoutDashboard size={15} />
              <span>Tableau de board</span>
            </Link>
          </Button>
        </nav>
      </header>
    </>
  );
}

export default Header;
