import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustPillars } from "@/components/TrustPillars";
import { FranchiseModels } from "@/components/FranchiseModels";
// import { WhyPartner } from "@/components/WhyPartner";
// import { Calculator } from "@/components/Calculator";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustPillars />
      <FranchiseModels />
      {/* <WhyPartner /> */}
      {/* <Calculator /> */}
      <LeadForm />
      <Footer />
    </main>
  );
}
