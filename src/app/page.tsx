import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SmartphoneVideoPlayer from '@/components/SmartphoneVideoPlayer'
import { getSchedule } from '@/lib/content/schedule'
import { nextOfficialMatch } from '@/lib/nextOfficialMatch'

export const revalidate = 300

const matchDate = new Intl.DateTimeFormat('ja-JP', {
  month: 'numeric', day: 'numeric', timeZone: 'Asia/Tokyo',
})
const matchWeekday = new Intl.DateTimeFormat('ja-JP', {
  weekday: 'long', timeZone: 'Asia/Tokyo',
})

export default async function Home() {
  const match = nextOfficialMatch(await getSchedule())
  const matchDay = match ? Date.parse(match.date + 'T12:00:00+09:00') : undefined

  return (
    <div className="bg-black">
      <section aria-labelledby="club-name" className="border-b border-amber-300/20 bg-[radial-gradient(ellipse_at_75%_45%,#242014_0%,#12120f_38%,#080909_75%)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-8 sm:gap-10 sm:px-8 lg:py-14">
          <div>
            <p className="mb-3 text-xs font-semibold text-amber-300 sm:text-sm">FUTSAL CLUB</p>
            <h1 id="club-name" className="font-garamond text-[clamp(2.4rem,8vw,6rem)] leading-[0.86] font-bold tracking-tight text-stone-50">
              GENS<br />ICHIHARA
            </h1>
            <p className="mt-4 font-garamond text-base italic text-stone-200 sm:text-2xl">Switch Zero, Fight Hard.</p>
            <p className="mt-1 text-xs text-stone-400 sm:text-sm">0秒切替・最強球際</p>
          </div>
          <Image src="/logo-gens-final.svg" alt="GENS ICHIHARAのエンブレム" width={384} height={384} priority
            className="aspect-square w-[34%] max-w-80 object-cover" />
        </div>
      </section>

      <section aria-labelledby="next-match" className="border-t-2 border-[#a78a53] bg-[#eeeee5] text-[#171812]">
        <div className="mx-auto max-w-6xl px-5 pt-2 pb-5 sm:px-8 sm:pt-3 sm:pb-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-[#bcbdb1]">
            <h2 id="next-match" className="text-sm font-bold">次の公式戦</h2>
            <Link href="/matches" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
              試合予定・結果 <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {match ? (
            <div className="mt-4 grid items-center gap-4 md:grid-cols-[auto_minmax(0,1fr)] md:gap-8">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 md:block">
                <time dateTime={match.date} className="text-5xl leading-none font-bold tracking-tighter tabular-nums md:text-7xl">
                  {matchDate.format(matchDay)}
                </time>
                <p className="flex flex-wrap gap-x-2 text-sm font-semibold md:mt-2">
                  <span>{matchWeekday.format(matchDay)}</span>
                  <span>{match.start ? match.start + ' キックオフ' : '時間未定'}</span>
                </p>
              </div>
              <div className="min-w-0 md:border-l md:border-[#bcbdb1] md:pl-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,auto)] lg:items-end lg:gap-x-6">
                <div>
                  <p className="text-xs font-medium text-stone-600">{match.competition || match.title}</p>
                  <p className="mt-1 text-2xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-3xl">
                    {match.opponent ? <><span className="mr-2 text-base italic text-[#6b603f]">vs</span>{match.opponent}</> : '対戦相手未定'}
                  </p>
                </div>
                <p className="mt-1 text-sm text-stone-600 lg:max-w-64 lg:text-right">{match.location || '会場未定'}</p>
              </div>
            </div>
          ) : <p className="mt-4 text-stone-700">次の公式戦は、日程が決まり次第お知らせします。</p>}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:pb-20">
        <nav aria-label="チームへの申し込み" className="mt-3 grid gap-3 sm:grid-cols-2">
          <Link href="/contact?category=practice#inquiry" className="flex items-center justify-between gap-3 bg-amber-300 px-5 py-4 font-semibold text-black hover:bg-amber-200">
            練習に参加したい <ArrowRight size={19} aria-hidden="true" />
          </Link>
          <Link href="/contact?category=match#inquiry" className="flex items-center justify-between gap-3 border border-stone-600 px-5 py-4 font-semibold text-stone-100 hover:border-amber-300">
            練習試合を申し込みたい <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </nav>
      </div>

      {/* チーム紹介セクション */}
      <section className="pt-0 pb-10 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="font-garamond font-bold text-3xl lg:text-4xl gold-gradient mb-6">
              GENS SPIRIT
            </h2>
            <p className="font-garamond text-2xl text-gray-300 leading-relaxed">
              献身・誠実・尊重・感謝<br />
              勝利に偶然などない<br />
              本気の先へ
            </p>
          </div>
        </div>
      </section>

      {/* ギャラリーセクション */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-5">
            <h2 className="font-garamond font-bold text-3xl lg:text-4xl gold-gradient mb-4">
              Movie Gallery
            </h2>
          </div>

          <SmartphoneVideoPlayer />
        </div>
      </section>
    </div>
  )
}
