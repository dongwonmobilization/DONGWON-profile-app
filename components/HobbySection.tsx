"use client";

const hobbies = [
    { name: "달리기", emoji: "🏃‍♂️", desc: "시원한 바람을 맞는 순간" },
    { name: "웨이트 트레이닝", emoji: "🏋️‍♂️", desc: "건강한 몸과 마음을 위해" },
    { name: "음악 듣기", emoji: "🎧", desc: "일상에 감성을 더하는 시간" },
    { name: "공연 가기", emoji: "🎭", desc: "무대 위의 열정을 느끼는 곳" },
    { name: "영화 보기", emoji: "🎬", desc: "새로운 세상을 만나는 통로" },
];

export default function HobbySection() {
    return (
        <section className="py-16 px-6 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-primary mb-2">좋아하는 것들</h2>
                <p className="text-foreground/60">소소하지만 확실한 행복을 주는 취미들이에요.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {hobbies.map((hobby, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-3xl border border-secondary shadow-sm hover:shadow-md transition-shadow duration-300 group hover-soft-bounce"
                    >
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                            {hobby.emoji}
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-1">{hobby.name}</h3>
                        <p className="text-sm text-foreground/60">{hobby.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
