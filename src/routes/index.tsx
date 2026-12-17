import { createFileRoute } from "@tanstack/react-router";

const title = "lapang.in — Booking lapangan futsal & badminton di Makassar";
const description =
  "Cari dan pesan lapangan futsal dan badminton di Makassar: pilih tanggal, pilih jam, lihat total harga.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The whole app is the self-contained file public/lapangin.html; this route only frames it.
function Index() {
  return <iframe src="/lapangin.html" title="lapang.in" className="block h-dvh w-full border-0" />;
}
