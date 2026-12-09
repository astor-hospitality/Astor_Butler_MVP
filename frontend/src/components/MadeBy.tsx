/**
 * Credit plate: stays in the middle of the window on every page, above everything (preloader, player, Clio).
 * The plate itself lets clicks through; only the link to asuras.xyz can be clicked.
 */
export function MadeBy() {
  return (
    <div className="made-by pointer-events-none fixed inset-0 z-[90] grid place-items-center px-4" role="note">
      <p className="pointer-events-none max-w-full bg-white px-4 py-2 text-center font-black uppercase leading-tight text-ink shadow-[0_0_0_1px_rgba(0,0,0,0.12)] [font-size:clamp(0.8125rem,2.4vw,1.125rem)]">
        <span>Сайт сделал </span>
        <a
          href="https://asuras.xyz/"
          target="_blank"
          rel="noopener"
          className="pointer-events-auto underline decoration-2 underline-offset-4 hover:text-red"
        >
          Asuras
        </a>
        <br />
        <a
          href="https://t.me/ramiiires"
          target="_blank"
          rel="noopener"
          className="pointer-events-auto normal-case hover:text-red"
        >
          @ramiiires
        </a>{" "}
        <a
          href="https://t.me/BryxOG"
          target="_blank"
          rel="noopener"
          className="pointer-events-auto normal-case hover:text-red"
        >
          @BryxOG
        </a>
      </p>
    </div>
  );
}
