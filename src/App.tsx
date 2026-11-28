import { useEffect, useState } from "react";
import heroImage from "./assets/student-housing-hero.png";

type IconName =
  | "arrow"
  | "bath"
  | "bed"
  | "building"
  | "chat"
  | "check"
  | "chevron"
  | "heart"
  | "home"
  | "location"
  | "menu"
  | "search"
  | "shield"
  | "star"
  | "users";

function Icon({
  name,
  className = "h-5 w-5",
  filled = false,
}: {
  name: IconName;
  className?: string;
  filled?: boolean;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    bath: (
      <path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2Zm2 0V6a3 3 0 0 1 5.4-1.8M8 20v-2m8 2v-2" />
    ),
    bed: (
      <path d="M3 18V8m18 10V8M3 14h18M7 10h3a2 2 0 0 1 2 2v2H5v-2a2 2 0 0 1 2-2Zm7-2h3a2 2 0 0 1 2 2v4h-7v-4a2 2 0 0 1 2-2Z" />
    ),
    building: (
      <path d="M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 12h.01M12 12h.01M16 12h.01" />
    ),
    chat: <path d="M21 12a8 8 0 0 1-8 8H6l-4 2 1.4-4.2A9 9 0 1 1 21 12Z" />,
    check: <path d="m6 12 4 4 8-8" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    home: <path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-9Z" />,
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-4" />,
    star: (
      <path d="m12 2.5 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.1l6.2-.9L12 2.5Z" />
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const listings = [
  {
    id: "sunset-terrace",
    title: "Sunset Terrace · Private Room",
    area: "Nugegoda, Colombo",
    distance: "6 min to University of Sri Jayewardenepura",
    price: "LKR 24,000",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    beds: "1 bed",
    bath: "Shared bath",
    rating: "4.9",
    tag: "Most loved",
    total: 5,
    available: 2,
  },
  {
    id: "green-house",
    title: "The Green House · Ladies Only",
    area: "Peradeniya, Kandy",
    distance: "9 min to University of Peradeniya",
    price: "LKR 18,500",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    beds: "2 beds",
    bath: "Private bath",
    rating: "4.8",
    tag: "Verified",
    total: 4,
    available: 1,
  },
  {
    id: "lakeview-studios",
    title: "Lakeview Student Studios",
    area: "Katubedda, Moratuwa",
    distance: "4 min to University of Moratuwa",
    price: "LKR 29,000",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    beds: "Studio",
    bath: "Private bath",
    rating: "4.7",
    tag: "New",
    total: 8,
    available: 5,
  },
];

const universities = [
  "Any university",
  "University of Colombo",
  "University of Moratuwa",
  "University of Peradeniya",
  "University of Sri Jayewardenepura",
];

function HomePage() {
  const [saved, setSaved] = useState<number[]>([1]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [university, setUniversity] = useState("University of Colombo");

  const toggleSaved = (index: number) => {
    setSaved((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#18342d]">
      <header className="relative z-30 border-b border-[#18342d]/10 bg-[#f8f7f2]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#/" className="flex items-center gap-2.5" aria-label="StuNet home">
            <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-[#183f35] text-white">
              <Icon name="home" className="h-[19px] w-[19px]" />
            </span>
            <span className="text-[21px] font-extrabold tracking-[-0.04em]">
              Stu<span className="text-[#e96d45]">Net</span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 text-sm font-semibold lg:flex"
            aria-label="Main navigation"
          >
            <a href="#/find" className="transition-colors hover:text-[#e96d45]">
              Find a boarding
            </a>
            <a href="#/about" className="transition-colors hover:text-[#e96d45]">
              About
            </a>
            <a href="#/contact" className="transition-colors hover:text-[#e96d45]">
              Contact us
            </a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href="#/login"
              className="rounded-full px-4 py-2.5 text-sm font-bold transition-colors hover:bg-[#18342d]/5"
            >
              Sign in
            </a>
            <a
              href="#/signup?role=owner"
              className="rounded-full border border-[#18342d]/15 bg-white px-5 py-2.5 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              List your property
            </a>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-[#18342d]/15 sm:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <Icon name="menu" />
          </button>
        </div>

        {menuOpen && (
          <div className="absolute inset-x-0 top-full border-y border-[#18342d]/10 bg-[#f8f7f2] p-5 shadow-xl sm:hidden">
            <div className="flex flex-col gap-4 text-sm font-bold">
              <a href="#/find" onClick={() => setMenuOpen(false)}>
                Find a boarding
              </a>
              <a href="#/about" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#/contact" onClick={() => setMenuOpen(false)}>
                Contact us
              </a>
              <hr className="border-[#18342d]/10" />
              <a
                href="#/signup?role=owner"
                className="rounded-full bg-[#183f35] px-5 py-3 text-center text-white"
              >
                List your property
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#143a31]">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Students arriving at a Sri Lankan boarding house"
              className="h-full w-full object-cover object-[62%_center]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,45,37,.95)_0%,rgba(12,45,37,.83)_36%,rgba(12,45,37,.28)_68%,rgba(12,45,37,.08)_100%)]" />
          </div>
          <div className="relative mx-auto min-h-[590px] max-w-[1440px] px-5 pb-32 pt-20 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28">
            <div className="max-w-[620px] text-white">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#f2a057]" />
                Built for Sri Lankan university life
              </div>
              <h1 className="max-w-[600px] text-[48px] font-extrabold leading-[1.02] tracking-[-0.052em] sm:text-[64px] lg:text-[72px]">
                Your next chapter starts{" "}
                <span className="font-serif italic text-[#f5b56f]">here.</span>
              </h1>
              <p className="mt-6 max-w-[520px] text-base leading-7 text-white/78 sm:text-lg">
                Find safe, student-friendly boarding places near your university. Verified homes,
                real reviews, no guesswork.
              </p>
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-[82px] max-w-[1240px] px-5 sm:px-8">
          <div className="rounded-[24px] bg-white p-3 shadow-[0_22px_60px_rgba(23,52,45,.16)] sm:p-4">
            <div className="grid lg:grid-cols-[1.25fr_1fr_.7fr_auto]">
              <label className="flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3.5 transition-colors focus-within:bg-[#f6f4ed]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f3ed] text-[#2f6656]">
                  <Icon name="building" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-[#62736c]">
                    University
                  </span>
                  <select
                    value={university}
                    onChange={(event) => setUniversity(event.target.value)}
                    className="mt-1 w-full appearance-none truncate bg-transparent text-sm font-bold outline-none"
                  >
                    {universities.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </span>
              </label>
              <label className="flex items-center gap-3 border-t border-[#18342d]/10 px-4 py-3.5 lg:border-l lg:border-t-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f3ed] text-[#2f6656]">
                  <Icon name="location" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-[#62736c]">
                    Area
                  </span>
                  <input
                    className="mt-1 w-full bg-transparent text-sm font-bold outline-none placeholder:text-[#18342d]"
                    placeholder="Colombo 07"
                  />
                </span>
              </label>
              <label className="flex items-center gap-3 border-t border-[#18342d]/10 px-4 py-3.5 lg:border-l lg:border-t-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f3ed] text-[#2f6656]">
                  <span className="text-base font-extrabold">Rs</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-[#62736c]">
                    Monthly budget
                  </span>
                  <input
                    className="mt-1 w-full bg-transparent text-sm font-bold outline-none placeholder:text-[#18342d]"
                    placeholder="10k – 30k"
                  />
                </span>
              </label>
              <a
                href={`#/find?university=${encodeURIComponent(university)}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#e96d45] px-7 py-4 text-sm font-extrabold text-white transition-all hover:bg-[#d95d37] lg:mt-0"
              >
                <Icon name="search" className="h-4 w-4" />
                Search
              </a>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs font-bold text-[#536760]">
            <span className="flex items-center gap-2">
              <Icon name="shield" className="h-4 w-4 text-[#2f7b65]" /> Identity-verified owners
            </span>
            <span className="flex items-center gap-2">
              <Icon name="check" className="h-4 w-4 text-[#2f7b65]" /> Student-reviewed stays
            </span>
            <span className="flex items-center gap-2">
              <Icon name="chat" className="h-4 w-4 text-[#2f7b65]" /> Chat directly, no middleman
            </span>
          </div>
        </section>

        <section id="stays" className="mx-auto max-w-[1440px] px-5 pb-24 pt-24 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#e26742]">
                Student favourites
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] sm:text-[42px]">
                Boarding places near you
              </h2>
              <p className="mt-2 text-sm text-[#687972]">
                Handpicked stays close to Sri Lanka’s top universities.
              </p>
            </div>
            <a
              href="#/find"
              className="flex w-fit items-center gap-2 text-sm font-extrabold text-[#235447]"
            >
              Explore all 214 stays <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing, index) => (
              <article
                key={listing.title}
                role="link"
                tabIndex={0}
                onClick={() => {
                  window.location.hash = `/boarding/${listing.id}`;
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") window.location.hash = `/boarding/${listing.id}`;
                }}
                className="group cursor-pointer overflow-hidden rounded-[24px] border border-[#18342d]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,52,45,.12)]"
              >
                <div className="relative aspect-[1.38] overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold shadow-sm backdrop-blur">
                    {listing.tag}
                  </span>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleSaved(index);
                    }}
                    className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-[#17372e] shadow-sm transition-transform hover:scale-105"
                    aria-label={saved.includes(index) ? "Remove from saved" : "Save listing"}
                  >
                    <Icon
                      name="heart"
                      className="h-[18px] w-[18px]"
                      filled={saved.includes(index)}
                    />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-[#718079]">{listing.area}</p>
                      <h3 className="mt-1.5 text-[18px] font-extrabold leading-snug tracking-[-.025em]">
                        {listing.title}
                      </h3>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-extrabold">
                      <Icon name="star" className="h-3.5 w-3.5 text-[#e96d45]" filled />{" "}
                      {listing.rating}
                    </span>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#536760]">
                    <Icon name="location" className="h-4 w-4 shrink-0 text-[#e96d45]" />{" "}
                    {listing.distance}
                  </p>
                  <div className="mt-5 flex items-center gap-4 border-t border-[#18342d]/10 pt-4 text-xs font-semibold text-[#66766f]">
                    <span className="flex items-center gap-1.5">
                      <Icon name="bed" className="h-4 w-4" /> {listing.beds}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="bath" className="h-4 w-4" /> {listing.bath}
                    </span>
                    <p className="ml-auto text-right text-[#18342d]">
                      <span className="text-base font-extrabold">{listing.price}</span>
                      <span className="block text-[10px] font-semibold text-[#7d8984]">
                        per month
                      </span>
                    </p>
                  </div>
                  <div className="mt-4 rounded-xl bg-[#f0f4ee] px-3.5 py-3">
                    <div className="flex items-center justify-between text-[11px] font-extrabold">
                      <span className="flex items-center gap-1.5">
                        <Icon name="users" className="h-4 w-4 text-[#2f705d]" /> {listing.available}{" "}
                        of {listing.total} spaces available
                      </span>
                      <span
                        className={listing.available <= 2 ? "text-[#d55c38]" : "text-[#2f705d]"}
                      >
                        {listing.available <= 2 ? "Filling fast" : "Available now"}
                      </span>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      {Array.from({ length: listing.total }).map((_, person) => (
                        <span
                          key={person}
                          className={`h-1.5 flex-1 rounded-full ${person < listing.total - listing.available ? "bg-[#b9c5be]" : "bg-[#e96d45]"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#2f6656]">
                      View boarding details
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#173d33] text-white transition-transform group-hover:translate-x-1">
                      <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#e9eee7] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1344px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#e26742]">
                Simple from day one
              </p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-.045em] sm:text-5xl">
                A safer way to find your home away from home.
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-[#5f716a]">
                We bring trustworthy owners and students together, so you can focus on campus
                life—not endless house hunting.
              </p>
              <button className="mt-8 flex items-center gap-2 rounded-full bg-[#173d33] px-6 py-3.5 text-sm font-extrabold text-white">
                See how it works <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [
                  "01",
                  "Search nearby",
                  "Choose your university and find stays within your preferred distance.",
                ],
                [
                  "02",
                  "Check the details",
                  "Compare facilities, house rules and reviews from real students.",
                ],
                [
                  "03",
                  "Chat & visit",
                  "Message verified owners directly and arrange a viewing safely.",
                ],
              ].map(([number, title, copy]) => (
                <div key={number} className="rounded-[22px] bg-[#f8f7f2] p-6">
                  <span className="font-serif text-3xl italic text-[#e96d45]">{number}</span>
                  <h3 className="mt-12 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64756e]">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="safety" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="overflow-hidden rounded-[32px] bg-[#173d33] text-white">
            <div className="grid lg:grid-cols-[1.2fr_.8fr]">
              <div className="p-8 sm:p-12 lg:p-16">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f3a261] text-[#173d33]">
                  <Icon name="home" className="h-6 w-6" />
                </div>
                <h2 className="mt-7 max-w-xl text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">
                  Have a student-friendly place to share?
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-white/70">
                  Reach thousands of students looking for their next boarding. Post in minutes and
                  manage every enquiry in one place.
                </p>
                <button className="mt-8 rounded-full bg-[#f4f1e8] px-6 py-3.5 text-sm font-extrabold text-[#173d33]">
                  List your property — it’s free
                </button>
              </div>
              <div className="relative min-h-[330px] overflow-hidden bg-[#e86e46]">
                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[55px] border-white/10" />
                <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full border-[45px] border-[#173d33]/12" />
                <div className="relative flex h-full items-center justify-center p-10">
                  <div className="w-full max-w-[280px] rotate-[-3deg] rounded-[24px] bg-white p-5 text-[#173d33] shadow-2xl">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-[#687b73]">
                        Owner dashboard
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#4ea279]" />
                    </div>
                    <div className="rounded-2xl bg-[#edf2ec] p-4">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-[#173d33] text-white">
                          <Icon name="users" className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-lg font-extrabold">24</p>
                          <p className="text-[11px] font-semibold text-[#718079]">New enquiries</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#173d33]/10 p-4">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f8d6c8]">
                        <Icon name="chat" className="h-5 w-5 text-[#d85c35]" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold">New message</p>
                        <p className="text-[11px] text-[#718079]">Nimali · 2 min ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#18342d]/10 px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1344px] flex-col items-center justify-between gap-5 text-xs font-semibold text-[#6c7b75] sm:flex-row">
          <a href="#/" className="flex items-center gap-2 text-base font-extrabold text-[#18342d]">
            <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-[#183f35] text-white">
              <Icon name="home" className="h-4 w-4" />
            </span>
            Stu<span className="-ml-2 text-[#e96d45]">Net</span>
          </a>
          <p>Made for students, across Sri Lanka.</p>
          <div className="flex gap-5">
            <a href="#/about">About</a>
            <a href="#/contact">Contact</a>
            <a href="#/find">Find a boarding</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-[310px] overflow-hidden rounded-[22px] border border-[#18342d]/10 bg-white shadow-2xl">
            <div className="bg-[#173d33] p-5 text-white">
              <p className="font-extrabold">Need a hand?</p>
              <p className="mt-1 text-xs text-white/65">Chat with the StuNet team</p>
            </div>
            <div className="p-5">
              <div className="rounded-2xl rounded-tl-sm bg-[#edf1eb] p-3 text-sm leading-5">
                Ayubowan! Tell us which university you’re studying at.
              </div>
              <button className="mt-4 w-full rounded-full bg-[#e96d45] px-4 py-3 text-xs font-extrabold text-white">
                Start a conversation
              </button>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="grid h-14 w-14 place-items-center rounded-full bg-[#e96d45] text-white shadow-[0_10px_30px_rgba(222,93,54,.4)] transition-transform hover:scale-105"
          aria-label="Open chat"
        >
          <Icon name="chat" className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#/" className={`flex items-center gap-2.5 ${light ? "text-white" : "text-[#18342d]"}`}>
      <span
        className={`grid h-9 w-9 place-items-center rounded-xl ${light ? "bg-white text-[#173d33]" : "bg-[#183f35] text-white"}`}
      >
        <Icon name="home" className="h-[19px] w-[19px]" />
      </span>
      <span className="text-xl font-extrabold tracking-[-0.04em]">
        Stu<span className="text-[#e96d45]">Net</span>
      </span>
    </a>
  );
}

function AuthShell({
  children,
  eyebrow,
  title,
  copy,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="min-h-screen bg-[#f8f7f2]">
      <div className="grid min-h-screen lg:grid-cols-[.88fr_1.12fr]">
        <aside className="relative hidden overflow-hidden bg-[#173d33] p-12 text-white lg:flex lg:flex-col">
          <div className="absolute inset-0 opacity-35">
            <img src={heroImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#173d33]/70" />
          </div>
          <div className="relative z-10">
            <Logo light />
          </div>
          <div className="relative z-10 my-auto max-w-lg">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#f3aa69]">
              {eyebrow}
            </p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.07] tracking-[-.05em]">
              {title}
            </h1>
            <p className="mt-5 max-w-md leading-7 text-white/70">{copy}</p>
          </div>
          <div className="relative z-10 flex items-center gap-3 text-xs font-bold text-white/70">
            <Icon name="shield" className="h-5 w-5 text-[#f3aa69]" />
            Your information is protected and never shared without permission.
          </div>
        </aside>
        <main className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-16">
          <div className="mb-12 flex items-center justify-between lg:justify-end">
            <div className="lg:hidden">
              <Logo />
            </div>
            <a href="#/" className="text-sm font-bold text-[#596c65] hover:text-[#e96d45]">
              Back to home
            </a>
          </div>
          <div className="my-auto w-full max-w-[490px] self-center">{children}</div>
          <p className="mt-12 text-center text-[11px] font-semibold text-[#829089]">
            © 2025 StuNet · Safe student living across Sri Lanka
          </p>
        </main>
      </div>
    </div>
  );
}

function LoginPage({ defaultRole }: { defaultRole: "student" | "owner" }) {
  const [role, setRole] = useState<"student" | "owner">(defaultRole);
  const dashboard = role === "student" ? "/student" : "/owner";

  return (
    <AuthShell
      eyebrow={role === "student" ? "Your campus companion" : "Grow with StuNet"}
      title={
        role === "student"
          ? "A better home for your university years."
          : "Fill your rooms with the right students."
      }
      copy={
        role === "student"
          ? "Save trusted boardings, talk directly with verified owners, and manage your search in one place."
          : "Publish your boarding, manage availability, and respond to student enquiries from one simple dashboard."
      }
    >
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e26742]">
          Welcome back
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em]">Sign in to StuNet</h2>
        <p className="mt-2 text-sm text-[#718079]">Choose how you use StuNet to continue.</p>
      </div>
      <div className="mt-7 grid grid-cols-2 rounded-2xl bg-[#e9eee7] p-1.5">
        <button
          onClick={() => setRole("student")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition-all ${role === "student" ? "bg-white text-[#173d33] shadow-sm" : "text-[#6d7d76]"}`}
        >
          <Icon name="users" className="h-4 w-4" /> Student
        </button>
        <button
          onClick={() => setRole("owner")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition-all ${role === "owner" ? "bg-white text-[#173d33] shadow-sm" : "text-[#6d7d76]"}`}
        >
          <Icon name="building" className="h-4 w-4" /> Boarding owner
        </button>
      </div>
      <form
        className="mt-7 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          window.location.hash = dashboard;
        }}
      >
        <label className="block">
          <span className="text-xs font-extrabold text-[#40564e]">Email address</span>
          <input
            required
            type="email"
            placeholder={role === "student" ? "student@university.lk" : "owner@example.com"}
            className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
          />
        </label>
        <label className="block">
          <span className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#40564e]">Password</span>
            <a href="#/forgot-password" className="text-xs font-extrabold text-[#db633e]">
              Forgot password?
            </a>
          </span>
          <input
            required
            type="password"
            placeholder="Enter your password"
            className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
          />
        </label>
        <label className="flex items-center gap-2.5 text-xs font-semibold text-[#5f716a]">
          <input type="checkbox" className="h-4 w-4 accent-[#173d33]" /> Keep me signed in
        </label>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#173d33] px-5 py-4 text-sm font-extrabold text-white transition hover:bg-[#235447]">
          Sign in as {role === "student" ? "student" : "owner"}{" "}
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </form>
      <div className="my-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-[#9aa49f]">
        <span className="h-px flex-1 bg-[#18342d]/10" />
        or
        <span className="h-px flex-1 bg-[#18342d]/10" />
      </div>
      <a
        href={`#/continue-with-google?role=${role}`}
        className="block w-full rounded-2xl border border-[#18342d]/15 bg-white px-5 py-3.5 text-center text-sm font-extrabold"
      >
        Continue with Google
      </a>
      <p className="mt-7 text-center text-sm text-[#6b7c75]">
        New to StuNet?{" "}
        <a href={`#/signup?role=${role}`} className="font-extrabold text-[#d95d37]">
          Create an account
        </a>
      </p>
    </AuthShell>
  );
}

function SignupPage({ defaultRole }: { defaultRole: "student" | "owner" }) {
  const [role, setRole] = useState<"student" | "owner">(defaultRole);
  const dashboard = role === "student" ? "/student" : "/owner";
  return (
    <AuthShell
      eyebrow="Join the StuNet community"
      title={role === "student" ? "Find your place. Start your chapter." : "Make every room count."}
      copy={
        role === "student"
          ? "Create your profile to save boardings, contact verified owners, and arrange safe visits."
          : "Reach university students, manage your spaces, and build trust with a verified owner profile."
      }
    >
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e26742]">
        Create your account
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em]">Welcome to StuNet</h2>
      <div className="mt-6 grid grid-cols-2 rounded-2xl bg-[#e9eee7] p-1.5">
        {(["student", "owner"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setRole(item)}
            className={`rounded-xl px-3 py-3 text-sm font-extrabold ${role === item ? "bg-white shadow-sm" : "text-[#6d7d76]"}`}
          >
            {item === "student" ? "I’m a student" : "I’m an owner"}
          </button>
        ))}
      </div>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          window.location.hash = dashboard;
        }}
      >
        <label className="block">
          <span className="text-xs font-extrabold text-[#40564e]">Full name</span>
          <input
            required
            placeholder="Your full name"
            className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#40564e]">Email address</span>
          <input
            required
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#40564e]">Password</span>
          <input
            required
            type="password"
            minLength={8}
            placeholder="At least 8 characters"
            className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
          />
        </label>
        <label className="flex items-start gap-2.5 text-xs leading-5 text-[#5f716a]">
          <input required type="checkbox" className="mt-1 h-4 w-4 accent-[#173d33]" />
          I agree to StuNet’s terms and community safety guidelines.
        </label>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#173d33] px-5 py-4 text-sm font-extrabold text-white">
          Create my account <Icon name="arrow" className="h-4 w-4" />
        </button>
      </form>
      <div className="my-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-[#9aa49f]">
        <span className="h-px flex-1 bg-[#18342d]/10" /> or{" "}
        <span className="h-px flex-1 bg-[#18342d]/10" />
      </div>
      <a
        href={`#/continue-with-google?role=${role}&mode=signup`}
        className="block w-full rounded-2xl border border-[#18342d]/15 bg-white px-5 py-3.5 text-center text-sm font-extrabold"
      >
        Sign up with Google
      </a>
      <p className="mt-6 text-center text-sm text-[#6b7c75]">
        Already have an account?{" "}
        <a href={`#/login?role=${role}`} className="font-extrabold text-[#d95d37]">
          Sign in
        </a>
      </p>
    </AuthShell>
  );
}

function GoogleContinuePage({ role }: { role: "student" | "owner" }) {
  const dashboard = role === "student" ? "/student" : "/owner";
  return (
    <div className="grid min-h-screen place-items-center bg-[#eef1ec] px-5 py-12">
      <div className="w-full max-w-[460px] rounded-[28px] border border-[#18342d]/10 bg-white p-7 shadow-[0_24px_70px_rgba(23,52,45,.14)] sm:p-9">
        <div className="flex items-center justify-between">
          <Logo />
          <span className="text-xs font-bold text-[#718079]">Secure sign in</span>
        </div>
        <div className="mt-9 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#18342d]/10 text-2xl font-extrabold">
            <span className="text-[#4285f4]">G</span>
          </div>
          <h1 className="mt-5 text-2xl font-extrabold tracking-[-.04em]">Continue with Google</h1>
          <p className="mt-2 text-sm leading-6 text-[#718079]">
            Choose an account to continue to StuNet as a {role}.
          </p>
        </div>
        <a
          href={`#${dashboard}`}
          className="mt-7 flex items-center gap-3 rounded-2xl border border-[#18342d]/12 p-4 transition hover:bg-[#f5f7f3]"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e4eee8] text-sm font-extrabold">
            NS
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-extrabold">Nimali Silva</span>
            <span className="block truncate text-xs text-[#718079]">nimali.silva@gmail.com</span>
          </span>
          <Icon name="chevron" className="h-4 w-4" />
        </a>
        <form
          className="mt-3"
          onSubmit={(event) => {
            event.preventDefault();
            window.location.hash = dashboard;
          }}
        >
          <button className="flex w-full items-center gap-3 rounded-2xl border border-[#18342d]/12 p-4 text-left transition hover:bg-[#f5f7f3]">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0f2ef] text-xl font-medium">
              +
            </span>
            <span className="text-sm font-extrabold">Use another account</span>
          </button>
        </form>
        <p className="mt-7 text-center text-[11px] leading-5 text-[#87928d]">
          Google will share your name, email address, and profile photo with StuNet.
        </p>
        <a href="#/login" className="mt-5 block text-center text-xs font-extrabold text-[#d95d37]">
          Cancel and return to sign in
        </a>
      </div>
    </div>
  );
}

function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="We’ll help you find your way back."
      copy="Reset your password securely and get back to your saved boardings, messages, and property enquiries."
    >
      {!sent ? (
        <>
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e6eee8] text-[#29604f]">
            <Icon name="shield" className="h-7 w-7" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold tracking-[-.04em]">Forgot your password?</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#718079]">
            Enter the email linked to your StuNet account. We’ll send a secure reset link that
            expires in 30 minutes.
          </p>
          <form
            className="mt-8"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <label className="text-xs font-extrabold text-[#40564e]">Email address</label>
            <input
              required
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#31715e] focus:ring-4 focus:ring-[#31715e]/10"
            />
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#173d33] px-5 py-4 text-sm font-extrabold text-white">
              Send reset link <Icon name="arrow" className="h-4 w-4" />
            </button>
          </form>
          <a
            href="#/login"
            className="mt-7 block text-center text-sm font-extrabold text-[#d95d37]"
          >
            Return to sign in
          </a>
        </>
      ) : (
        <div className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#dcebe2] text-[#2d715b]">
            <Icon name="check" className="h-9 w-9" />
          </div>
          <h2 className="mt-7 text-3xl font-extrabold tracking-[-.04em]">Check your inbox</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#718079]">
            We sent a password reset link to your email. Check your spam folder if it doesn’t arrive
            within a few minutes.
          </p>
          <a
            href="#/login"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#173d33] px-7 py-4 text-sm font-extrabold text-white"
          >
            Back to sign in <Icon name="arrow" className="h-4 w-4" />
          </a>
          <button
            onClick={() => setSent(false)}
            className="mt-5 block w-full text-xs font-extrabold text-[#d95d37]"
          >
            Resend email
          </button>
        </div>
      )}
    </AuthShell>
  );
}

function DashboardShell({
  role,
  children,
}: {
  role: "student" | "owner";
  children: React.ReactNode;
}) {
  const owner = role === "owner";
  const nav = owner
    ? [
        ["home", "Overview"],
        ["building", "My properties"],
        ["chat", "Enquiries"],
        ["users", "Tenants"],
      ]
    : [
        ["home", "Discover"],
        ["heart", "Saved stays"],
        ["chat", "Messages"],
        ["check", "My applications"],
      ];
  return (
    <div className="min-h-screen bg-[#f6f5f0] text-[#18342d]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col bg-[#173d33] px-5 py-7 text-white lg:flex">
        <div className="px-2">
          <Logo light />
        </div>
        <div className="mt-10">
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-white/40">
            {owner ? "Owner workspace" : "Student space"}
          </p>
          <nav className="mt-3 space-y-1">
            {nav.map(([icon, label], index) => (
              <button
                key={label}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-bold ${index === 0 ? "bg-white/12 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`}
              >
                <Icon name={icon as IconName} className="h-[18px] w-[18px]" /> {label}
                {label === "Messages" || label === "Enquiries" ? (
                  <span className="ml-auto rounded-full bg-[#e96d45] px-2 py-0.5 text-[10px] text-white">
                    3
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto rounded-2xl bg-white/8 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f3a261] font-extrabold text-[#173d33]">
              {owner ? "RP" : "NS"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold">
                {owner ? "Ruwan Perera" : "Nimali Silva"}
              </p>
              <p className="mt-0.5 text-[10px] text-white/50">
                {owner ? "Verified owner" : "University of Colombo"}
              </p>
            </div>
          </div>
          <a
            href="#/"
            className="mt-4 block border-t border-white/10 pt-3 text-center text-[11px] font-bold text-white/55"
          >
            Sign out
          </a>
        </div>
      </aside>
      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#18342d]/10 bg-[#f6f5f0]/90 px-5 backdrop-blur sm:px-8 lg:px-10">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-semibold text-[#718079]">
              {new Date().toLocaleDateString("en-LK", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-[#18342d]/10 bg-white">
              <Icon name="chat" className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#e96d45]" />
            </button>
            {owner && (
              <button className="hidden rounded-full bg-[#e96d45] px-5 py-2.5 text-xs font-extrabold text-white sm:block">
                + Add property
              </button>
            )}
          </div>
        </header>
        <main className="mx-auto max-w-[1280px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}

function StudentDashboard() {
  return (
    <DashboardShell role="student">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e26742]">
            Student dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">
            Good morning, Nimali.
          </h1>
          <p className="mt-2 text-sm text-[#718079]">Continue finding your place near campus.</p>
        </div>
        <a
          href="#/find"
          className="flex w-fit items-center gap-2 rounded-full bg-[#173d33] px-5 py-3 text-xs font-extrabold text-white"
        >
          <Icon name="search" className="h-4 w-4" /> Find boardings
        </a>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          [12, "Saved stays", "heart"],
          [3, "Owner replies", "chat"],
          [2, "Visits scheduled", "check"],
        ].map(([value, label, icon]) => (
          <div key={label} className="rounded-[20px] border border-[#18342d]/8 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-extrabold">{value}</span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf2ec] text-[#2c6956]">
                <Icon name={icon as IconName} className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 text-xs font-bold text-[#718079]">{label}</p>
          </div>
        ))}
      </div>
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Your saved boardings</h2>
            <p className="mt-1 text-xs text-[#718079]">
              Availability can change quickly—message the owner when you’re ready.
            </p>
          </div>
          <button className="text-xs font-extrabold text-[#d95d37]">View all</button>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {listings.slice(0, 2).map((item) => (
            <div
              key={item.title}
              className="flex overflow-hidden rounded-[20px] border border-[#18342d]/8 bg-white"
            >
              <img src={item.image} alt="" className="w-[36%] object-cover" />
              <div className="min-w-0 flex-1 p-4">
                <p className="truncate text-sm font-extrabold">{item.title}</p>
                <p className="mt-1 text-[11px] text-[#718079]">{item.area}</p>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-extrabold text-[#d95d37]">
                  <Icon name="users" className="h-4 w-4" /> {item.available} of {item.total} spaces
                  left
                </div>
                <button className="mt-4 rounded-full bg-[#edf2ec] px-3 py-2 text-[10px] font-extrabold">
                  Message owner
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-10 rounded-[24px] bg-[#173d33] p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#f3a261]">
            Profile strength · 70%
          </p>
          <h3 className="mt-2 text-xl font-extrabold">Stand out to boarding owners</h3>
          <p className="mt-1 text-xs text-white/60">
            Add your university ID and emergency contact to complete your profile.
          </p>
        </div>
        <button className="mt-5 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-[#173d33] sm:mt-0">
          Complete profile
        </button>
      </section>
    </DashboardShell>
  );
}

function OwnerDashboard() {
  return (
    <DashboardShell role="owner">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e26742]">
            Owner dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">
            Welcome back, Ruwan.
          </h1>
          <p className="mt-2 text-sm text-[#718079]">
            Here’s what’s happening with your boardings today.
          </p>
        </div>
        <button className="flex w-fit items-center gap-2 rounded-full bg-[#173d33] px-5 py-3 text-xs font-extrabold text-white">
          + Add new property
        </button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [3, "Active properties", "building"],
          [7, "Spaces available", "users"],
          [24, "New enquiries", "chat"],
          ["92%", "Occupancy rate", "check"],
        ].map(([value, label, icon]) => (
          <div key={label} className="rounded-[20px] border border-[#18342d]/8 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-extrabold">{value}</span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf2ec] text-[#2c6956]">
                <Icon name={icon as IconName} className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 text-xs font-bold text-[#718079]">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
        <section className="rounded-[22px] border border-[#18342d]/8 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold">Your properties</h2>
              <p className="mt-1 text-xs text-[#718079]">Manage spaces and listing visibility.</p>
            </div>
            <button className="text-xs font-extrabold text-[#d95d37]">Manage all</button>
          </div>
          <div className="mt-5 space-y-4">
            {listings.slice(0, 2).map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-2xl bg-[#f5f6f2] p-3 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-24 w-full rounded-xl object-cover sm:w-28"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold">{item.title}</p>
                  <p className="mt-1 text-[11px] text-[#718079]">{item.area}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#d8dfda]">
                    <div
                      className="h-full bg-[#e96d45]"
                      style={{ width: `${((item.total - item.available) / item.total) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[10px] font-bold text-[#587068]">
                    {item.total - item.available} occupied · {item.available} spaces available
                  </p>
                </div>
                <div className="flex items-center justify-between sm:block sm:text-right">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${index === 0 ? "bg-[#dcebe2] text-[#27634f]" : "bg-[#f8e4d9] text-[#ba502f]"}`}
                  >
                    {index === 0 ? "Published" : "Action needed"}
                  </span>
                  <button className="ml-3 text-xs font-extrabold sm:mt-4 sm:block">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[22px] border border-[#18342d]/8 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold">Recent enquiries</h2>
            <span className="rounded-full bg-[#e96d45] px-2 py-1 text-[10px] font-extrabold text-white">
              3 new
            </span>
          </div>
          <div className="mt-5 divide-y divide-[#18342d]/8">
            {[
              ["NS", "Nimali Silva", "Is the room still available?", "2m"],
              ["AK", "Ashen Kumara", "Can I arrange a visit?", "1h"],
              ["SF", "Sajini Fernando", "Are utilities included?", "3h"],
            ].map(([initials, name, message, time]) => (
              <div key={name} className="flex items-center gap-3 py-4 first:pt-0">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e7eee8] text-xs font-extrabold">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-extrabold">{name}</p>
                  <p className="mt-1 truncate text-[11px] text-[#718079]">{message}</p>
                </div>
                <span className="text-[9px] font-bold text-[#9aa49f]">{time}</span>
              </div>
            ))}
          </div>
          <button className="mt-3 w-full rounded-full bg-[#edf2ec] px-4 py-2.5 text-[11px] font-extrabold">
            Open inbox
          </button>
        </section>
      </div>
    </DashboardShell>
  );
}

function PublicHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#18342d]/10 bg-[#f8f7f2]/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-bold md:flex">
          <a href="#/find" className="hover:text-[#e96d45]">
            Find a boarding
          </a>
          <a href="#/about" className="hover:text-[#e96d45]">
            About
          </a>
          <a href="#/contact" className="hover:text-[#e96d45]">
            Contact us
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#/login" className="hidden px-4 py-2 text-sm font-extrabold sm:block">
            Sign in
          </a>
          <a
            href="#/signup"
            className="rounded-full bg-[#173d33] px-5 py-2.5 text-xs font-extrabold text-white sm:text-sm"
          >
            Join StuNet
          </a>
        </div>
      </div>
    </header>
  );
}

function PublicFooter() {
  return (
    <footer className="border-t border-[#18342d]/10 bg-[#f8f7f2] px-5 py-8">
      <div className="mx-auto flex max-w-[1310px] flex-col items-center justify-between gap-5 text-xs font-semibold text-[#6c7b75] sm:flex-row">
        <Logo />
        <p>Made for students, across Sri Lanka.</p>
        <div className="flex gap-5">
          <a href="#/find">Boardings</a>
          <a href="#/about">About</a>
          <a href="#/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function FindBoardingPage({ initialUniversity }: { initialUniversity: string }) {
  const [university, setUniversity] = useState(initialUniversity || "Any university");
  const [area, setArea] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const visibleListings = listings.filter((item) => {
    const matchesUniversity =
      university === "Any university" ||
      item.distance.toLowerCase().includes(university.replace("University of ", "").toLowerCase());
    const matchesArea =
      !area || `${item.area} ${item.distance}`.toLowerCase().includes(area.toLowerCase());
    return matchesUniversity && matchesArea;
  });

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#18342d]">
      <PublicHeader />
      <main>
        <section className="bg-[#173d33] px-5 py-14 text-white sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[1310px]">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#f3aa69]">
              Find your next home
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-[-.05em] sm:text-6xl">
              Boardings built around{" "}
              <span className="font-serif italic text-[#f5b56f]">campus life.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Browse verified, student-reviewed stays near Sri Lanka’s leading universities.
            </p>
            <div className="mt-9 grid gap-2 rounded-[22px] bg-white p-3 text-[#18342d] shadow-xl md:grid-cols-[1fr_1fr_auto]">
              <label className="rounded-xl px-4 py-2">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#718079]">
                  University
                </span>
                <select
                  value={university}
                  onChange={(event) => setUniversity(event.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-bold outline-none"
                >
                  {universities.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="border-t border-[#18342d]/10 px-4 py-2 md:border-l md:border-t-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#718079]">
                  Area or town
                </span>
                <input
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  placeholder="Try Nugegoda or Kandy"
                  className="mt-1 w-full bg-transparent text-sm font-bold outline-none"
                />
              </label>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#e96d45] px-7 py-3 text-sm font-extrabold text-white">
                <Icon name="search" className="h-4 w-4" /> Search
              </button>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e26742]">
                {visibleListings.length} places available
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-.04em]">Boardings for you</h2>
            </div>
            <span className="text-xs font-bold text-[#718079]">Sorted by best match</span>
          </div>
          {visibleListings.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleListings.map((listing) => (
                <article
                  key={listing.id}
                  className="overflow-hidden rounded-[24px] border border-[#18342d]/10 bg-white"
                >
                  <div className="relative aspect-[1.45] overflow-hidden">
                    <a href={`#/boarding/${listing.id}`}>
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </a>
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold">
                      {listing.tag}
                    </span>
                    <button
                      onClick={() =>
                        setSaved((current) =>
                          current.includes(listing.id)
                            ? current.filter((id) => id !== listing.id)
                            : [...current, listing.id],
                        )
                      }
                      aria-label="Save boarding"
                      className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white"
                    >
                      <Icon name="heart" className="h-4 w-4" filled={saved.includes(listing.id)} />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold text-[#718079]">{listing.area}</p>
                        <h3 className="mt-1.5 text-lg font-extrabold">{listing.title}</h3>
                      </div>
                      <span className="flex h-fit items-center gap-1 text-xs font-extrabold">
                        <Icon name="star" className="h-3 w-3 text-[#e96d45]" filled />
                        {listing.rating}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-semibold text-[#60726a]">{listing.distance}</p>
                    <div className="mt-5 flex items-end justify-between border-t border-[#18342d]/10 pt-4">
                      <span className="text-xs font-bold text-[#d95d37]">
                        {listing.available} of {listing.total} spaces available
                      </span>
                      <span className="text-right text-lg font-extrabold">
                        {listing.price}
                        <small className="block text-[9px] font-semibold text-[#718079]">
                          per month
                        </small>
                      </span>
                    </div>
                    <a
                      href={`#/boarding/${listing.id}`}
                      className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#173d33] px-5 py-3 text-xs font-extrabold text-white"
                    >
                      View boarding <Icon name="arrow" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[24px] bg-white p-12 text-center">
              <Icon name="search" className="mx-auto h-8 w-8 text-[#718079]" />
              <h3 className="mt-4 text-xl font-extrabold">No exact matches yet</h3>
              <p className="mt-2 text-sm text-[#718079]">
                Try another university or clear the area search.
              </p>
              <button
                onClick={() => {
                  setUniversity("Any university");
                  setArea("");
                }}
                className="mt-5 text-sm font-extrabold text-[#d95d37]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#18342d]">
      <PublicHeader />
      <main>
        <section className="px-5 py-20 text-center sm:px-8 sm:py-28">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#e26742]">
            Why StuNet exists
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-.055em] sm:text-6xl">
            A trusted place to find your{" "}
            <span className="font-serif italic text-[#d95d37]">home away from home.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-[#62746c]">
            StuNet connects Sri Lankan university students with responsible boarding owners, making
            the search safer, clearer, and less stressful for everyone.
          </p>
        </section>
        <section className="bg-[#173d33] px-5 py-20 text-white sm:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#f3aa69]">
                Our promise
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-.045em]">
                Less guesswork. More peace of mind.
              </h2>
              <p className="mt-5 leading-7 text-white/65">
                We are building a community where transparent information and direct communication
                come first.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["shield", "Safer choices", "Verified owners and clear property information."],
                ["users", "Student-first", "Designed around real university life and budgets."],
                ["chat", "Direct contact", "Talk to owners without unnecessary middlemen."],
              ].map(([icon, title, copy]) => (
                <div key={title} className="rounded-[22px] bg-white/8 p-6">
                  <Icon name={icon as IconName} className="h-6 w-6 text-[#f3aa69]" />
                  <h3 className="mt-8 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="px-5 py-20 text-center sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-[-.04em]">Ready to find your place?</h2>
          <p className="mt-3 text-sm text-[#718079]">
            Explore student-friendly boardings near your university.
          </p>
          <a
            href="#/find"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e96d45] px-7 py-3.5 text-sm font-extrabold text-white"
          >
            Find a boarding <Icon name="arrow" className="h-4 w-4" />
          </a>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#18342d]">
      <PublicHeader />
      <main className="mx-auto grid max-w-[1300px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12 lg:py-24">
        <section>
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#e26742]">
            Contact us
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-[-.05em] sm:text-6xl">
            We’re here to help.
          </h1>
          <p className="mt-5 max-w-md leading-7 text-[#62746c]">
            Questions about a listing, account, or hosting on StuNet? Send us a message and our team
            will get back to you.
          </p>
          <div className="mt-10 space-y-4">
            {[
              ["chat", "Email us", "hello@stunet.lk"],
              ["location", "Visit us", "Colombo, Sri Lanka"],
              ["shield", "Safety support", "Report a concern at any time"],
            ].map(([icon, title, copy]) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl bg-[#e9eee7] p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#2f6656]">
                  <Icon name={icon as IconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold">{title}</p>
                  <p className="mt-1 text-xs text-[#718079]">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[28px] border border-[#18342d]/10 bg-white p-6 shadow-[0_18px_50px_rgba(23,52,45,.08)] sm:p-9">
          {sent ? (
            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-[#dcebe2] text-[#2d715b]">
                <Icon name="check" className="h-9 w-9" />
              </span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-[-.04em]">Message received</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#718079]">
                Thanks for reaching out. The StuNet team will reply within one working day.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-7 text-sm font-extrabold text-[#d95d37]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold tracking-[-.04em]">Send us a message</h2>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                <label>
                  <span className="text-xs font-extrabold">Your name</span>
                  <input
                    required
                    placeholder="Full name"
                    className="mt-2 w-full rounded-2xl border border-[#18342d]/15 px-4 py-3.5 text-sm outline-none focus:border-[#31715e]"
                  />
                </label>
                <label>
                  <span className="text-xs font-extrabold">Email address</span>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-[#18342d]/15 px-4 py-3.5 text-sm outline-none focus:border-[#31715e]"
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-xs font-extrabold">I need help with</span>
                  <select className="mt-2 w-full rounded-2xl border border-[#18342d]/15 bg-white px-4 py-3.5 text-sm outline-none">
                    <option>Finding a boarding</option>
                    <option>My student account</option>
                    <option>Listing a property</option>
                    <option>Safety concern</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="text-xs font-extrabold">Message</span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="mt-2 w-full resize-none rounded-2xl border border-[#18342d]/15 px-4 py-3.5 text-sm outline-none focus:border-[#31715e]"
                  />
                </label>
                <button className="flex items-center justify-center gap-2 rounded-2xl bg-[#173d33] px-6 py-4 text-sm font-extrabold text-white sm:col-span-2">
                  Send message <Icon name="arrow" className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

function BoardingDetail({ listing }: { listing: (typeof listings)[number] }) {
  const [saved, setSaved] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [booked, setBooked] = useState(false);
  const [people, setPeople] = useState(1);
  const gallery = [
    listing.image,
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85",
  ];
  const price = Number(listing.price.replace(/\D/g, ""));

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#18342d]">
      <header className="sticky top-0 z-30 border-b border-[#18342d]/10 bg-[#f8f7f2]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo />
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSaved(!saved)}
              className="flex items-center gap-2 rounded-full border border-[#18342d]/12 bg-white px-4 py-2.5 text-xs font-extrabold"
            >
              <Icon name="heart" className="h-4 w-4" filled={saved} />{" "}
              <span className="hidden sm:inline">{saved ? "Saved" : "Save"}</span>
            </button>
            <a
              href="#/login"
              className="rounded-full bg-[#173d33] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              Sign in
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1344px] px-5 pb-24 pt-8 sm:px-8 lg:px-12">
        <a
          href="#/find"
          className="inline-flex items-center gap-2 text-xs font-extrabold text-[#61736b] hover:text-[#e96d45]"
        >
          <Icon name="chevron" className="h-4 w-4 rotate-180" /> Back to all boardings
        </a>

        <div className="mt-6 grid h-[360px] grid-cols-1 gap-3 overflow-hidden rounded-[26px] sm:h-[480px] sm:grid-cols-[1.65fr_1fr]">
          <img src={gallery[0]} alt={listing.title} className="h-full w-full object-cover" />
          <div className="hidden grid-rows-2 gap-3 sm:grid">
            <img src={gallery[1]} alt="Boarding interior" className="h-full w-full object-cover" />
            <div className="relative overflow-hidden">
              <img src={gallery[2]} alt="Boarding bedroom" className="h-full w-full object-cover" />
              <button className="absolute bottom-4 right-4 rounded-full bg-white/95 px-4 py-2.5 text-xs font-extrabold shadow-lg">
                View all photos
              </button>
            </div>
          </div>
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_380px] xl:gap-16">
          <div>
            <div className="flex flex-col justify-between gap-5 border-b border-[#18342d]/10 pb-8 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#dcebe2] px-3 py-1.5 text-[10px] font-extrabold text-[#27634f]">
                    <span className="mr-1">✓</span> Verified property
                  </span>
                  <span className="rounded-full bg-[#f9e6dc] px-3 py-1.5 text-[10px] font-extrabold text-[#bd5332]">
                    {listing.tag}
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-extrabold tracking-[-.045em] sm:text-[42px]">
                  {listing.title}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#63756d]">
                  <Icon name="location" className="h-4 w-4 text-[#e96d45]" /> {listing.area} ·{" "}
                  {listing.distance}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                <Icon name="star" className="h-4 w-4 text-[#e96d45]" filled />
                <span className="font-extrabold">{listing.rating}</span>
                <span className="text-xs text-[#718079]">(28 reviews)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-b border-[#18342d]/10 py-7 sm:grid-cols-4">
              {[
                [listing.beds, "Sleeping"],
                [listing.bath, "Bathroom"],
                [`${listing.total} students`, "Total capacity"],
                [`${listing.available} spaces`, "Available now"],
              ].map(([value, label], index) => (
                <div key={label} className="rounded-2xl bg-white p-4">
                  <Icon
                    name={index === 1 ? "bath" : index > 1 ? "users" : "bed"}
                    className="h-5 w-5 text-[#2f705d]"
                  />
                  <p className="mt-3 text-sm font-extrabold">{value}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#87928d]">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <section className="border-b border-[#18342d]/10 py-8">
              <h2 className="text-xl font-extrabold">About this boarding</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#62746c]">
                A calm, secure student residence designed for focused university life. The property
                is in a friendly residential neighbourhood with easy access to campus, public
                transport, supermarkets, and local cafés. Common areas are cleaned weekly and the
                owner lives nearby.
              </p>
            </section>

            <section className="border-b border-[#18342d]/10 py-8">
              <h2 className="text-xl font-extrabold">What this place offers</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  "High-speed Wi-Fi",
                  "Study desk and chair",
                  "Shared equipped kitchen",
                  "Filtered drinking water",
                  "Washing machine",
                  "CCTV and secure entry",
                  "Weekly common-area cleaning",
                  "Electricity included",
                ].map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 text-sm font-semibold text-[#536760]"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e5ede7] text-[#2f705d]">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {amenity}
                  </div>
                ))}
              </div>
            </section>

            <section className="py-8">
              <h2 className="text-xl font-extrabold">Meet your boarding owner</h2>
              <div className="mt-5 flex flex-col gap-5 rounded-[22px] bg-white p-5 sm:flex-row sm:items-center">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#173d33] text-lg font-extrabold text-white">
                  RP
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-extrabold">Ruwan Perera</p>
                    <span className="rounded-full bg-[#dcebe2] px-2 py-1 text-[9px] font-extrabold text-[#27634f]">
                      ID verified
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#718079]">
                    Hosting students on StuNet since 2022 · Usually replies within 1 hour
                  </p>
                </div>
                <button className="rounded-full border border-[#18342d]/15 px-5 py-3 text-xs font-extrabold">
                  Message owner
                </button>
              </div>
            </section>
          </div>

          <aside className="lg:relative">
            <div className="sticky top-[100px] rounded-[24px] border border-[#18342d]/10 bg-white p-6 shadow-[0_18px_50px_rgba(23,52,45,.12)]">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-2xl font-extrabold">{listing.price}</span>
                  <span className="text-xs font-semibold text-[#718079]"> / month</span>
                </div>
                <span className="flex items-center gap-1 text-xs font-extrabold">
                  <Icon name="star" className="h-3.5 w-3.5 text-[#e96d45]" filled />{" "}
                  {listing.rating}
                </span>
              </div>
              <div className="mt-5 rounded-2xl border border-[#18342d]/12">
                <label className="block border-b border-[#18342d]/10 p-3.5">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#718079]">
                    Move-in date
                  </span>
                  <input
                    type="date"
                    className="mt-1 w-full bg-transparent text-xs font-bold outline-none"
                  />
                </label>
                <div className="grid grid-cols-2">
                  <label className="border-r border-[#18342d]/10 p-3.5">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#718079]">
                      Duration
                    </span>
                    <select className="mt-1 w-full bg-transparent text-xs font-bold outline-none">
                      <option>6 months</option>
                      <option>12 months</option>
                      <option>3 months</option>
                    </select>
                  </label>
                  <label className="p-3.5">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#718079]">
                      Students
                    </span>
                    <select
                      value={people}
                      onChange={(event) => setPeople(Number(event.target.value))}
                      className="mt-1 w-full bg-transparent text-xs font-bold outline-none"
                    >
                      {Array.from({ length: listing.available }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i === 0 ? "person" : "people"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
              <div className="mt-5 rounded-xl bg-[#eff3ee] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#60726a]">Availability</span>
                  <span className="font-extrabold text-[#d95d37]">
                    {listing.available} of {listing.total} spaces left
                  </span>
                </div>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: listing.total }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${i < listing.total - listing.available ? "bg-[#bdc8c1]" : "bg-[#e96d45]"}`}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={() => {
                  setBooked(false);
                  setBookingOpen(true);
                }}
                className="mt-5 w-full rounded-2xl bg-[#e96d45] px-5 py-4 text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(233,109,69,.25)] transition hover:bg-[#d95d37]"
              >
                Request to book
              </button>
              <p className="mt-3 text-center text-[10px] font-semibold text-[#84918b]">
                You won’t be charged yet
              </p>
              <div className="mt-5 space-y-3 border-t border-[#18342d]/10 pt-5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#687972]">
                    {listing.price} × {people} {people === 1 ? "student" : "students"}
                  </span>
                  <span className="font-bold">LKR {(price * people).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687972]">StuNet service fee</span>
                  <span className="font-bold">LKR 0</span>
                </div>
                <div className="flex justify-between border-t border-[#18342d]/10 pt-3 text-sm font-extrabold">
                  <span>Monthly total</span>
                  <span>LKR {(price * people).toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#fff7ec] p-3 text-[10px] font-semibold leading-4 text-[#8c6037]">
                <Icon name="shield" className="h-5 w-5 shrink-0" /> Never send money before viewing
                and confirming the property.
              </div>
            </div>
          </aside>
        </div>
      </main>

      {bookingOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[#0c241e]/65 p-4 backdrop-blur-sm"
          onMouseDown={() => setBookingOpen(false)}
        >
          <div
            className="w-full max-w-[520px] rounded-[26px] bg-[#f8f7f2] p-6 shadow-2xl sm:p-8"
            onMouseDown={(event) => event.stopPropagation()}
          >
            {!booked ? (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#e26742]">
                      Booking request
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-[-.04em]">
                      Confirm your request
                    </h2>
                  </div>
                  <button
                    onClick={() => setBookingOpen(false)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#e9eee7] text-lg font-bold"
                  >
                    ×
                  </button>
                </div>
                <div className="mt-6 flex gap-4 rounded-2xl bg-white p-3">
                  <img src={listing.image} alt="" className="h-20 w-24 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold">{listing.title}</p>
                    <p className="mt-1 text-[11px] text-[#718079]">{listing.area}</p>
                    <p className="mt-3 text-xs font-extrabold text-[#d95d37]">
                      {people} {people === 1 ? "space" : "spaces"} · LKR{" "}
                      {(price * people).toLocaleString()}/month
                    </p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-[#18342d]/10 p-4">
                  <p className="text-xs font-extrabold">What happens next?</p>
                  <ol className="mt-3 space-y-3 text-xs leading-5 text-[#62746c]">
                    <li>
                      <span className="mr-2 font-extrabold text-[#e96d45]">1.</span> Ruwan will
                      review your request and reply within 24 hours.
                    </li>
                    <li>
                      <span className="mr-2 font-extrabold text-[#e96d45]">2.</span> Arrange a safe
                      property viewing through StuNet chat.
                    </li>
                    <li>
                      <span className="mr-2 font-extrabold text-[#e96d45]">3.</span> Confirm your
                      booking only after you are satisfied.
                    </li>
                  </ol>
                </div>
                <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-[#61736b]">
                  <input required type="checkbox" className="mt-1 accent-[#173d33]" /> I confirm
                  that my profile details are accurate and agree to StuNet’s booking guidelines.
                </label>
                <button
                  onClick={() => setBooked(true)}
                  className="mt-6 w-full rounded-2xl bg-[#173d33] px-5 py-4 text-sm font-extrabold text-white"
                >
                  Send booking request
                </button>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#dcebe2] text-[#2d715b]">
                  <Icon name="check" className="h-9 w-9" />
                </div>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[.16em] text-[#e26742]">
                  Request sent
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-[-.04em]">
                  You’re one step closer.
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#718079]">
                  Ruwan has received your booking request. We’ll notify you as soon as the owner
                  responds.
                </p>
                <a
                  href="#/student"
                  className="mt-7 inline-flex rounded-full bg-[#173d33] px-7 py-3.5 text-sm font-extrabold text-white"
                >
                  View my requests
                </a>
                <button
                  onClick={() => setBookingOpen(false)}
                  className="mt-4 block w-full text-xs font-extrabold text-[#d95d37]"
                >
                  Continue browsing
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ErrorPage({ code }: { code: "404" | "500" }) {
  const notFound = code === "404";
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f7f2]">
      <header className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Logo />
        <a href="#/login" className="text-xs font-extrabold text-[#536760]">
          Sign in
        </a>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-3xl text-center">
          <div className="relative mx-auto grid h-52 w-72 place-items-center">
            <span className="absolute text-[170px] font-extrabold leading-none tracking-[-.1em] text-[#e4e9e2]">
              {code}
            </span>
            <div className="relative grid h-24 w-24 place-items-center rounded-[28px] bg-[#173d33] text-white shadow-xl rotate-[-6deg]">
              <Icon name={notFound ? "location" : "building"} className="h-11 w-11" />
            </div>
          </div>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-[.2em] text-[#e26742]">
            {notFound ? "Looks like you took a wrong turn" : "Something needs a quick repair"}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-.05em] sm:text-5xl">
            {notFound ? "This room doesn’t exist." : "We’re having trouble loading StuNet."}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#718079]">
            {notFound
              ? "The page may have moved, the listing may be unavailable, or the address could be incorrect."
              : "Our team has been notified. Please try again in a few moments or return to the homepage."}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#/"
              className="rounded-full bg-[#173d33] px-7 py-3.5 text-sm font-extrabold text-white"
            >
              Return home
            </a>
            <button
              onClick={() => history.back()}
              className="rounded-full border border-[#18342d]/15 bg-white px-7 py-3.5 text-sm font-extrabold"
            >
              Go back
            </button>
          </div>
          {notFound && (
            <div className="mx-auto mt-12 flex max-w-md items-center gap-3 rounded-2xl bg-[#e9eee7] p-4 text-left">
              <Icon name="search" className="h-5 w-5 shrink-0 text-[#2f6656]" />
              <p className="text-xs font-semibold text-[#536760]">
                Looking for a boarding?{" "}
                <a href="#/find" className="font-extrabold text-[#d95d37]">
                  Search available places near your university.
                </a>
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function useRoute() {
  const [hash, setHash] = useState(window.location.hash || "#/");
  useEffect(() => {
    const update = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return hash.replace(/^#/, "");
}

export default function App() {
  const route = useRoute();
  const [path, query = ""] = route.split("?");
  const params = new URLSearchParams(query);

  if (path === "/" || path === "") return <HomePage />;
  if (path === "/login")
    return (
      <LoginPage key={query} defaultRole={params.get("role") === "owner" ? "owner" : "student"} />
    );
  if (path === "/signup")
    return (
      <SignupPage key={query} defaultRole={params.get("role") === "owner" ? "owner" : "student"} />
    );
  if (path === "/continue-with-google")
    return <GoogleContinuePage role={params.get("role") === "owner" ? "owner" : "student"} />;
  if (path === "/forgot-password") return <ForgotPasswordPage />;
  if (path === "/find")
    return <FindBoardingPage initialUniversity={params.get("university") || "Any university"} />;
  if (path === "/about") return <AboutPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/student") return <StudentDashboard />;
  if (path === "/owner") return <OwnerDashboard />;
  if (path.startsWith("/boarding/")) {
    const listing = listings.find((item) => item.id === path.split("/").pop());
    return listing ? <BoardingDetail listing={listing} /> : <ErrorPage code="404" />;
  }
  if (path === "/500") return <ErrorPage code="500" />;
  return <ErrorPage code="404" />;
}
