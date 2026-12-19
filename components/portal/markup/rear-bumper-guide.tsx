import Image from "next/image";
import Link from "next/link";
import {
  REAR_BUMPER_BEHIND,
  REAR_BUMPER_CAVEATS,
  REAR_BUMPER_PARTS_NOTE,
  REAR_BUMPER_REFIT,
  REAR_BUMPER_SOURCE,
  REAR_BUMPER_STAGES,
  REAR_BUMPER_SUMMARY,
  REAR_BUMPER_TOOLS,
  bumperPhoto,
} from "@/lib/portal/rear-bumper";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const source = REAR_BUMPER_SOURCE;

function PhotoGrid({ numbers }: { numbers: number[] }) {
  return (
    <div className="photo-grid">
      {numbers.map((n) => {
        const item = bumperPhoto(n);
        return (
          <figure key={item.n} className="photo">
            <a href={item.src} {...ext} className="photo-frame" aria-label={`Open photo ${item.n} full size`}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
              />
            </a>
            <figcaption>
              <span className="photo-num">Photo {item.n}</span> {item.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function RearBumperCredit() {
  return (
    <aside className="credit" aria-label="Attribution">
      <p>
        Photos and the original steps by <strong>{source.author}</strong> on {source.site}: post #{source.postNumber} in{" "}
        <a href={source.threadUrl} {...ext}>
          “{source.threadTitle}”
        </a>
        , {source.posted}. The step text on this page is our summary of that post.
      </p>
      <p>
        The photos are hosted here with credit to their author. They are outside this site&apos;s MIT and CC BY 4.0 grants and
        remain the property of their author.
      </p>
      <p className="inline-links">
        <a href={source.postUrl} {...ext}>
          Original post
        </a>
        <a href={source.threadUrl} {...ext}>
          Forum thread
        </a>
        <a href={source.notice} {...ext}>
          Photo notice
        </a>
      </p>
    </aside>
  );
}

export function RearBumperGuide() {
  return (
    <>
      <header className="doc-head">
        <p className="crumb">
          <Link href="/towing">Towing</Link>
        </p>
        <h1>Rear bumper corner removal</h1>
        <p className="lede">Taking off the right rear corner of the bumper, step by step.</p>
        <div className="prose">
          <p>{REAR_BUMPER_SUMMARY}</p>
        </div>
      </header>

      <RearBumperCredit />

      <section id="before" className="doc-section">
        <h2>Before you start</h2>
        <div className="note warn">
          <p>
            <strong>Read these first.</strong>
          </p>
          <ul className="list">
            {REAR_BUMPER_CAVEATS.map((caveat) => (
              <li key={caveat}>{caveat}</li>
            ))}
          </ul>
        </div>
        <h3>Tools</h3>
        <ul className="list">
          {REAR_BUMPER_TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <PhotoGrid numbers={[1]} />
      </section>

      {REAR_BUMPER_STAGES.map((stage) => (
        <section key={stage.id} id={stage.id} className="doc-section">
          <h2>{stage.title}</h2>
          <ol className="steps alpha prose">
            {stage.steps.map((step) => (
              <li key={step}>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          {stage.id === "pdc" ? (
            <p className="prose muted">
              Source for the sensor plug:{" "}
              <a href={source.sensorPostUrl} {...ext}>
                post #11
              </a>{" "}
              in the same thread.
            </p>
          ) : null}
          <PhotoGrid numbers={stage.photos} />
        </section>
      ))}

      <section id="behind" className="doc-section">
        <h2>{REAR_BUMPER_BEHIND.title}</h2>
        <div className="prose">
          <p>{REAR_BUMPER_BEHIND.text}</p>
        </div>
        <PhotoGrid numbers={REAR_BUMPER_BEHIND.photos} />
      </section>

      <section id="refit" className="doc-section">
        <h2>Refitting and parts</h2>
        <div className="prose">
          <p>{REAR_BUMPER_REFIT}</p>
          <p>
            {REAR_BUMPER_PARTS_NOTE}{" "}
            <a href={source.partsPostUrl} {...ext}>
              Post #9
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
