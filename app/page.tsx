import ProfileHeader from "@/components/ProfileHeader";
import HobbySection from "@/components/HobbySection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-secondary selection:text-primary">
      {/* Decorative background element */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-secondary rounded-full blur-[80px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[20%] left-[5%] w-80 h-80 bg-accent rounded-full blur-[100px] opacity-40"></div>
      </div>

      <div className="container mx-auto">
        <ProfileHeader />

        <div className="max-w-4xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
        </div>

        <HobbySection />

        <ContactFooter />
      </div>

      {/* Floating Sparkle/Star Decoration */}
      <div className="fixed top-20 left-10 text-xl animate-float opacity-30 pointer-events-none hidden lg:block">⭐</div>
      <div className="fixed bottom-40 right-10 text-xl animate-float opacity-30 pointer-events-none hidden lg:block" style={{ animationDelay: '1.5s' }}>✨</div>
    </main>
  );
}
