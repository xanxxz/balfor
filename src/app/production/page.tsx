import Link from "next/link";

import { withBasePath } from "@/lib/public-path";

export default function ProductionPage() {
  const aboutPath = withBasePath("/about/");

  return (
    <main>
      <meta httpEquiv="refresh" content={`0;url=${aboutPath}`} />
      <p>
        Страница производства теперь находится в разделе «О компании».{" "}
        <Link href="/about">Перейти</Link>
      </p>
    </main>
  );
}
