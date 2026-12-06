import Container from "@/components/ui/Container";
import Footer from "@/components/layouts/MainLayout/Footer/Footer";
import Navbar from "@/components/layouts/MainLayout/Navbar/ParentNavbar/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Container>{children}</Container>
      </main>
      <Footer />
    </>
  );
}