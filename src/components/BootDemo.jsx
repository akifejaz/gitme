import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Power, RotateCcw, X } from 'lucide-react'
import { boardArticle } from '../../userConfig.js'

const steps = ['Boot ROM', 'OpenSBI', 'U-Boot', 'seL4', 'sel4test']
const output = 'Test suite passed. 122 tests passed. 42 tests disabled.'
const done = steps.length + 1

export default function BootDemo({ port }) {
    const [phase, setPhase] = useState(0)
    const playing = phase > 0 && phase < done
    useEffect(() => {
        if (!playing) return
        const handle = window.setTimeout(() => setPhase((n) => n + 1), phase === steps.length ? 850 : 540)
        return () => clearTimeout(handle)
    }, [phase, playing])
    function start() {
        setPhase(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? done : 1)
    }
    return (
        <figure className={'demo' + (phase ? ' powered' : '') + (playing ? ' starting' : '')}>
            <div className="bench">
                <img
                    src="/bpi-f3.svg"
                    width="640"
                    height="430"
                    alt="Isometric drawing of the Banana Pi BPI-F3 board used for my seL4 port"
                    fetchpriority="high"
                />
                <svg aria-hidden="true" className="annotations" viewBox="0 0 640 430" fill="none">
                    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                        <path d="M40 69H143L211 202" />
                        <path d="M471 108L526 48H615" />
                    </g>
                    <g fill="currentColor">
                        <text x="40" y="59">
                            SpacemiT K1
                        </text>
                        <text x="615" y="38" textAnchor="end">
                            UART0
                        </text>
                    </g>
                    <g fill="var(--bright)" stroke="var(--paper)" strokeWidth="2">
                        <circle cx="211" cy="202" r="5" />
                        <circle cx="471" cy="108" r="5" />
                    </g>
                    <path
                        className="wire"
                        d="M471 108 C528 104 559 88 586 106 C623 132 621 173 589 169 C554 165 555 120 601 142 C654 168 641 317 511 352 Q443 372 448 416"
                        stroke="#ce491f"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                    />
                    <path
                        className="traffic"
                        d="M471 108 C528 104 559 88 586 106 C623 132 621 173 589 169 C554 165 555 120 601 142 C654 168 641 317 511 352 Q443 372 448 416"
                        stroke="#ffdb96"
                        strokeWidth="3.3"
                        strokeLinecap="round"
                    />
                    <g transform="translate(448 415) rotate(-5)">
                        <path
                            d="M-5 -20h10v7h-10zM-10 -14h20v19h-20z"
                            fill="#403e36"
                            stroke="#161512"
                            strokeWidth="1.3"
                        />
                        <path d="M-7 5H7v9H-7Z" stroke="#181714" strokeWidth="1.5" fill="#d5d1c4" />
                        <path d="M-4 9H-1M1 9H4" stroke="#181714" strokeWidth="2.4" />
                    </g>
                    <circle className="led" cx="156" cy="265" r="4.6" stroke="#171716" strokeWidth="1.4" />
                </svg>
                {phase > 0 && (
                    <div className="playback">
                        <div className="logHeading">
                            <span>Boot replay · 115200 baud</span>
                            <button aria-label="Close boot replay" onClick={() => setPhase(0)}>
                                <X />
                            </button>
                        </div>
                        <ol>
                            {steps.map((step, i) => (
                                <li key={step} className={phase > i ? 'reached' : ''}>
                                    {step}
                                </li>
                            ))}
                        </ol>
                        <div role="status" className="readout">
                            {phase === done ? output : steps[phase - 1] + '…'}
                        </div>
                        <a className="notesLink" href={boardArticle}>
                            Read my porting notes <ArrowUpRight />
                        </a>
                    </div>
                )}
            </div>
            <figcaption>
                <a className="portLink" href={port}>
                    Banana Pi BPI-F3 <ArrowUpRight />
                    <small>My seL4 port</small>
                </a>
                <button
                    aria-label={
                        playing ? 'Stop boot replay' : phase === done ? 'Replay seL4 boot' : 'Boot seL4'
                    }
                    className="bootKey"
                    onClick={playing ? () => setPhase(0) : start}
                >
                    {phase === done ? <RotateCcw /> : <Power />}
                    {playing ? 'Stop replay' : phase === done ? 'Replay' : 'Boot seL4'}
                </button>
            </figcaption>
        </figure>
    )
}
