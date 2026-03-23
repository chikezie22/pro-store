import { Menu03Icon, ShoppingBag01Icon, UserIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import ThemeToggler from './theme-toggler';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Menu = () => {
  return (
    <>
      <div>
        <nav className="md:flex hidden w-full max-w-xs gap-1">
          <ThemeToggler />
          <Button asChild variant="ghost">
            <Link href="/cart">
              <HugeiconsIcon icon={ShoppingBag01Icon} />
              Cart
            </Link>
          </Button>
          <Button asChild>
            <Link href="/sign-in">
              <HugeiconsIcon icon={UserIcon} />
              Sign In
            </Link>
          </Button>
        </nav>
        <nav className="md:hidden">
          <Sheet>
            <SheetTrigger className="align-middle">
              <HugeiconsIcon icon={Menu03Icon} />
            </SheetTrigger>
            <SheetContent className="flex flex-col items-start p-5 gap-4">
              <SheetTitle>Menu</SheetTitle>
              <ThemeToggler />
              <Button asChild variant="ghost">
                <Link href="/cart">
                  <HugeiconsIcon icon={ShoppingBag01Icon} />
                  Cart
                </Link>
              </Button>
              <Button asChild>
                <Link href="/sign-in">
                  <HugeiconsIcon icon={UserIcon} />
                  Sign In
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </>
  );
};

export default Menu;
