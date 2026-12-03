export default function Statement() {
  return (
    <section className="statement" aria-label="What we stand for">
      <svg className="line line--cyan" viewBox="0 0 900 700" fill="none" aria-hidden="true">
        <path data-draw pathLength={1000} d="M950 60 C640 -40 220 30 170 320 C130 590 520 720 700 560 C830 440 760 270 680 330 C590 400 640 600 420 730" />
      </svg>
      <h2 className="giant" data-rise>
        Your idea, <em>built and working.</em>
      </h2>
    </section>
  );
}
