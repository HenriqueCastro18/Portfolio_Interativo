(function () {
    const pendulum = document.getElementById('lantern-pendulum') || document.getElementById('lantern-chain-container');
    const lantern = document.getElementById('lantern-container');

    if (!pendulum || !lantern) {
        console.warn('Pendulum or lantern not found. Expected IDs: #lantern-pendulum or #lantern-chain-container and #lantern-container');
        return;
    }

    let angle = 0;
    let angleVelocity = 0;
    let angleAcceleration = 0;

    const maxAngle = Math.PI / 3.5;
    const gravityConst = 8.0;
    const dampingPerSec = 0.9;

    let dragging = false;
    let pivot = { x: 0, y: 0 };
    let lastDragTime = 0;
    let lastDragAngle = 0;
    let estimatedAngularVel = 0;

    let visualSign = 1;
    let visualSignKnown = false;

    function updatePivot() {
        const rect = pendulum.getBoundingClientRect();
        pivot.x = rect.left + rect.width / 2;
        pivot.y = rect.top;
    }
    updatePivot();

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function geoAngleFromPointer(clientX, clientY) {
        const dx = clientX - pivot.x;
        const dy = clientY - pivot.y;
        return Math.atan2(dx, dy);
    }

    function startDrag(clientX, clientY) {
        updatePivot();
        dragging = true;
        lastDragTime = performance.now();
        lastDragAngle = geoAngleFromPointer(clientX, clientY);
        estimatedAngularVel = 0;
        angleVelocity = 0;
        visualSignKnown = false;
    }

    function moveDrag(clientX, clientY) {
        if (!dragging) return;
        const now = performance.now();
        const dt = Math.max(1, now - lastDragTime) / 1000;
        let newAngle = geoAngleFromPointer(clientX, clientY);
        newAngle = clamp(newAngle, -maxAngle, maxAngle);

        estimatedAngularVel = (newAngle - lastDragAngle) / dt;

        if (!visualSignKnown) {
            pendulum.style.transform = `rotate(${newAngle}rad)`;
            const lanternRect = lantern.getBoundingClientRect();
            const lampCenterX = lanternRect.left + lanternRect.width / 2;
            const deltaVisual = lampCenterX - pivot.x;

            if (Math.abs(deltaVisual) > 1) {
                const signAngle = Math.sign(newAngle) || 1;
                const signVisual = Math.sign(deltaVisual);
                visualSign = (signVisual === signAngle) ? 1 : -1;
                visualSignKnown = true;
            }
        }

        angle = (visualSignKnown ? visualSign : 1) * newAngle;
        lastDragAngle = newAngle;
        lastDragTime = now;

        pendulum.style.transform = `rotate(${angle}rad)`;
    }

    function endDrag() {
        dragging = false;
        angleVelocity = (visualSignKnown ? visualSign : 1) * (estimatedAngularVel || 0);
        if (Math.abs(angleVelocity) > 20) angleVelocity = Math.sign(angleVelocity) * 6;
    }

    pendulum.addEventListener("mousedown", (e) => {
        e.preventDefault();
        startDrag(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", (e) => {
        if (dragging) moveDrag(e.clientX, e.clientY);
    });
    window.addEventListener("mouseup", (e) => {
        if (dragging) endDrag();
    });

    pendulum.addEventListener("touchstart", (ev) => {
        ev.preventDefault();
        const t = ev.touches[0];
        startDrag(t.clientX, t.clientY);
    }, { passive: false });
    window.addEventListener("touchmove", (ev) => {
        if (!dragging) return;
        const t = ev.touches[0];
        moveDrag(t.clientX, t.clientY);
    }, { passive: false });
    window.addEventListener("touchend", (ev) => {
        if (dragging) endDrag();
    });

    window.addEventListener("resize", () => { updatePivot(); visualSignKnown = false; });

    let lastFrame = null;
    function animate(ts) {
        if (!lastFrame) lastFrame = ts;
        const dt = Math.min(0.04, (ts - lastFrame) / 1000);
        lastFrame = ts;

        if (!dragging) {
            angleAcceleration = -gravityConst * Math.sin(angle);
            angleVelocity += angleAcceleration * dt;
            angleVelocity *= Math.pow(dampingPerSec, dt);
            angle += angleVelocity * dt;

            if (angle > maxAngle) { angle = maxAngle; angleVelocity = 0; }
            if (angle < -maxAngle) { angle = -maxAngle; angleVelocity = 0; }
        }

        pendulum.style.transform = `rotate(${angle}rad)`;
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
})();