import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import SmartphoneVideoPlayer from '@/components/SmartphoneVideoPlayer'
import { getSchedule } from '@/lib/content/schedule'
import { nextOfficialMatch } from '@/lib/nextOfficialMatch'

export const revalidate = 300

const matchDate = new Intl.DateTimeFormat('ja-JP', {
  month: 'long', day: 'numeric', weekday: 'short', timeZone: 'Asia/Tokyo',
})

export default async function Home() {
  const match = nextOfficialMatch(await getSchedule())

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

      <div className="mx-auto max-w-6xl px-5 pt-6 pb-12 sm:px-8 sm:pt-10 lg:pb-20">
        <section aria-labelledby="next-match" className="border-l-4 border-amber-400 bg-[#161715] px-5 py-5 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 id="next-match" className="text-sm font-bold text-amber-300">次の公式戦</h2>
            <Link href="/matches" className="inline-flex min-h-9 items-center gap-2 text-sm text-stone-300 underline-offset-4 hover:underline">
              試合予定・結果 <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {match ? (
            <div className="mt-3 grid items-end gap-4 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs text-stone-400">{match.competition || match.title}</p>
                <p className="mt-1 break-words text-2xl font-bold text-stone-50 sm:text-4xl">
                  {match.opponent ? <><span className="mr-2 font-garamond text-lg italic text-amber-300">vs</span>{match.opponent}</> : '対戦相手未定'}
                </p>
              </div>
              <div className="space-y-2 text-sm text-stone-300">
                <p className="flex items-center gap-2"><CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={match.date}>{matchDate.format(new Date(match.date + 'T12:00:00+09:00'))}</time>
                  {match.start ? match.start + ' キックオフ' : '時間未定'}
                </p>
                <p className="flex items-center gap-2"><MapPin size={16} aria-hidden="true" />{match.location || '会場未定'}</p>
              </div>
            </div>
          ) : <p className="mt-3 text-stone-200">次の公式戦は、日程が決まり次第お知らせします。</p>}
        </section>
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
