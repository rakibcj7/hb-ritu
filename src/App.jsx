import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  ArrowDown,
  ArrowRight,
  CakeSlice,
  ChevronLeft,
  ChevronRight,
  Heart,
  PartyPopper,
  Sparkles,
  X,
} from 'lucide-react'

const translations = {
  bn: {
    announcement: 'বিশেষ খবর: ঋতু আরও এক বছর দারুণভাবে কাটাতে চলেছে',
    navGood: 'তোমার সুন্দর দিকগুলো', navWish: 'একটুখানি শুভকামনা', headerCta: 'আজকের দিন, তোমার নিয়মে',
    heroEyebrow: 'মহাবিশ্বের সবচেয়ে প্রিয় দিন', happy: 'শুভ', birthday: 'জন্মদিন', name: 'ঋতু',
    introBefore: 'আজকের মূল চরিত্রের এনার্জি লুকোনোর নয়।', introFocus: 'সারাদিনটা একান্তই তোমার', introAfter: '— আর কারও নয়।',
    open: 'তোমার সারপ্রাইজ খোলো', scroll: 'আরও দেখো', signatureStart: 'ভালোবাসা দিয়ে তৈরি', signatureEnd: 'আমার প্রিয় মানুষটার জন্য',
    artLabel: 'রঙিন জন্মদিনের উদযাপন', photoAlt: 'উদযাপনের জন্য সাজানো রঙিন বেলুন', forecast: 'আজকের পূর্বাভাস', rituForecast: '১০০% ঋতু',
    sticker: ['আজ', 'শুধু', 'তোমার'], floatingStart: 'একটা পুরো দিন', floatingEnd: 'শুধু তোমার জন্য', sideNote: 'এই দিন থেকেই সবকিছু আরও মজার ↗',
    tickerLabel: 'জন্মদিনের শুভেচ্ছা', ticker: ['আরও কেক', 'আরও আনন্দ', 'আরও ঋতু', 'একঘেয়ে পরিকল্পনা নয়'],
    science: 'সম্পূর্ণ বৈজ্ঞানিক তালিকা', reasonTitleStart: 'তোমার কারণে', reasonTitleEnd: 'সবকিছু আরও সুন্দর।', reasonIntro: 'আমার গবেষণায় প্রমাণিত, পক্ষপাতী ঠিকই—তবু সত্যি.',
    storyBack: 'সব সুন্দর কথায় ফিরে যাই', storyLabel: 'তোমাকে নিয়ে একটা কথা', storyNote: 'আজ, আগামীকাল, আর প্রতিটি সাধারণ দিনে—তুমি আমার কাছে ভীষণ বিশেষ।',
    cards: [
      { label: '০১ / তোমার উপস্থিতি', lines: ['তুমি এলে', 'ঘরটা যেন', 'জেগে ওঠে।'], description: 'বিরক্তিকর জায়গাও ভালো লাগে।', doodle: 'অবশ্যই ↗', paragraphs: ['তুমি কোনো ঘরে ঢুকলে, সেখানে শুধু একজন মানুষ বাড়ে না—পুরো পরিবেশটাই বদলে যায়। তোমার হাসি, তোমার গল্প, আর তোমার সেই চেনা এনার্জিতে সাধারণ একটা দিনও মনে রাখার মতো হয়ে ওঠে।', 'যে জায়গায় সবাই একটু চুপচাপ, সেখানেও তুমি সহজে আপন করে নিতে পারো। তোমার পাশে থাকলে অচেনা মুহূর্তও নিরাপদ লাগে, আর বিরক্তিকর জায়গাও ভালো লাগতে শুরু করে।', 'তাই আজকের দিনে শুধু এটুকু বলি: তুমি যেখানে থাকো, সেই জায়গাটা একটু বেশি উজ্জ্বল হয়ে ওঠে।'] },
      { label: '০২ / তোমার হাসি', lines: ['তোমার হাসিই', 'আমার প্রিয়', 'সুর।'], description: 'এক গল্প দ্বিতীয়বারও শুনব। (শুনি তো!)', doodle: 'আবার চালাও ↗', paragraphs: ['তোমার হাসির একটা অদ্ভুত ক্ষমতা আছে—আমার খারাপ দিনটাকেও একটু নরম করে দেয়। তুমি মন খুলে হাসলে মনে হয়, পৃথিবীর সব ব্যস্ততার মাঝেও আনন্দের জন্য জায়গা আছে।', 'তোমার বলা গল্প আমি আগেও শুনেছি, তবু আবার শুনতে চাই। কারণ গল্পটার চেয়েও বেশি ভালো লাগে তোমার বলার ভঙ্গি, মাঝখানে হেসে ফেলা, আর শেষে “তারপর জানো কী হলো?” বলা।', 'তোমার হাসি আমার প্রিয় সুর। এটা যেন কখনো থেমে না যায়—আর আমি যেন সবসময় তার পাশে থাকতে পারি।'] },
      { label: '০৩ / শুধু তুমি', lines: ['নিজের মতো', 'থাকাটাকেও', 'দারুণ করো।'], description: 'তোমার বিশেষ দিকগুলো কখনো বদলিও না।', doodle: '১০/১০ মানুষ ↗', paragraphs: ['তুমি নিজের মতো করে ভাবো, নিজের মতো করে ভালোবাসো, আর নিজের মতো করেই পৃথিবীটাকে দেখো। সেই আলাদা হওয়াটাই তোমাকে এত সুন্দর করে—কারও মতো হওয়ার দরকার তোমার কখনোই ছিল না।', 'তোমার ছোট ছোট অভ্যাস, অদ্ভুত রসিকতা, নিজের পছন্দে অটল থাকা—সবকিছু মিলিয়েই তুমি। এগুলো “বেশি” নয়; এগুলোই তোমার সবচেয়ে প্রিয়, সবচেয়ে সত্যি দিক।', 'নতুন বছরে আরও অনেক স্বপ্ন দেখো, নিজের জন্য জায়গা করে নাও, আর মনে রেখো—তোমার নিজের মতো হওয়াটাই তোমার সবচেয়ে বড় জাদু।'] },
    ],
    wishStamp: 'একটি ছোট্ট শুভকামনা', wishEyebrow: 'একটা ইচ্ছে করো, ঋতু', wishTitleStart: 'নতুন অধ্যায়টা', wishTitleEnd: 'তোমার মতোই হোক।',
    wishes: [
      'এই বছরটা তোমার জন্য বয়ে আনুক সেই আনন্দ—যা এক সাধারণ মঙ্গলবারকেও হঠাৎ অসাধারণ করে দেয়।',
      'বড় বড় হাসি, শান্ত সকাল, আর মনের সব ছোট্ট আশার জন্য—এই কামনা রইল।',
      'পৃথিবীটা তোমার কারণেই আরও সুন্দর। ঠিক যেমন, তেমনই থেকো—তোমার মতো আর কেউ নেই।',
    ],
    wishButton: 'আরেকটি শুভকামনা', sun: ['ভালো কিছু', 'আসছে'],
    finaleKicker: 'যাওয়ার আগে শেষ একটা কথা', finaleStart: 'তোমার মানুষ হয়ে', finaleEnd: 'থাকাই আমার প্রিয় ব্যাপার।',
    finaleDescriptionStart: 'জন্মদিনের সারপ্রাইজটা একটা ওয়েবসাইট, ঠিকই।', finaleDescriptionEnd: 'কিন্তু আসল উপহার হলো তোমাকে ভালোবাসতে পারা।',
    finaleButton: 'আচ্ছা, এবার লজ্জা দাও', scribble: 'তোমাকে অসম্ভব ভালোবাসি',
    footer: 'ঋতুর জন্য, অফুরন্ত ভালোবাসায় তৈরি', backTop: 'শুরুতে ফিরে যাও ↑',
  },
  en: {
    announcement: 'BREAKING NEWS: RITU MAKES ANOTHER YEAR LOOK GOOD',
    navGood: 'The good stuff', navWish: 'A tiny wish', headerCta: 'your day, your rules',
    heroEyebrow: 'THE UNIVERSE’S FAVORITE DAY', happy: 'HAPPY', birthday: 'BIRTHDAY', name: 'RITU',
    introBefore: 'Today the main character energy is not subtle.', introFocus: 'It’s you', introAfter: ', all day, no notes.',
    open: 'Open your surprise', scroll: 'Keep scrolling', signatureStart: 'made with', signatureEnd: 'for my favorite human',
    artLabel: 'A bright, colorful birthday celebration', photoAlt: 'Bright balloons and colorful decorations ready for a celebration', forecast: 'the forecast', rituForecast: '100% RITU',
    sticker: ['IT’S', 'YOUR', 'DAY!'], floatingStart: 'one whole day', floatingEnd: 'just for you', sideNote: 'EST. THE DAY YOU MADE EVERYTHING MORE FUN ↗',
    tickerLabel: 'Birthday messages', ticker: ['MORE CAKE', 'MORE MAGIC', 'MORE RITU', 'ZERO BORING PLANS'],
    science: 'A VERY SCIENTIFIC LIST', reasonTitleStart: 'Things that are', reasonTitleEnd: 'better because of you.', reasonIntro: 'Peer-reviewed by me. Extremely biased. Entirely true.',
    storyBack: 'Back to the lovely things', storyLabel: 'A little something about you', storyNote: 'Today, tomorrow, and on every ordinary day—you are someone very special to me.',
    cards: [
      { label: '01 / THE VIBE', lines: ['Rooms get', 'better when', 'you walk in.'], description: 'Even the boring ones. Especially the boring ones.', doodle: 'obviously ↗', paragraphs: ['When you walk into a room, it is not just one more person arriving—the whole atmosphere shifts. Your laugh, your stories, and that unmistakable energy of yours can turn an ordinary day into one worth remembering.', 'You have a way of making people feel welcome. Even an unfamiliar moment feels safe beside you, and even the most boring place starts to feel like somewhere I want to be.', 'So today, here is the truth: wherever you are, that place gets a little brighter.'] },
      { label: '02 / THE LAUGH', lines: ['Your laugh is', 'a top-tier', 'soundtrack.'], description: 'Would listen to the same story twice. (I have.)', doodle: 'no skips ↗', paragraphs: ['Your laugh has this quiet superpower: it can make even my hardest day feel a little softer. When you laugh freely, it reminds me there is still room for joy in the middle of all the busy things.', 'I have heard your stories before, and I still want to hear them again. The best part is not only the story—it is the way you tell it, the little laugh in the middle, and your “you know what happened next?”', 'Your laugh is my favorite soundtrack. I hope it never fades, and I hope I always get to be nearby when it starts.'] },
      { label: '03 / THE YOU-NESS', lines: ['You make', 'being yourself', 'look so good.'], description: 'Never, ever edit out the parts that are so you.', doodle: '10/10 human ↗', paragraphs: ['You think in your own way, love in your own way, and see the world through a lens that could only belong to you. That difference is part of what makes you so lovely—you never needed to be anyone else.', 'Your little habits, your unexpected jokes, the way you stand by what you love: all of it belongs to the real you. Those parts are not “too much.” They are some of the most wonderful things about you.', 'In this next year, dream bigger, make room for yourself, and remember: being completely, unapologetically you is your very own kind of magic.'] },
    ],
    wishStamp: 'A LITTLE WISH FOR YOU', wishEyebrow: 'MAKE A WISH, RITU', wishTitleStart: 'May this next', wishTitleEnd: 'chapter feel like you.',
    wishes: [
      'May this year bring you the kind of joy that sneaks up on you on an ordinary Tuesday.',
      'Here’s to big laughs, soft mornings, and every little thing your heart has been hoping for.',
      'The world is more you-shaped in the very best way. Never stop being exactly that.',
    ],
    wishButton: 'Another little wish', sun: ['GOOD THINGS', 'ARE COMING'],
    finaleKicker: 'ONE LAST THING BEFORE YOU GO', finaleStart: 'Being your person', finaleEnd: 'is my favorite thing.',
    finaleDescriptionStart: 'So, your birthday surprise is technically a website.', finaleDescriptionEnd: 'But the real gift is getting to love you.',
    finaleButton: 'Okay, make me blush', scribble: 'love you a ridiculous amount',
    footer: 'MADE FOR RITU, WITH ALL THE LOVE IN THE WORLD.', backTop: 'back to the top ↑',
  },
}

