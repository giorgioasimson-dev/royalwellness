// Statement met kleine lotusbladen tussen de woorden (blueprint "Statement with inline thumbnails").
// Woorden van Royal zelf: persoonlijke aandacht, pure producten, oprechte focus op welzijn (docs/CONTENT.md).
function Petal() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.12em] inline-block h-[0.62em] w-[0.62em] rotate-45 bg-gold-accent align-[0.02em]"
      style={{ borderRadius: "0 100% 0 100%" }}
    />
  );
}

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="reveal container-page py-[clamp(96px,14vw,200px)]">
      <h2 id="intro-title" className="sr-only">
        Over Royal Wellness Lounge
      </h2>
      <p className="max-w-[34ch] font-display text-[clamp(24px,3vw,36px)] leading-[1.3] font-medium text-brand-green md:mx-auto md:max-w-[40ch] md:text-center">
        Bij Royal draait alles om persoonlijke aandacht <Petal /> pure producten <Petal /> en een
        oprechte focus op jouw welzijn.
      </p>
    </section>
  );
}
