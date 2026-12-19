import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";
import { MinusIcon, PlusIcon } from "../components/icons";

function ServiceRow({ index, service, open, onToggle }) {
  const { t } = useTranslation();
  const panelId = useId();
  return (
    <li
      data-reveal
      className="group relative border-t border-white/15 py-6 transition-[padding] duration-500 hover:ps-3 md:py-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-saffron-bright transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right"
      />
      <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-4 md:grid-cols-[4rem_minmax(0,1fr)_auto]">
        <span className="font-display pt-1 text-lg font-bold text-saffron-bright md:text-xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-display text-2xl font-bold transition-colors duration-300 group-hover:text-saffron-bright md:text-4xl">
            {service.title}
          </h3>
          <p className="mt-2 leading-relaxed text-sand/80">{service.text}</p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={t(open ? "services.hide" : "services.show", {
            name: service.title,
          })}
          className={`flex size-12 items-center justify-center rounded-full border-2 border-saffron-bright transition-colors md:size-13 ${
            open
              ? "bg-saffron-bright text-ink"
              : "text-saffron-bright hover:bg-white/5"
          }`}
        >
          {open ? <MinusIcon /> : <PlusIcon />}
        </button>
      </div>
      <div id={panelId} hidden={!open} className="mt-5 ms-14 md:ms-20">
        <p className="leading-relaxed text-sand/80">
          <strong className="text-sand">{t("services.goodFor")}:</strong>{" "}
          {service.for}
        </p>
        <p className="mt-4 text-sm font-semibold text-sand">
          {t("services.includes")}
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {service.includes.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-white/25 px-3 py-2 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="mt-5 inline-block rounded-xl bg-saffron-bright px-5 py-3 font-semibold text-ink transition hover:brightness-105"
        >
          {t("services.quote")}
        </a>
      </div>
    </li>
  );
}

export default function Services() {
  const { t } = useTranslation();
  const services = t("services.items");
  const [open, setOpen] = useState(0);
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-ink text-sand dark:bg-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="services-title"
            eyebrow={t("services.eyebrow")}
            title={t("services.title")}
            dark
          >
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-sand/80">
              {t("services.text")}
            </p>
          </SectionHeading>
        </div>
        <ul>
          {services.map((service, i) => (
            <ServiceRow
              key={service.id}
              index={i}
              service={service}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
