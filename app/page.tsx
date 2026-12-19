import { RedirectPage } from "@/components/redirect-page"
import { absoluteUrl } from "@/lib/site"

export default function RootPage() {
  return <RedirectPage to={absoluteUrl("/he")} />
}
