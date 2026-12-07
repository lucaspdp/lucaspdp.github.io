import type { Content } from '@/content'
import type { GithubData } from '@/lib/github'
import { asset, links } from '@/lib/site'
import Tilt from './Tilt'
import s from './Zoeirometro.module.css'

type Props = { t: Content['zoeirometro']; github: GithubData }

export default function Zoeirometro({ t, github }: Props) {
  const heaviest = Math.max(...t.exams.map((exam) => exam.weight))

  return (
    <section id="zoeirometro" className={s.section}>
      <header className={s.head}>
        <p className={s.kind}>{t.kind}</p>
        <h2 className={`display ${s.title}`}>Zoeirômetro</h2>
        <p className={s.tagline}>{t.tagline}</p>
      </header>

      <Tilt className={s.shot}>
        <img
          src={asset('/zoeirometro/inicio.webp')}
          alt={t.shotAlt}
          width={1280}
          height={760}
          loading="lazy"
        />
      </Tilt>

      <div className={s.columns}>
        <div className={s.text}>
          {t.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <p className={s.numbers}>
            {t.stars(github.stars)}
            <br />
            {github.languages.map((l) => `${l.name} ${l.share}%`).join(', ')}
          </p>

          <p className={s.actions}>
            <a className={s.primary} href={links.zoeirometro}>
              {t.open}
            </a>
            <a href={links.zoeirometroRepo}>{t.code}</a>
          </p>
        </div>

        <div>
          <h3 className={s.examsTitle}>{t.examsTitle}</h3>
          <ol className={s.exams}>
            {t.exams.map((exam) => (
              <li key={exam.name}>
                <span className={s.examName}>{exam.name}</span>
                <span className={s.examWhat}>{exam.what}</span>
                <span className={s.weight}>{exam.weight}</span>
                <span className={s.bar} style={{ width: `${(exam.weight / heaviest) * 100}%` }} />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <figure className={s.card}>
        <a href={links.laudo}>
          <img src={links.carteirinha} alt={t.cardAlt} width={520} loading="lazy" />
        </a>
        <figcaption>{t.cardCaption}</figcaption>
      </figure>
    </section>
  )
}
