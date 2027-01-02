
    (function () {
        const intro = document.getElementById('intro');
        try { if (sessionStorage.getItem('lewati_intro')) { sessionStorage.removeItem('lewati_intro'); intro.remove(); return; } } catch (e) {}
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { intro.remove(); return; }
        const box = document.getElementById('intro-logo');
        const target = document.querySelector('#floating-pill .nav3d');
        document.documentElement.classList.add('intro-on');
        let moving = false, finished = false;
        function finish() {
            if (finished) return; finished = true;
            document.documentElement.classList.remove('intro-on');
            intro.remove();
        }
        function shrink() {
            if (moving) return; moving = true;
            const from = box.getBoundingClientRect(), to = target.getBoundingClientRect();
            const k = to.height / from.height;
            const dx = to.left + to.width / 2 - (from.left + from.width / 2);
            const dy = to.top + to.height / 2 - (from.top + from.height / 2);
            const spin = document.getElementById('intro-spin');
            spin.style.transform = getComputedStyle(spin).transform;
            spin.style.animation = 'none';
            spin.offsetWidth;
            spin.style.transition = 'transform 1s ease';
            spin.style.transform = 'rotateY(0deg)';
            box.style.transform = `translate(${dx}px, ${dy}px) scale(${k})`;
            intro.classList.add('leaving');
            setTimeout(finish, 1100);
        }
        setTimeout(shrink, 2800);
        intro.addEventListener('click', shrink);
        setTimeout(finish, 6000);
    })();
    