const flashcards = [
  {
    image: '/WhatsApp%20Image%202026-12-25%20at%2010.55.38%20PM.jpeg',
    alt: 'ঋতু নীল পোশাকে, পেছনে গোলাপি বেলুন',
    title: 'আজকের দিনটা তোমার মতোই সুন্দর',
    message: 'রঙিন, উজ্জ্বল, আর একদম নিজের মতো।',
  },
  {
    image: '/WhatsApp%20Image%202026-12-25%20at%2010.56.57%20PM.jpeg',
    alt: 'সবুজ প্রকৃতির মাঝে ঋতুর হাসিমুখ',
    title: 'তোমার হাসিতে',
    message: 'সাধারণ মুহূর্তগুলোও ছবির মতো মনে রাখার মতো হয়ে যায়।',
  },
  {
    image: '/WhatsApp%20Image%202026-12-25%20at%2010.56.58%20PM.jpeg',
    alt: 'গোলাপি আলোয় ঋতুর একটি সুন্দর মুহূর্ত',
    title: 'তোমার পাশে থাকলে',
    message: 'পৃথিবীটা একটু বেশি শান্ত, আর অনেক বেশি সুন্দর লাগে।',
  },
  {
    image: '/WhatsApp%20Image%202026-12-25%20at%2010.55.38%20PM.jpeg',
    alt: 'গোলাপি বেলুনের সামনে ঋতুর জন্মদিনের ছবি',
    title: 'নতুন বছরে তোমার',
    message: 'সব ইচ্ছে সত্যি হোক। শুভ জন্মদিন, আমার প্রিয় ঋতু! ভালোবাসি।',
  },
]

