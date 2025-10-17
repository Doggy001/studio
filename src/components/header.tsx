import Link from 'next/link';
import { Clapperboard, Menu, Search, UploadCloud, User, Video } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/search-bar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { categories } from '@/lib/data';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Clapperboard className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline text-lg">
              StreamVerse
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center transition-colors hover:text-foreground/80 text-foreground/60 outline-none">
                Categories
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Browse by Category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map((category) => (
                  <DropdownMenuItem key={category} asChild>
                    <Link href={`/?category=${encodeURIComponent(category)}`}>
                      <Video className="mr-2 h-4 w-4" />
                      {category}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link
              href="/admin/upload"
              className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-1"
            >
              <UploadCloud className="h-4 w-4"/>
              Admin Upload
            </Link>
          </nav>
        </div>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                <Clapperboard className="h-6 w-6 text-primary" />
                <span>StreamVerse</span>
              </Link>
              {categories.map((category) => (
                <Link key={category} href={`/?category=${encodeURIComponent(category)}`} className="text-muted-foreground hover:text-foreground">
                  {category}
                </Link>
              ))}
              <Link href="/admin/upload" className="text-muted-foreground hover:text-foreground">
                Admin Upload
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <div className="flex w-full items-center justify-end gap-4 md:ml-auto">
          <div className="flex-1 md:grow-0">
            <SearchBar placeholder="Search titles, tags..." />
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button size="sm" asChild className="bg-accent hover:bg-accent/80 text-accent-foreground">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
