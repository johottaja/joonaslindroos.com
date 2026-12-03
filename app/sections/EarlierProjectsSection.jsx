import Link from 'next/link'
import ProjectDate from '@/components/ProjectDate.jsx'
import { earlierProjects } from '../../content/projects'

const years = earlierProjects.map(p => Number(p.date.slice(0, 4)))
const span = `${Math.min(...years)}–${Math.max(...years)}`

export default function EarlierProjectsSection() {
  return (
    <section id="earlier" aria-labelledby="earlier-heading" className="relative bg-neutral-950 px-4 pt-32 pb-24 md:pt-44 md:pb-32 font-sans">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Earlier work · {span}</p>
        <h2 id="earlier-heading" className="mt-3 font-newamsterdam text-5xl md:text-7xl tracking-wider text-white">
          The first hills
        </h2>
        <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-white/70">
          Long before machine learning, I was building games, animations and web apps for the fun of it.
          Every one was a little steeper than the last, and most of them still run.
        </p>

        <ol className="mt-16">
          {earlierProjects.map((project, i) => {
            const Tag = project.external ? 'a' : Link
            const linkProps = project.external ? { target: '_blank', rel: 'noopener noreferrer' } : { prefetch: false }
            const last = i === earlierProjects.length - 1

            return (
              <li key={project.id} className="grid md:grid-cols-[7rem_1fr] md:gap-x-10">
                <span aria-hidden="true" className="hidden md:block pt-0.5 text-right font-newamsterdam text-3xl tracking-wider text-white/35">
                  {project.date.slice(0, 4)}
                </span>
                <div className={`relative border-l pl-6 md:pl-8 ${last ? 'border-transparent pb-0' : 'border-white/15 pb-12'}`}>
                  <span aria-hidden="true" className="absolute -left-[5px] top-2.5 size-[9px] rounded-full bg-white/70 ring-4 ring-neutral-950" />
                  {last ? <span aria-hidden="true" className="absolute left-0 top-0 h-4 border-l border-white/15" /> : null}
                  <ProjectDate iso={project.date} className="text-xs text-white/50" />
                  <h3 className="mt-1">
                    <Tag href={project.href} {...linkProps} className="group inline-flex items-baseline gap-2 text-xl md:text-2xl font-semibold text-white hover:text-white/80 transition-colors">
                      {project.title}
                      <span className="text-sm font-normal text-white/50 group-hover:text-white/80 transition-colors">
                        {project.linkLabel} <span aria-hidden="true">{project.external ? '↗' : '→'}</span>
                      </span>
                    </Tag>
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-white/70">{project.what}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                    {project.stack.map(tech => (
                      <li key={tech} className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-white/60">{tech}</li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
