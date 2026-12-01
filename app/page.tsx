import localFont from "next/font/local";
import Image from "next/image";
import { ContactForm } from "./contact-form";
import { Hero } from "./hero";
import { ServiceList } from "./service-list";
import { SectionMotion } from "./section-motion";

const serviceFont = localFont({
  src: "./fonts/BarlowSemiCondensed-Medium.ttf",
  weight: "500",
  display: "swap",
  preload: false,
});

const services = [
  {
    title: "Industrial chillers",
    makes: "Trane, Carrier, YORK and other manufacturers",
    description: "A production line can lose cooling even while its chiller is running. We maintain and repair chilled-water systems for industrial facilities, starting with the temperature and flow the process needs. We compare those requirements with readings at the chiller and the equipment it supplies. If cooling falls short during a shift, we check the pump, strainers, heat exchangers and controls to locate the restriction or loss of capacity. We discuss repair timing around your production schedule, then check how the system responds once the line is back under load.",
  },
  {
    title: "Medical chillers",
    description: "MRI scanners, CT scanners and radiotherapy linear accelerators have model-specific cooling requirements. When a chiller raises an alarm or struggles to hold temperature, we review the equipment’s specified coolant, flow rate and temperature range with the facility’s engineering team. We trace the cooling circuit from the chiller to the equipment connection, checking circulation, filters, heat rejection and temperature readings. We agree an access window with the facility and record the conditions at the connection after servicing so its equipment team can complete its return-to-use checks.",
  },
  {
    title: "HVAC installation",
    description: "For a new building or fit-out, we look at how each room will be used, when it will be occupied and where heat builds up. That assessment guides equipment sizing, indoor and outdoor unit positions, and the routes for ducts, pipework and condensate drains. We coordinate the installation with ceiling works and leave access to filters, valves and controls for future servicing. At handover, we check drainage, airflow and control settings, walk the operator through everyday use and point out the items that need routine attention.",
  },
  {
    title: "Preventive maintenance",
    description: "A filter in a dusty warehouse and one in a lightly used office can need attention at different intervals. We plan visits around operating hours, site conditions and equipment history. Visits cover filters, coils, drains, fans and the controls that start and stop the system. We compare operating readings with earlier visits to spot gradual changes, such as weaker airflow or longer cooling cycles. We explain what needs attention now, what can wait until the next shutdown and which parts of the system need closer monitoring.",
  },
  {
    title: "AC repair and troubleshooting",
    description: "A warm room, a recurring shutdown and water below an indoor unit each call for a different investigation. We ask when the problem occurs, reproduce the symptom where possible and check the relevant controls, airflow, condensate drainage or refrigeration circuit. A unit that cools in the morning but struggles in the afternoon needs checking under those conditions. We explain the fault and proposed repair, then run the system and check the affected room so you can judge whether the original problem has been resolved.",
  },
  {
    title: "Ventilation systems",
    description: "A space can reach its temperature setting and still feel stuffy. We assess how outdoor air reaches occupied rooms and how stale air leaves them. Occupancy, operating hours and the layout of adjoining spaces guide the placement and operation of supply and extract equipment. We inspect fans, filters, grilles and dampers along the air path. For example, a running extract fan can move very little air if a closed room has no route for replacement air. After installation or service, we check airflow with the space in its usual configuration.",
  },
  {
    title: "Ducting and air distribution",
    description: "When one office is cold and the room at the far end stays warm, the problem can lie in the ductwork. We follow the supply and return routes, looking for leaking joints, crushed flexible duct, poorly set dampers or a grille left in the wrong place after a partition moved. For new layouts, we plan branch routes and diffuser positions around the spaces they serve. For existing systems, the work may involve sealing a joint, changing a branch or balancing neighbouring outlets. We compare airflow at the affected rooms after the adjustments.",
  },
  {
    title: "System upgrades",
    description: "A change of tenant, longer shifts or added equipment can push an existing HVAC system beyond its original duty. We review the current cooling demand, condition of the equipment and history of repairs to identify which parts can stay and where a change would make a difference. The scope may be as small as revising controls or as extensive as replacing a unit and adapting its connections. We explain the options, access requirements and expected interruptions before work begins, then test the upgraded system against the way the building is used today.",
  },
];
const sectors = [
  [
    "ahu",
    "Industrial",
    "Industrial facilities",
    "Air handling equipment and industrial ductwork",
  ],
  [
    "office",
    "Commercial",
    "Offices and commercial buildings",
    "Glass office towers seen from street level",
  ],
  [
    "villa",
    "Residential",
    "Buildings and villas",
    "Contemporary villa set among trees",
  ],
  ["hotel", "Hospitality", "Hotels and resorts", "Poolside hotel terrace"],
  [
    "retail",
    "Retail",
    "Shops and shopping centres",
    "Multi-storey shopping atrium",
  ],
  [
    "warehouse",
    "Logistics",
    "Warehouses and factories",
    "Distribution warehouse with high-bay storage",
  ],
];
const process = [
  ["Consultation", "We discuss your space and what you need."],
  ["Site inspection", "We assess the building and its existing systems."],
  ["Planning and quotation", "Review the proposed work and cost."],
  ["Installation or service", "Our technicians carry out the agreed work."],
  ["Testing and handover", "We verify performance and explain the system."],
];
const questions = [
  [
    "Do you install HVAC for commercial projects?",
    "Yes. We install air conditioning and ventilation for offices, retail spaces and industrial facilities.",
  ],
  [
    "Can I arrange regular maintenance?",
    "Yes. We plan preventive servicing around your system and how the building is used.",
  ],
  [
    "How do I book a site inspection?",
    "Use the enquiry form below to tell us about your building and arrange a visit.",
  ],
];

