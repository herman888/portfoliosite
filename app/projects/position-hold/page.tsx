"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "../../cinematic-theme.module.css";

export default function PositionHoldProject() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll(`.${styles.reveal}`);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    const nav = root.querySelector(`.${styles.topbar}`);
    const progress = root.querySelector(`.${styles.scrollProgress}`) as HTMLElement | null;
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && docH > 0) {
        progress.style.width = `${Math.min(100, (y / docH) * 100)}%`;
      }
      if (nav) {
        if (y > lastY && y > 140) {
          nav.classList.add(styles.navHidden);
        } else {
          nav.classList.remove(styles.navHidden);
        }
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.pageRoot}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.brand}>
            <span className={styles.dot}></span> HERMAN ISAYENKA
          </div>
          <nav className={styles.links}>
            <Link href="/#projects">PROJECTS</Link>
            <a href="mailto:herman@my.yorku.ca">EMAIL</a>
            <a href="https://github.com/herman888">GITHUB</a>
          </nav>
        </div>
        <div className={styles.scrollProgress}></div>
      </header>

      <section className={styles.projectHero}>
        <video
          className={styles.heroVideo}
          src="/projects/position-hold/sitl-120m.mp4"
          poster="/projects/position-hold/sitl-120m.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className={`${styles.projectHeroInner} ${styles.container}`}>
          <Link className={styles.back} href="/#projects">
            ← ALL PROJECTS
          </Link>
          <h1>GNSS-Denied Position Hold</h1>
        </div>
      </section>

      <div className={styles.container}>
        <div className={`${styles.terminalLine} ${styles.reveal}`}>
          <span>POSITION HOLD — 38 BENCH POINTS, NO GNSS, NO GPU</span>
          <span className={styles.cursor}></span>
        </div>

        {/* ========== PROBLEM ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>01 — Problem</div>
          <h2>Holding Position Without GNSS</h2>
          <p>
            Jamming and spoofing take GNSS away, and a drone that can&apos;t
            hold its position can&apos;t observe, relay, or land safely. The
            usual fix is more hardware — dedicated AI accelerators and extra
            sensors — but that&apos;s added weight, cost, and supply-chain
            risk on every airframe in a fleet that needs to scale. We set out
            to solve it in software instead, on hardware that was already
            flying.
          </p>
          <ul className={styles.specList}>
            <li><span className={styles.k}>EVENT</span><span className={styles.v}>Red Team Hackathon Grand Final, Nov 2026</span></li>
            <li><span className={styles.k}>TEAM</span><span className={styles.v}>SHARQ — Evan Liem, Herman Isayenka, Max Isayenka, Kevin He, Ben Tran-Pugh</span></li>
          </ul>
        </section>

        {/* ========== METHOD ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>02 — Method</div>
          <h2>Vision-Only Position Hold</h2>
          <p>
            The drone&apos;s downward camera runs at{" "}
            <strong>1280×720, 60fps</strong>, timestamped at the end of every
            frame. Before any image processing happens, the gyro predicts
            where the saved ground reference should appear next. From there,
            roughly <strong>2,300 ground points</strong> get matched by
            brightness, coarse to fine, with sixteen row bands correcting for
            rolling shutter as the frame scans. A trust gate checks that both
            the match score and the tilt spread pass on every single frame —
            if either one fails, the system reports{" "}
            <strong>NOT READY</strong> and the sticks go neutral rather than
            risk acting on a bad correction.
          </p>
          <div className={styles.imgFrame} style={{ maxWidth: 560, margin: "20px auto" }}>
            <video
              src="/projects/position-hold/ground-tracking.mp4"
              controls
              playsInline
              preload="metadata"
              style={{ width: "100%", display: "block" }}
            />
            <div className={styles.cap}>
              ~2,300 GROUND POINTS MATCHED — GREEN KEPT, RED THROWN OUT — ESTIMATE VS TRUTH
            </div>
          </div>
          <p>
            Every matched point votes, so the method holds up over plain
            grass, not just high-texture terrain, and the reference view
            re-saves itself after any long move. Final position output
            converts pixels to metres using barometer height, and roll/pitch
            commands go straight to Betaflight over MSP.
          </p>
          <ul className={styles.specList}>
            <li><span className={styles.k}>CAMERA</span><span className={styles.v}>1280×720 @ 60fps, downward-facing</span></li>
            <li><span className={styles.k}>PROCESSING</span><span className={styles.v}>CPU only — no GPU, no neural net, no training data</span></li>
            <li><span className={styles.k}>TRACKING</span><span className={styles.v}>~2,300 ground points, brightness-based direct alignment</span></li>
            <li><span className={styles.k}>ROLLING SHUTTER</span><span className={styles.v}>16 row-band correction</span></li>
            <li><span className={styles.k}>OUTPUT</span><span className={styles.v}>Pixel-to-metre via barometer height, roll/pitch over MSP</span></li>
          </ul>
        </section>

        {/* ========== SIMULATION ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>03 — Simulation</div>
          <h2>ArduPilot SITL Results</h2>
          <p>
            We didn&apos;t get a scored flight on the day, so this part is
            simulation only. Kevin ran the method in ArduPilot SITL at{" "}
            <strong>120m altitude</strong> with <strong>4–7 m/s wind</strong>.
            Every hold — <strong>12 out of 12</strong> — stayed within 2m of
            the starting point, comfortably inside the competition&apos;s 3m
            scoring limit. The hero clip above is that same simulation run —
            camera view, match scores, and true distance from the hold point,
            all live.
          </p>
        </section>

        {/* ========== BENCH ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>04 — Bench</div>
          <h2>Live Bench Testing</h2>
          <p>
            With camera and IMU running live together, the real aircraft was
            calibrated, carried, covered, and power-cycled through every
            judged test ahead of the final.
          </p>
          <ul className={styles.specList}>
            <li><span className={styles.k}>CARRY 0.5–1.5M</span><span className={styles.v}>held within 0.25m</span></li>
            <li><span className={styles.k}>3M LOOP</span><span className={styles.v}>returned within 0.3m of the start point</span></li>
            <li><span className={styles.k}>RAISED 0.5M</span><span className={styles.v}>height change within 0.15m</span></li>
            <li><span className={styles.k}>LENS COVERED</span><span className={styles.v}>NOT READY within 1 second, sticks neutral</span></li>
            <li><span className={styles.k}>SCORE</span><span className={styles.v}>38 bench points, nothing added to the stock drone</span></li>
          </ul>
        </section>

        {/* ========== WHAT BROKE ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>05 — What Broke</div>
          <h2>Failure Modes &amp; Recovery</h2>
          <p>
            The bottom-facing camera wouldn&apos;t connect, so we swapped in
            the forward camera and redid the benchmarks against it. The
            ArduPilot route needed a compass and a same-day re-tune with only
            default parameters to work from, so we switched to stock
            Betaflight instead — using its already-tuned control loops and
            sending it angle commands directly. Then our own aircraft&apos;s
            flight controller died, and the backup radio link failed right
            after. With two hours left, we reflashed the same software onto a
            borrowed stock drone and banked our points on that.
          </p>
        </section>

        {/* ========== NEXT ========== */}
        <section className={`${styles.psection} ${styles.reveal}`}>
          <div className={styles.ptag}>06 — Next</div>
          <h2>What&apos;s Next</h2>
          <ul className={styles.specList}>
            <li><span className={styles.k}>TODAY (PROVEN)</span><span className={styles.v}>38 bench points on a borrowed stock drone</span></li>
            <li><span className={styles.k}>NEXT (HARDEN)</span><span className={styles.v}>higher altitudes, yaw-tolerant holds, wider wind envelope</span></li>
            <li><span className={styles.k}>THEN (FLEET)</span><span className={styles.v}>point observation, radio relay, precision landing for Betaflight fleets in service</span></li>
          </ul>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={styles.ping}></div>
        Herman Isayenka
      </footer>
    </div>
  );
}
