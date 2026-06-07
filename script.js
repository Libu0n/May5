gsap.registerPlugin(ScrollTrigger);

// 1. タイトルの文字が1つずつ跳ねるアニメーション
gsap.from(".title-animation span", {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: "back.out(1.7)",
    delay: 0.5
});

// 2. スクロールに合わせてタイムラインの線が伸びる
gsap.to(".scroll-line", {
    height: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 20%",
        end: "bottom bottom",
        scrub: 1
    }
});

// 3. 各イベントセクションの出現アニメーション
const blocks = gsap.utils.toArray('.event-block');
blocks.forEach((block) => {
    // セクション全体のフェードイン
    gsap.to(block, {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: block,
            start: "top 80%",
        }
    });

    // 写真がパラパラと出てくる
    gsap.from(block.querySelectorAll('.photo-item'), {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: block,
            start: "top 70%",
        }
    });

    // 吹き出しがポヨーンと出る
    gsap.from(block.querySelector('.speech-bubble'), {
        scale: 0,
        transformOrigin: "left center",
        duration: 0.6,
        delay: 0.5,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
            trigger: block,
            start: "top 60%",
        }
    });
});

// 4. 背景のぼかしをマウスに合わせて少し動かす（インタラクティブ）
window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 50;
    const y = (e.clientY / window.innerHeight) * 50;
    gsap.to(".bg-decoration", {
        x: x,
        y: y,
        duration: 2,
        ease: "power2.out"
    });
});