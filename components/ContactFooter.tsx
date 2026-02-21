"use client";

export default function ContactFooter() {
    return (
        <footer className="py-20 px-6 border-t border-secondary bg-accent/30 text-center">
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-primary mb-8">함께 이야기를 나누어보아요 👋</h2>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
                    <a
                        href="tel:010-****-****"
                        className="flex items-center gap-3 px-8 py-4 bg-white rounded-2xl border border-secondary hover:border-primary transition-colors duration-300 group shadow-sm"
                    >
                        <span className="text-2xl">📱</span>
                        <div className="text-left">
                            <p className="text-xs text-foreground/50 font-medium">연락처</p>
                            <p className="text-primary font-bold">010-****-****</p>
                        </div>
                    </a>

                    <a
                        href="mailto:caspirevival@naver.com"
                        className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-colors duration-300 group shadow-lg"
                    >
                        <span className="text-2xl group-hover:animate-bounce">✉️</span>
                        <div className="text-left">
                            <p className="text-xs text-secondary/60 font-medium">이메일</p>
                            <p className="font-bold">caspirevival@naver.com</p>
                        </div>
                    </a>
                </div>

                <div className="mt-16 text-sm text-foreground/40 font-medium tracking-widest uppercase">
                    © 2026 Jeong Dongwon. Built with Warmth.
                </div>
            </div>
        </footer>
    );
}
