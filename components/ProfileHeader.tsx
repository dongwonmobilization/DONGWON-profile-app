"use client";

import Image from 'next/image';

export default function ProfileHeader() {
  return (
    <section className="flex flex-col items-center justify-center py-16 px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="relative mb-8 group">
        <div className="absolute -inset-1 bg-secondary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-xl animate-float">
          <Image
            src="/profile.png"
            alt="정동원"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-full shadow-lg border border-secondary hover-soft-bounce cursor-default">
          <span className="text-2xl">🏫</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="inline-block px-4 py-1.5 bg-secondary text-primary text-sm font-medium rounded-full mb-2">
          6학년 담임 · NEIS 업무 담당
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">
          정동원 <span className="text-xl md:text-2xl font-light text-foreground/60 ml-2">JEONG DONGWON</span>
        </h1>
        <p className="text-lg text-foreground/80 max-w-md mx-auto leading-relaxed">
          아이들의 꿈을 함께 그려가는<br />
          따뜻한 초등학교 교사입니다. ✨
        </p>
      </div>
    </section>
  );
}
