import { Loading } from '@/ui/kit'
import { Page } from '@/ui/Site'
import '@/styles/atlas.css'
/** The text a page of the atlas was delivered with. It stays readable until the live page takes its place. */
const sheet = document.querySelector('#root > main[data-paper]'), text = sheet?.innerHTML ?? '', where = location.href.split(/[?#]/)[0]
export function Paper({ accent }: { accent?: string }) {
  const on = text && location.href.split(/[?#]/)[0] === where && !location.hash
  return <Page className="topic thing" accent={accent}><section className="film wait"><Loading>Opening the page</Loading></section>{on && <div className="paper" dangerouslySetInnerHTML={{ __html: text }} />}</Page>
}
