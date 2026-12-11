import { visitInfo } from "@/lib/bakery";
import Image from "next/image";

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const infoIcons = [ClockIcon, LocationIcon, MailIcon];

export default function Visit() {
  return (
    <section id="visit" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Visit Us
          </h2>
          <p className="mt-3 text-muted-foreground">
            Stop by for a fresh batch, or reach out to plan a custom order.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {visitInfo.map((item, index) => {
            const Icon = infoIcons[index];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Icon />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {item.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-12 flex flex-2 justify-between flex-col md:flex-row">
          <div className="flex flex-col justify-center md:text-start md:ml-5 text-center py-5 md:py-8 ">
            <h1 className="text-2xl font-bold text-foreground">
              Making your experience special
            </h1>
            <p className="text-muted-foreground">
              Scan the QR code to fill out our form and place your order.
            </p>
          </div>
          <Image
            src="/Zaina's Form-qr.png"
            alt="Visit Zaina Treats & Bakery"
            width={450}
            height={450}
            className="rounded-2xl md:w-1/3 h-auto border border-border bg-card p-8"
          />
        </div>
        <iframe
          src="https://whatsform.com/rwgx6l"
          width="100%"
          height="600"
          frameBorder="0"
          className="rounded-2xl border border-border mt-10 bg-card p-8 w-full"
        ></iframe>
      </div>
    </section>
  );
}