function Photo({
  name,
  alt,
  sizes = "(max-width: 700px) 100vw, 55vw",
}: {
  name: string;
  alt: string;
  sizes?: string;
}) {
  return (
    <div className={`photo photo-${name}`} data-parallax>
      <Image fill src={`/media/${name}.webp`} alt={alt} sizes={sizes} />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#about" className="skip">
        Skip to content
      </a>
      <main>
        <Hero />
        <section id="about" className="about section">
          <p className="section-label">About AM HVAC</p>
          <div className="about-intro">
            <h2 data-lift>
              Heating, ventilation and air conditioning for buildings across the
              UAE.
            </h2>
          </div>
          <Photo
            name="ahu"
            alt="Detail of rooftop air handling equipment"
            sizes="185px"
          />
          <div className="about-foot">
            <p>
              From installation to preventive maintenance, we look after your
              system.
            </p>
            <a className="action" href="#services">
              Explore services <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section id="services" className="section services">
          <div className="service-reel">
            <div className="service-aperture">
              <div className="service-backdrop" aria-hidden="true" />
              <div className="count-mask" aria-hidden="true">
                <span className="service-number">{services.length}</span>
              </div>
              <h2 className="service-heading">
                <span>{services.length}</span> HVAC services
              </h2>
            </div>
          </div>
          <div className="service-grid">
            <figure>
              <Photo
                name="roof"
                alt="Network of metal ducts across a commercial rooftop"
              />
              <div className="service-details" aria-hidden="true">
                {["slat", "elbow", "fan"].map((name) => (
                  <div key={name}>
                    <Image
                      src={`/media/${name}.webp`}
                      fill
                      alt=""
                      sizes="14vw"
                    />
                  </div>
                ))}
              </div>
              <figcaption>Air distribution</figcaption>
            </figure>
            <ServiceList services={services} titleClass={serviceFont.className} />
          </div>
        </section>
        <section id="industries" className="section industries">
          <div className="intro-row">
            <h2 data-lift>The spaces we serve.</h2>
            <p>
              Industrial, commercial and residential HVAC services across the
              UAE.
            </p>
          </div>
          <div className="sector-grid">
            {[0, 2, 4].map((first) => (
              <div className="industry-spread" key={sectors[first][0]}>
                <div className="spread-stage">
                  {sectors
                    .slice(first, first + 2)
                    .map(([name, tag, title, alt]) => (
                      <figure key={name}>
                        <Photo name={name} alt={alt} />
                        <figcaption>
                          <span>{tag}</span>
                          <h3>{title}</h3>
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="process" className="section process">
          <h2 className="process-title" data-lift>
            How we work
          </h2>
          <Photo
            name="ahu"
            alt="Air handling units installed in line on a building roof"
            sizes="100vw"
          />
          <div className="step-grid">
            <div className="process-aside">
              <h3>
                From site inspection
                <br />
                to handover.
              </h3>
              <div className="process-stills" aria-hidden="true">
                {["slat", "elbow", "fan"].map((name) => (
                  <div key={name}>
                    <Image
                      src={`/media/${name}.webp`}
                      alt=""
                      fill
                      sizes="16vw"
                    />
                  </div>
                ))}
              </div>
            </div>
            <ol>
              {process.map(([title, description]) => (
                <li key={title}>
                  <div>
                    <h4 className="ink-title">{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section faq" id="questions">
          <h2 data-lift>Frequently asked questions</h2>
          <div className="answers">
            {questions.map(([question, answer]) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section quote-intro">
          <div>
            <h2 data-lift>
              <span className="line-mask">
                <span>Let’s make your</span>
              </span>{" "}
              <span className="line-mask">
                <span>space more</span>
              </span>{" "}
              <span className="line-mask">
                <span>comfortable.</span>
              </span>
            </h2>
            <div className="quote-foot">
              <p>
                Talk to us about a new installation, repair or maintenance plan.
              </p>
              <a className="action" href="#contact">
                Get a free quote <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Photo
            name="factory"
            alt="Architectural detail of a commercial building"
          />
        </section>
        <section id="contact" className="section enquiry">
          <div>
            <p className="section-label">Contact AM HVAC</p>
            <h2 data-lift>
              Tell us about
              <br />
              your project.
            </h2>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="section">
        <a
          href="#top"
          className="footer-mark"
          aria-label="AM HVAC, back to top"
        >
          <Image src="/media/am.png" width={175} height={79} alt="" />
        </a>
        <nav aria-label="Footer navigation">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-base">
          <span>AM HVAC</span>
          <span>United Arab Emirates</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <SectionMotion />
    </>
  );
}
