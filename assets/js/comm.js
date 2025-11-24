document.addEventListener("DOMContentLoaded", () => {
    function isIosSafari() {
        const ua = window.navigator.userAgent;
        return /iP(hone|ad|od)/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS/.test(ua);
    }

    gsap.registerPlugin(ScrollTrigger);

    const container = document.querySelector("#fullpage");
    const sections = gsap.utils.toArray(".snap_section");
    const section4Index = sections.findIndex((sec) => sec.id === "section_04");

    let sectionHeight = window.innerHeight;

    let section04Start = null;
    let section04Reset = null;

    const sec1Tl = gsap.timeline({ paused: true });
    sec1Tl.fromTo(
        ".section_01_btn",
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.3,
            ease: "power3.out"
        }
    );

    const sec2Tl = gsap.timeline({ paused: true });
    sec2Tl
        .fromTo(
            ".section_02_contents_left",
            { x: -100, opacity: 0 },
            { x: 0, duration: 0.6, opacity: 1, ease: "power3.out" }
        )
        .fromTo(
            ".section_02_contents_right",
            { x: 100, opacity: 0 },
            { x: 0, duration: 0.6, opacity: 1, ease: "power3.out" },
            0
        );

    const sec3Tl = gsap.timeline({ paused: true });
    sec3Tl.fromTo(
        ".section_03_icon",
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out"
        }
    );

    const offsetX = 310;
    const offsetY = 16;
    const rotateDeg = 6;

    const sec6Tl = gsap.timeline({ paused: true });
    sec6Tl
        .to(
            ".section_06_card_left",
            {
                x: -offsetX,
                y: offsetY,
                rotate: -rotateDeg,
                duration: 0.6,
                ease: "power3.out"
            },
            0.2
        )
        .to(
            ".section_06_card_right",
            {
                x: offsetX,
                y: offsetY,
                rotate: rotateDeg,
                duration: 0.6,
                ease: "power3.out"
            },
            0.2
        );

    const sec7Tl = gsap.timeline({ paused: true });
    sec7Tl.fromTo(
        [".section_07_qr_wrap"],
        { y: 20, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1
        }
    );

    const sec7Tl2 = gsap.timeline({ paused: true });
    sec7Tl2.fromTo(
        [".section_07_mobile_btn"],
        { y: 20, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1
        }
    );

    function resetSectionAnimation(index) {
        if (index === 0) sec1Tl.pause(0);
        if (index === 1) sec2Tl.pause(0);
        if (index === 2) sec3Tl.pause(0);
        if (index === 5) sec6Tl.pause(0);
        if (index === 6) sec7Tl.pause(0);
    }

    function playSectionAnimation(index) {
        if (index === 0) sec1Tl.play(0);
        if (index === 1) sec2Tl.play(0);
        if (index === 2) sec3Tl.play(0);
        if (index === 5) sec6Tl.play(0);
        if (index === 6) sec7Tl.play(0);
        if (index === section4Index && section04Start) section04Start();
    }

    function isInSwiper(e) {
        return e.target.closest(".swiper");
    }

    const swiper06 = new Swiper(".section_06_swiper", {
        loop: true,
        speed: 600,
        slidesPerGroup: 1,
        allowTouchMove: false,
        simulateTouch: false,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false
        },
        observer: true,
        observeParents: true,
        breakpoints: {
            0: {
                slidesPerView: 1.4,
                spaceBetween: 10,
                centeredSlides: true,
                centeredSlidesBounds: true
            },
            768: {
                slidesPerView: 2.4,
                spaceBetween: 10,
                centeredSlides: true,
                centeredSlidesBounds: true
            },
            1024: {
                slidesPerView: "auto",
                spaceBetween: 16,
                centeredSlides: false,
                centeredSlidesBounds: false
            }
        }
    });

    function resetSwiper06() {
        if (swiper06) {
            swiper06.slideToLoop(0, 0);
        }
    }

    const track = document.querySelector(".section_05_track");
    const cards = Array.from(document.querySelectorAll(".section_05_card"));

    if (track && cards.length > 0) {
        const isMobileCard = window.innerWidth <= 1024;

        let cardHeight;
        let gap;
        let visibleCount;
        let containerHeight;

        if (isMobileCard) {
            cardHeight = 80;
            gap = 10;
            visibleCount = 3;
            containerHeight = 332;
        } else {
            cardHeight = 108;
            gap = 20;
            visibleCount = 4;
            containerHeight = 586;
        }

        const step = cardHeight + gap;
        const visibleHeight = cardHeight * visibleCount + gap * (visibleCount - 1);
        const offset = -(containerHeight - visibleHeight) / 1.2;

        gsap.set(track, { y: offset });

        function slideOnce() {
            gsap.to(track, {
                y: offset - step,
                duration: 0.6,
                ease: "power2.inOut",
                onComplete: () => {
                    track.appendChild(track.children[0]);
                    gsap.set(track, { y: offset });
                }
            });
        }

        setInterval(slideOnce, 2000);
    }

    const section04El = document.querySelector(".section_04_swiper");

    if (section04El) {
        const wrapper = section04El.querySelector(".swiper-wrapper");
        const originalSlides = Array.from(wrapper.children);
        let isAnimatingSlide = false;
        let autoTimer = null;

        function getMetrics() {
            const slides = wrapper.querySelectorAll(".swiper-slide");
            if (!slides.length) return null;

            let step = 0;
            if (slides.length > 1) {
                step = slides[1].offsetLeft - slides[0].offsetLeft;
            } else {
                step = slides[0].offsetWidth;
            }

            const slideWidth = slides[0].offsetWidth;
            const containerWidth = section04El.clientWidth;
            const isMobileSlider = window.innerWidth <= 1024;
            let centerOffset = 0;

            if (isMobileSlider) {
                centerOffset = (containerWidth - slideWidth) / 2;
                if (centerOffset < 0) centerOffset = 0;
            }

            return { step, centerOffset };
        }

        function restoreOriginalOrder() {
            const currentSlides = Array.from(wrapper.children);
            currentSlides.forEach((slide) => wrapper.removeChild(slide));
            originalSlides.forEach((slide) => wrapper.appendChild(slide));
        }

        function centerOnFirst() {
            const metrics = getMetrics();
            if (!metrics) return;
            const { centerOffset } = metrics;
            wrapper.style.transition = "none";
            wrapper.style.transform = `translateX(${centerOffset}px)`;
            void wrapper.offsetWidth;
        }

        function goNext() {
            if (isAnimatingSlide) return;

            const metrics = getMetrics();
            if (!metrics) return;
            const { step, centerOffset } = metrics;

            const first = wrapper.firstElementChild;
            if (!first || !step) return;

            const isMobileSlider = window.innerWidth <= 1024;

            isAnimatingSlide = true;

            if (isMobileSlider) {
                wrapper.style.transition = "none";
                wrapper.style.transform = `translateX(${centerOffset}px)`;
                first.style.transition = "none";
                first.style.opacity = "1";
                first.style.transform = "translateX(0)";
                void wrapper.offsetWidth;

                wrapper.style.transition = "transform 0.6s ease";
                wrapper.style.transform = `translateX(${centerOffset - step}px)`;

                first.style.transition = "opacity 0.6s ease";
                first.style.opacity = "0";

                setTimeout(() => {
                    first.style.transition = "";
                    first.style.opacity = "";

                    const realFirst = wrapper.firstElementChild;
                    if (realFirst) {
                        wrapper.appendChild(realFirst);
                    }

                    wrapper.style.transition = "none";
                    wrapper.style.transform = `translateX(${centerOffset}px)`;
                    void wrapper.offsetWidth;

                    isAnimatingSlide = false;
                }, 600);
            } else {
                const slides = wrapper.querySelectorAll(".swiper-slide");

                slides.forEach((slide) => {
                    slide.style.transition = "none";
                    slide.style.transform = "translateX(0)";
                });
                first.style.opacity = "1";
                void wrapper.offsetWidth;

                for (let i = 1; i < slides.length; i++) {
                    const s = slides[i];
                    s.style.transition = "transform 0.6s ease";
                    s.style.transform = `translateX(${-step}px)`;
                }

                first.style.transition = "opacity 0.6s ease";
                first.style.opacity = "0";

                setTimeout(() => {
                    slides.forEach((slide) => {
                        slide.style.transition = "";
                        slide.style.transform = "";
                    });
                    first.style.transition = "";
                    first.style.opacity = "";

                    const realFirst = wrapper.firstElementChild;
                    if (realFirst) {
                        wrapper.appendChild(realFirst);
                    }

                    isAnimatingSlide = false;
                }, 600);
            }
        }

        function startAutoFromCurrent() {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
            centerOnFirst();
            autoTimer = setInterval(goNext, 2000);
        }

        function hardResetToFirst() {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
            isAnimatingSlide = false;
            restoreOriginalOrder();
            centerOnFirst();
        }

        function handleResize() {
            centerOnFirst();
        }

        window.addEventListener("resize", handleResize);

        centerOnFirst();

        section04Start = startAutoFromCurrent;
        section04Reset = hardResetToFirst;
    }

    ScrollTrigger.matchMedia({
        "(min-width: 1024px)": function () {
            let currentIndex = 0;
            let isAnimating = false;
            let touchStartY = 0;
            let touchStartX = 0;

            function updateContainerPosition() {
                gsap.set(container, { y: -sectionHeight * currentIndex });
            }

            function goToSection(newIndex) {
                if (isAnimating) return;
                if (newIndex < 0 || newIndex >= sections.length) return;
                if (newIndex === currentIndex) return;

                resetSectionAnimation(newIndex);

                if (currentIndex === section4Index && section04Reset) {
                    setTimeout(() => {
                        section04Reset();
                    }, 500);
                }

                if (currentIndex === 5) {
                    setTimeout(() => {
                        resetSwiper06();
                    }, 500);
                }

                isAnimating = true;
                currentIndex = newIndex;

                gsap.to(container, {
                    y: -sectionHeight * currentIndex,
                    duration: 0.9,
                    ease: "power3.inOut",
                    onComplete: () => {
                        isAnimating = false;
                        playSectionAnimation(currentIndex);
                    }
                });
            }

            function onResize() {
                sectionHeight = window.innerHeight;
                updateContainerPosition();
            }

            function onWheel(e) {
                if (isAnimating) {
                    e.preventDefault();
                    return;
                }

                if (isInSwiper(e)) return;

                const delta = e.deltaY;

                if (delta > 20) {
                    goToSection(currentIndex + 1);
                    e.preventDefault();
                } else if (delta < -20) {
                    goToSection(currentIndex - 1);
                    e.preventDefault();
                }
            }

            function onTouchStart(e) {
                if (!e.touches || e.touches.length === 0) return;
                touchStartY = e.touches[0].clientY;
                touchStartX = e.touches[0].clientX;
            }

            function onTouchEnd(e) {
                if (isAnimating) return;
                if (!e.changedTouches || e.changedTouches.length === 0) return;

                const touchEndY = e.changedTouches[0].clientY;
                const touchEndX = e.changedTouches[0].clientX;

                const deltaY = touchStartY - touchEndY;
                const deltaX = touchStartX - touchEndX;

                if (Math.abs(deltaY) < 40 || Math.abs(deltaY) < Math.abs(deltaX)) {
                    return;
                }

                if (deltaY > 0) {
                    goToSection(currentIndex + 1);
                } else {
                    goToSection(currentIndex - 1);
                }
            }

            window.addEventListener("resize", onResize);
            window.addEventListener("wheel", onWheel, { passive: false });
            window.addEventListener("touchstart", onTouchStart, { passive: true });
            window.addEventListener("touchend", onTouchEnd, { passive: true });

            updateContainerPosition();
            playSectionAnimation(0);

            return () => {
                window.removeEventListener("resize", onResize);
                window.removeEventListener("wheel", onWheel);
                window.removeEventListener("touchstart", onTouchStart);
                window.removeEventListener("touchend", onTouchEnd);
                gsap.set(container, { clearProps: "transform" });
            };
        },
        "(max-width: 1023px)": function () {
            gsap.set(container, { clearProps: "transform" });

            ScrollTrigger.create({
                trigger: "#section_01",
                start: "top 80%",
                onEnter: () => sec1Tl.restart(),
                onEnterBack: () => sec1Tl.restart()
            });

            ScrollTrigger.create({
                trigger: "#section_02",
                start: "top 50%",
                onEnter: () => sec2Tl.restart(),
                onEnterBack: () => sec2Tl.restart()
            });

            ScrollTrigger.create({
                trigger: "#section_03",
                start: "top 50%",
                onEnter: () => sec3Tl.restart(),
                onEnterBack: () => sec3Tl.restart()
            });

            ScrollTrigger.create({
                trigger: "#section_06",
                start: "top 50%",
                onEnter: () => sec6Tl.restart(),
                onEnterBack: () => sec6Tl.restart()
            });

            ScrollTrigger.create({
                trigger: "#section_07",
                start: "top 50%",
                onEnter: () => {
                    sec7Tl.restart();
                    sec7Tl2.restart();
                },
                onEnterBack: () => {
                    sec7Tl.restart();
                    sec7Tl2.restart();
                }
            });

            if (section04Start && section04Reset) {
                ScrollTrigger.create({
                    trigger: "#section_04",
                    start: "top 70%",
                    onEnter: () => section04Start(),
                    onEnterBack: () => section04Start(),
                    onLeave: () => section04Reset(),
                    onLeaveBack: () => section04Reset()
                });
            }
        }
    });
});
