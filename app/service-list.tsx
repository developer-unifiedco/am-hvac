"use client";

import { useState, useSyncExternalStore } from "react";

const mobileQuery = "(max-width: 760px)";

function subscribeToWidth(onChange: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type Service = { title: string; description: string; makes?: string };

export function ServiceList({
  services,
  titleClass,
}: {
  services: Service[];
  titleClass: string;
}) {
  const mobile = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(mobileQuery).matches,
    () => false,
  );
  const [openTitle, setOpenTitle] = useState<string | null>(services[0]?.title ?? null);

  return (
    <dl>
      {services.map(({ title, description, makes }) => {
        const expanded = !mobile || openTitle === title;
        const panelId = `service-${title.toLowerCase().replaceAll(" ", "-")}`;
        return (
          <div key={title} className="service-row">
            <dt className={`ink-title ${titleClass}`}>
              {mobile ? (
                <button
                  className="service-toggle"
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenTitle(expanded ? null : title)}
                >
                  {title}
                  <span className="service-toggle-icon" aria-hidden="true" />
                </button>
              ) : title}
            </dt>
            <dd id={panelId} className="service-panel" inert={!expanded}>
              <div className="service-panel-inner">
                {makes && (
                  <p className="service-makes"><strong>Makes we service</strong> {makes}</p>
                )}
                <p>{description}</p>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
