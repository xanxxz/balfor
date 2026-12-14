import { permanentRedirect } from "next/navigation";
import { withBasePath } from "@/lib/public-path";

export default function Page() {
  permanentRedirect(withBasePath("/about/#production-process"));
}
