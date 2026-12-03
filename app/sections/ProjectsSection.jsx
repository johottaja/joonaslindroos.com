'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import Image from 'next/image'
import ProjectDate from '@/components/ProjectDate.jsx'
import { featuredProjects as projects } from '../../content/projects'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsSection() {
    const sectionRef = useRef(null)
    const containerRef = useRef(null)
    const headingRef = useRef(null)
    const cardRefs = useRef([])
    const manRef = useRef(null)
    const mountainsRef = useRef(null)
    const bgFillRef = useRef(null)
    const progressRef = useRef(null)
    const progressWrapperRef = useRef(null)
    const mountainsTweenRef = useRef(null)
    const manTweenRef = useRef(null)

    // Duration constants in viewport-height units (used for section height and scroll animations)
    const HEADING_DURATION_VH = 1
    const APPEAR_DURATION_VH = 0.9
    const DISAPPEAR_DURATION_VH = 0.6
    const CARD_TOTAL_DURATION_VH = APPEAR_DURATION_VH + DISAPPEAR_DURATION_VH
    const CARD_OVERLAP_VH = 0.5
    const EXTRA_TAIL_SPACE_VH = 1

    const sectionHeightVh =
        HEADING_DURATION_VH +
        (projects.length - 1) * (CARD_TOTAL_DURATION_VH - CARD_OVERLAP_VH) +
        CARD_TOTAL_DURATION_VH +
        EXTRA_TAIL_SPACE_VH
    const sectionHeight = `calc(100lvh * ${sectionHeightVh})`
    const PROGRESS_BAR_MARGIN_VH = 1 // 60vh: fade in/out over first/last 60% of viewport

    useEffect(() => {
        const section = sectionRef.current
        const container = containerRef.current
        const heading = headingRef.current
        const cards = cardRefs.current
        const man = manRef.current
        const mountains = mountainsRef.current
        const bgFill = bgFillRef.current
        const progressBar = progressRef.current
        const progressWrapper = progressWrapperRef.current

        if (!section || !container || !heading || cards.length === 0) return

        const viewportHeight = document.documentElement.clientHeight
        const viewportWidth = document.documentElement.clientWidth

        const headingDuration = viewportHeight * HEADING_DURATION_VH
        const appearDuration = viewportHeight * APPEAR_DURATION_VH
        const disappearDuration = viewportHeight * DISAPPEAR_DURATION_VH
        const cardTotalDuration = viewportHeight * CARD_TOTAL_DURATION_VH
        const cardOverlap = viewportHeight * CARD_OVERLAP_VH

        // Heading fade-in timeline - takes full 100vh
        const headingTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: `+=${headingDuration}`,
                scrub: true,
            }
        })

        // Phase 1: Fade in and move to middle, 10% right
        headingTimeline.fromTo(
            heading,
            { opacity: 0, y: 100, x: viewportWidth > 640 ? '20%' : '0%' },
            { opacity: 1, y: 100, x: viewportWidth > 640 ? '20%' : '0%', ease: 'power2.out', duration: 0.5 }
        )

        // Phase 2: Slide from 10% right to centered (x = 0)
        headingTimeline.to(heading, {
            x: 0,
            y: 0,
            ease: 'power2.inOut',
            duration: 0.5,
        })

        // Section scroll progress bar
        if (progressBar && progressWrapper) {
            gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' })
            gsap.set(progressWrapper, { opacity: 0 })

            const startProgress = PROGRESS_BAR_MARGIN_VH / sectionHeightVh
            const endProgress = Math.max(startProgress, (sectionHeightVh - PROGRESS_BAR_MARGIN_VH) / sectionHeightVh)

            ScrollTrigger.create({
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                onUpdate: (self) => {
                    const p = self.progress
                    // Opacity: fade in over first 30vh, fade out over last 30vh
                    let opacity = 1
                    if (p <= startProgress) {
                        opacity = startProgress > 0 ? p / startProgress : 1
                    } else if (p >= endProgress) {
                        opacity = endProgress < 1 ? (1 - p) / (1 - endProgress) : 1
                    }
                    progressWrapper.style.opacity = String(opacity)
                    // Fill: 0–1 over the middle range only
                    const fill = p <= startProgress ? 0 : p >= endProgress ? 1 : (p - startProgress) / (endProgress - startProgress)
                    progressBar.style.transform = `scaleX(${fill})`
                },
            })
        }

        // Subtle looping shake for background layers - start paused, resume when visible
        if (mountains) {
            mountainsTweenRef.current = gsap.to(mountains, {
                x: '+=5',
                y: '+=3',
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                paused: true,
            })
        }

        if (man) {
            manTweenRef.current = gsap.to(man, {
                x: '-=10',
                y: '+=10',
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                paused: true,
            })
        }

        const bgObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                mountainsTweenRef.current?.resume()
                manTweenRef.current?.resume()
                man?.classList.remove('invisible')
                mountains?.classList.remove('invisible')
                bgFill?.classList.remove('invisible')
            } else {
                mountainsTweenRef.current?.pause()
                manTweenRef.current?.pause()
                man?.classList.add('invisible')
                mountains?.classList.add('invisible')
                bgFill?.classList.add('invisible')
            }
        }, { threshold: 0 })

        if (section) bgObserver.observe(section)

        // Animation timeline for each card: appear from horizon, then move to corner and fade out
        cards.forEach((card, index) => {
            // Unique initial state per card (random X, from \"horizon\" below viewport)
            gsap.set(card, {
                z: -2000, 
                scale: 0.4, 
                opacity: 0,
                rotateX: 20,
                rotateY: 45,
                x: (Math.random() - 1) * viewportWidth,
                y: viewportHeight * 1.5
            })

            const cardStartOffset = headingDuration + (index * (cardTotalDuration - cardOverlap))
            const disappearEndOffset = cardStartOffset + cardTotalDuration

            // Card-specific scroll-controlled timeline (both phases)
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: `top+=${cardStartOffset}px top`,
                    end: `top+=${disappearEndOffset}px top`,
                    scrub: true,
                }
            })

            // Phase 1: Appear from horizon into center
            tl.to(card, {
                scale: 1,
                z: 0,
                opacity: 1,
                rotateX: 0,
                rotateY: 0,
                x: 0,
                y: 0,
                ease: 'power2.out',
                duration: appearDuration / cardTotalDuration, // normalized within timeline
            })

            // Phase 2: Move to bottom right corner and fade out
            const cardWidth = card.offsetWidth
            const cardHeight = card.offsetHeight
            // Card center target so right/bottom edges are ~100px from screen edges
            const rightOffset = (viewportWidth - cardWidth / 2) - ((viewportWidth > 640) ? (viewportWidth / 2) : 0)
            const bottomOffset = (viewportHeight - 100 - cardHeight / 2) - (viewportHeight / 2)

            tl.to(card, {
                x: rightOffset,
                y: bottomOffset,
                scale: 0.3,
                opacity: 0,
                rotateZ: 15,
                ease: 'power2.in',
                duration: disappearDuration / cardTotalDuration,
            })
        })

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
            bgObserver.disconnect()
            mountainsTweenRef.current?.kill()
            manTweenRef.current?.kill()
        }
    }, [])

    return (
        <section ref={sectionRef} id="work" className="w-full relative" style={{ height: sectionHeight }}>
            <div className="fixed top-0 left-0 w-full h-lvh -z-70">
            <Image 
                ref={manRef}
                src="/images/sysiphus_projects/man_sat.png"
                alt=""
                fill
                sizes="100vw"
                className="absolute object-contain object-bottom w-full -z-70 scale-110 pointer-events-none select-none invisible"
                style={{ willChange: 'transform', z: 0, WebkitTransform: 'translateZ(0)', WebkitBackfaceVisibility: 'hidden' }}
            />
            </div>
            <div className="fixed top-0 left-0 w-full h-lvh -z-79">
            <Image
                ref={mountainsRef}
                src="/images/sysiphus_projects/mountains_sat.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover -z-79 scale-102 pointer-events-none select-none h-full"
                style={{ willChange: 'transform', z: 0, WebkitTransform: 'translateZ(0)', WebkitBackfaceVisibility: 'hidden' }}
            />
            </div>
            <div className="fixed top-0 left-0 w-full h-lvh -z-80">
            <Image 
                ref={bgFillRef}
                src="/images/sysiphus_projects/sky_2_sat.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover -z-80 pointer-events-none select-none invisible h-full"
                style={{ z: 0, WebkitTransform: 'translateZ(0)', WebkitBackfaceVisibility: 'hidden' }}
            />
            </div>

            {/* Scroll progress bar - outside transformed container so fixed centers in viewport */}
            <div
                ref={progressWrapperRef}
                className="fixed top-[68px] left-1/2 -translate-x-1/2 w-11/12 max-w-4xl h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm -z-70"
            >
                <div
                    ref={progressRef}
                    className="h-full bg-white rounded-full origin-left"
                    style={{ transform: 'scaleX(0)' }}
                />
            </div>

            {/* Sticky container for cards */}
            <div 
                ref={containerRef}
                className="sticky top-0 left-0 w-full h-screen z-10 flex flex-col items-center justify-center overflow-hidden sm:translate-x-[-10%]"
                style={{ perspective: '1000px' }}
            >
                {/* Heading */}
                <h1 
                    ref={headingRef}
                    className="text-3xl md:text-6xl font-bold text-white mb-8 text-shadow-lg font-newamsterdam tracking-wider will-change-transform"
                >
                    Built along the way
                </h1>

                {/* Cards container with perspective */}
                <div 
                    className="relative w-full max-w-4xl h-[23rem] md:h-[28rem] pointer-events-none -z-72"
                    style={{ transformStyle: 'preserve-3d', willChange: 'transform', WebkitTransform: 'translateZ(0)', WebkitBackfaceVisibility: 'hidden' }}
                >
                    {projects.map((project, index) => {
                        const Tag = project.external ? 'a' : Link
                        const linkProps = project.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : { prefetch: false }

                        return (
                            <Tag
                                key={project.id}
                                ref={el => cardRefs.current[index] = el}
                                href={project.href}
                                {...linkProps}
                                className="absolute inset-x-0 top-0 mx-auto w-[19rem] md:w-[28rem] flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-neutral-950/90 shadow-2xl font-sans tracking-normal text-left group pointer-events-auto"
                                style={{
                                    transformStyle: 'preserve-3d',
                                    willChange: 'transform',
                                }}
                            >
                                <div className="relative h-32 md:h-48 shrink-0 overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 768px) 304px, 448px"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent" />
                                </div>
                                <div className="flex flex-col gap-2 p-4 md:p-5">
                                    <div className="flex items-center justify-between gap-3 text-xs text-white/60">
                                        <ProjectDate iso={project.date} />
                                        <span className="shrink-0 text-white/80 group-hover:text-white transition-colors">
                                            {project.linkLabel} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">{project.external ? '↗' : '→'}</span>
                                        </span>
                                    </div>
                                    <h3 className="font-newamsterdam text-2xl md:text-3xl tracking-wide text-white leading-none">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm leading-snug text-white/85">{project.what}</p>
                                    <p className="text-xs md:text-[13px] leading-snug text-white/60">
                                        <span className="mr-1.5 text-[10px] uppercase tracking-[0.14em] text-white/40">How</span>
                                        {project.how}
                                    </p>
                                    <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Stack">
                                        {project.stack.map(tech => (
                                            <li key={tech} className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/80">{tech}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Tag>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