const bengaliNumber = (value) => String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)])
const cardIndexFromHash = () => {
  const match = window.location.hash.match(/^#story-([1-3])$/)
  return match ? Number(match[1]) - 1 : null
}

function App() {
  const [language, setLanguage] = useState('bn')
  const [surpriseOpen, setSurpriseOpen] = useState(false)
  const [activeFlashcard, setActiveFlashcard] = useState(0)
  const [wishIndex, setWishIndex] = useState(0)
  const [selectedCard, setSelectedCard] = useState(cardIndexFromHash)
  const touchStartX = useRef(null)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'bn' ? 'ঋতুর দিন ✦ জন্মদিনের সারপ্রাইজ' : 'Ritu Day ✦ A birthday surprise'
  }, [language])

  useEffect(() => {
    const restoreCardPage = () => {
      const cardIndex = cardIndexFromHash()
      setSelectedCard(cardIndex)
      if (cardIndex === null) {
        window.requestAnimationFrame(() => document.getElementById('good-stuff')?.scrollIntoView())
      }
    }

    window.addEventListener('popstate', restoreCardPage)
    return () => window.removeEventListener('popstate', restoreCardPage)
  }, [])

  useEffect(() => {
    if (!surpriseOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSurpriseOpen(false)
      if (event.key === 'ArrowLeft') setActiveFlashcard((current) => Math.max(0, current - 1))
      if (event.key === 'ArrowRight') setActiveFlashcard((current) => Math.min(flashcards.length - 1, current + 1))
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [surpriseOpen])

  const celebrate = () => {
    const colors = ['#ff5e83', '#ffc857', '#a8f06a', '#9b7bff', '#ffffff']

    confetti({ particleCount: 115, spread: 82, startVelocity: 42, origin: { y: 0.68 }, colors })
    window.setTimeout(() => {
      confetti({ particleCount: 65, spread: 115, startVelocity: 34, origin: { x: 0.12, y: 0.72 }, colors })
      confetti({ particleCount: 65, spread: 115, startVelocity: 34, origin: { x: 0.88, y: 0.72 }, colors })
    }, 180)
  }

  const openSurprise = () => {
    setActiveFlashcard(0)
    setSurpriseOpen(true)
    celebrate()
  }

  const changeFlashcard = (direction) => {
    setActiveFlashcard((current) => Math.max(0, Math.min(flashcards.length - 1, current + direction)))
  }

  const finishSwipe = (event) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - event.changedTouches[0].clientX
    if (Math.abs(delta) > 45) changeFlashcard(delta > 0 ? 1 : -1)
    touchStartX.current = null
  }

  const openCardPage = (index) => {
    window.history.pushState({ birthdayCard: index }, '', `#story-${index + 1}`)
    setSelectedCard(index)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const returnToCards = () => {
    window.history.back()
  }

  const showNextWish = () => {
    setWishIndex((current) => (current + 1) % t.wishes.length)
  }

  return (
    <main className={`birthday-site min-h-screen lang-${language}`}>
      <div className="top-note">
        <Sparkles size={14} aria-hidden="true" />
        <span>{t.announcement}</span>
        <Sparkles size={14} aria-hidden="true" />
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={language === 'bn' ? 'ঋতুর দিন, শুরুতে ফিরে যান' : 'Ritu Day home'}>
          <span className="wordmark__icon"><Heart size={16} fill="currentColor" /></span>
          <span>RITU<span className="wordmark__dot">.</span>DAY</span>
        </a>
        <nav className="main-nav" aria-label={language === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation'}>
          <a href="#good-stuff">{t.navGood}</a>
          <a href="#little-note">{t.navWish}</a>
        </nav>
        <button
          className="language-toggle"
          type="button"
          onClick={() => setLanguage((current) => current === 'bn' ? 'en' : 'bn')}
          aria-label={language === 'bn' ? 'Switch language to English' : 'বাংলায় পরিবর্তন করুন'}
        >
          {language === 'bn' ? 'English' : 'বাংলা'}
        </button>
        <a className="header-cta" href="#surprise">
          {t.headerCta} <ArrowRight size={15} />
        </a>
      </header>

      {selectedCard === null ? (
      <>
      <section className="hero" id="top">
        <div className="hero__copy">
          <div className="eyebrow"><span className="eyebrow__line" /> {t.heroEyebrow}</div>
          <h1>
            {t.happy}
            <span className="hero__birthday">{t.birthday}<span className="hero__comma">,</span></span>
            <span className="hero__name">{t.name}<span className="hero__bang">!</span></span>
          </h1>
          <p className="hero__intro">
            {t.introBefore} <em>{t.introFocus}</em>{t.introAfter}
          </p>
          <div className="hero__actions">
            <button className="button button--lime" onClick={openSurprise}>
              <Sparkles size={17} /> {t.open}
            </button>
            <a className="text-link" href="#good-stuff">{t.scroll} <ArrowDown size={15} /></a>
          </div>
          <div className="hero__signature"><span>{t.signatureStart}</span> <Heart size={13} fill="currentColor" /> <span>{t.signatureEnd}</span></div>
        </div>

        <div className="hero__art" aria-label={t.artLabel}>
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="spark spark--one">✳</div>
          <div className="spark spark--two">✦</div>
          <div className="photo-card">
            <img
              src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85"
              alt={t.photoAlt}
            />
            <div className="photo-card__shade" />
            <div className="photo-card__label"><span>{t.forecast}</span><strong>{t.rituForecast}</strong></div>
            <div className="photo-card__sticker"><PartyPopper size={20} /><span>{t.sticker[0]}<br />{t.sticker[1]}<br />{t.sticker[2]}</span></div>
          </div>
          <div className="floating-note"><span>{t.floatingStart}</span><Heart size={16} fill="currentColor" /><strong>{t.floatingEnd}</strong></div>
          <div className="cake-doodle"><CakeSlice size={25} strokeWidth={1.7} /></div>
        </div>
        <div className="hero__side-note">{t.sideNote}</div>
      </section>

      <div className="ticker" aria-label={t.tickerLabel}>
        <div className="ticker__track">
          {Array.from({ length: 2 }, (_, copy) => (
            <span className="ticker__group" key={copy} aria-hidden={copy === 1}>
              <span>{t.ticker[0]}</span><Sparkles size={17} /><span>{t.ticker[1]}</span><Heart size={17} fill="currentColor" />
              <span>{t.ticker[2]}</span><Sparkles size={17} /><span>{t.ticker[3]}</span><Heart size={17} fill="currentColor" />
            </span>
          ))}
        </div>
      </div>

      <section className="reasons section-wrap" id="good-stuff">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow__line" /> {t.science}</div>
          <h2>{t.reasonTitleStart}<br /><span>{t.reasonTitleEnd}</span></h2>
          <p>{t.reasonIntro}</p>
        </div>
        <div className="reason-grid">
          {t.cards.map((card, index) => (
            <article
              className={`reason-card reason-card--${['pink', 'lime', 'lavender'][index]}`}
              key={card.label}
              role="button"
              tabIndex={0}
              onClick={() => openCardPage(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openCardPage(index)
                }
              }}
              aria-label={`${card.lines.join(' ')} ${language === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read more'}`}
            >
              <span className="reason-card__number">{card.label}</span>
              <div className="reason-card__icon">
                {index === 0 ? <Sparkles size={22} /> : index === 1 ? <span>☺</span> : <Heart size={22} fill="currentColor" />}
              </div>
              <h3>{card.lines[0]}<br />{card.lines[1]}<br />{card.lines[2]}</h3>
              <p>{card.description}</p>
              <span className="reason-card__scribble">{card.doodle}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="wish-section" id="little-note">
        <div className="wish-section__inner">
          <div className="wish-stamp"><CakeSlice size={25} /><span>{t.wishStamp}</span></div>
          <div className="wish-copy">
            <div className="eyebrow eyebrow--dark"><span className="eyebrow__line" /> {t.wishEyebrow}</div>
            <h2>{t.wishTitleStart}<br /><em>{t.wishTitleEnd}</em></h2>
            <p key={`${language}-${wishIndex}`} className="wish-message">{t.wishes[wishIndex]}</p>
            <button className="button button--dark" onClick={showNextWish}>
              {t.wishButton} <Sparkles size={16} />
            </button>
          </div>
          <div className="wish-sun" aria-hidden="true"><span>{t.sun[0]}<br />{t.sun[1]}</span><Sparkles size={31} /></div>
        </div>
      </section>

      <section className="finale section-wrap" id="surprise">
        <div className="finale__confetti" aria-hidden="true">✳　·　✦　　·　✳　·　✦</div>
        <span className="finale__kicker">{t.finaleKicker}</span>
        <h2>{t.finaleStart}<br /><em>{t.finaleEnd}</em></h2>
        <p>{t.finaleDescriptionStart}<br />{' '}{t.finaleDescriptionEnd}</p>
        <button className="button button--pink" onClick={openSurprise}>
          <Heart size={17} fill="currentColor" /> {t.finaleButton} <ArrowRight size={16} />
        </button>
        <div className="finale__scribble">{t.scribble} <span>♡</span></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top"><span className="wordmark__icon"><Heart size={14} fill="currentColor" /></span><span>RITU<span className="wordmark__dot">.</span>DAY</span></a>
        <span>{t.footer}</span>
        <a href="#top" className="back-top">{t.backTop}</a>
      </footer>
      </>
      ) : (
        <section className={`story-page story-page--${['pink', 'lime', 'lavender'][selectedCard]}`}>
          <div className="story-page__decoration story-page__decoration--one" aria-hidden="true">✳</div>
          <div className="story-page__decoration story-page__decoration--two" aria-hidden="true">♡</div>
          <article className="story-page__content">
            <button className="story-page__back" onClick={returnToCards}>
              <ArrowRight size={17} /> {t.storyBack}
            </button>
            <span className="story-page__label"><Sparkles size={15} /> {t.storyLabel} · {t.cards[selectedCard].label}</span>
            <h1>{t.cards[selectedCard].lines.map((line, index) => <span key={line}>{line}{index < 2 && <br />}</span>)}</h1>
            <div className="story-page__rule"><Heart size={16} fill="currentColor" /></div>
            <div className="story-page__paragraphs">
              {t.cards[selectedCard].paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <p className="story-page__note">{t.storyNote} <Heart size={14} fill="currentColor" /></p>
            <button className="button button--lime story-page__return" onClick={returnToCards}>
              {t.storyBack} <ArrowRight size={16} />
            </button>
          </article>
        </section>
      )}

      {surpriseOpen && (
        <div className="flash-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSurpriseOpen(false)}>
          <section className="flash-dialog" role="dialog" aria-modal="true" aria-label="ঋতুর জন্য জন্মদিনের ছবির সারপ্রাইজ">
            <div
              className="flash-card"
              onTouchStart={(event) => { touchStartX.current = event.changedTouches[0].clientX }}
              onTouchEnd={finishSwipe}
            >
              <img className="flash-card__image" src={flashcards[activeFlashcard].image} alt={flashcards[activeFlashcard].alt} />
              <div className="flash-card__veil" />
              <div className="flash-card__topline">
                <span><Sparkles size={15} /> ঋতুর জন্য, ভালোবাসায়</span>
                <span>{bengaliNumber(activeFlashcard + 1)} / ০৪</span>
              </div>
              <div className="flash-card__copy" key={activeFlashcard}>
                <span className="flash-card__eyebrow">একটা ছোট্ট কথা, শুধু তোমার জন্য</span>
                <h2>{flashcards[activeFlashcard].title}</h2>
                <p>{flashcards[activeFlashcard].message}</p>
              </div>
              <div className="flash-card__footer">
                <span>← সোয়াইপ করে পরের ছবিটি দেখো →</span>
                <div className="flash-card__dots" aria-label={`ছবি ${activeFlashcard + 1} / ৪`}>
                  {flashcards.map((card, index) => (
                    <button
                      key={card.title}
                      className={`flash-card__dot${activeFlashcard === index ? ' is-active' : ''}`}
                      onClick={() => setActiveFlashcard(index)}
                      aria-label={`ছবি ${index + 1} দেখুন`}
                      aria-current={activeFlashcard === index ? 'step' : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>
            <button className="flash-close" onClick={() => setSurpriseOpen(false)} aria-label="সারপ্রাইজ বন্ধ করুন"><X size={20} /></button>
            <button
              className="flash-arrow flash-arrow--left"
              onClick={() => changeFlashcard(-1)}
              disabled={activeFlashcard === 0}
              aria-label="আগের ছবি"
            ><ChevronLeft size={23} /></button>
            <button
              className="flash-arrow flash-arrow--right"
              onClick={() => changeFlashcard(1)}
              disabled={activeFlashcard === flashcards.length - 1}
              aria-label="পরের ছবি"
            ><ChevronRight size={23} /></button>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
