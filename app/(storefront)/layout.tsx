import { Header } from "@/app/components/layout/header";
import { Footer } from "@/app/components/layout/footer";
import { CartDrawer } from "@/app/components/cart-drawer";
import { SearchModal } from "@/app/components/search-modal";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchModal />
    </>
  );
}
