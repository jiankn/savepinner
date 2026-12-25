const sizes = [
  ["Original", "1,159 × 1,351", "117.6 KB"],
  ["736x", "735 × 857", "67.3 KB"],
  ["564x", "564 × 657", "44.0 KB"],
  ["Thumbnail", "236 × 275", "11.2 KB"],
];

export default function ImageSizeExamples() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6" aria-labelledby="image-size-examples">
      <h2 id="image-size-examples" className="text-3xl font-bold tracking-tight text-brand-ink">
        Original or thumbnail? Compare the same Pin
      </h2>
      <p className="mt-4 leading-7 text-gray-700">
        For a reference board, a thumbnail may be enough. To read small text in a pattern or recipe,
        choose Original. Here are the four JPEG files we measured from one public Pin in December 2026.
      </p>
      <table className="my-6 w-full text-left text-sm tabular-nums sm:text-base">
        <caption className="sr-only">Actual dimensions and download sizes for one photo Pin</caption>
        <thead className="bg-brand-blush text-brand-ink">
          <tr>
            {["Option", "Pixels", "File size"].map((label) => (
              <th key={label} scope="col" className="px-2 py-3 last:text-right sm:px-4">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizes.map(([label, pixels, size]) => (
            <tr key={label} className="border-b border-rose-100 text-gray-700">
              <th scope="row" className="px-2 py-3 font-semibold sm:px-4">{label}</th>
              <td className="px-2 py-3 sm:px-4">{pixels}</td>
              <td className="px-2 py-3 text-right sm:px-4">{size}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="leading-7 text-gray-700">
        The size label is approximate. The 736x file above was 735 pixels wide. In another Pin we checked,
        only a 1,080 × 1,920 PNG was available. Check the buttons for your Pin’s actual choices and
        file sizes when available.
      </p>
    </section>
  );
}
