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
        <a href={links.zoeirometro} aria-label={t.open}>
          {/* no telefone entra um print feito em tela de telefone: o de
              desktop encolhido fica ilegível */}
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={asset('/prints/inicio-mobile.webp')}
              width={780}
              height={1200}
            />
            <img
              src={asset('/prints/inicio.webp')}
              alt={t.shotAlt}
              width={1280}
              height={760}
              loading="lazy"
            />
          </picture>
        </a>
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
            <a className={s.ghost} href={links.zoeirometroRepo}>
              {t.code}
            </a>
          </p>
        </div>

        <div>
          <h3 className={s.examsTitle}>{t.examsTitle}</h3>
          <ol className={s.exams}>
            {t.exams.map((exam) => (
              <li key={exam.name}>
                <span className={s.examName}>{exam.name}</span>
                <span className={s.examWhat}>{exam.what}</span>
                <span className={s.weight}>
                  <span className="sr-only">{t.weightLabel} </span>
                  {exam.weight}
                  <small> {t.points}</small>
                </span>
                {/* o comprimento da barra é o peso do exame na nota */}
                <span className={s.track} aria-hidden>
                  <span style={{ width: `${(exam.weight / heaviest) * 100}%` }} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <figure className={s.card}>
        <a href={links.laudo}>
          <img src={links.carteirinha} alt={t.cardAlt} width={600} height={340} loading="lazy" />
        </a>
        <figcaption>{t.cardCaption}</figcaption>
      </figure>
    </section>
  )
}
