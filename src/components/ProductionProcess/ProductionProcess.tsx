import { aboutCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionProcess.module.css";

const stageIds = ["silicone-mixing", "silicone-vulcanisation", "injection-moulding", "hose-manufacturing"];
const operationPhotos: Partial<Record<string, string>> = {
  "1-0": "/images/production/process/docx-silicone-sheet.webp",
  "1-1": "/images/production/process/docx-silicone-press.webp",
  "2-1": "/images/production/process/docx-mould.webp",
  "2-2": "/images/production/process/docx-granules.webp",
  "3-2": "/images/production/process/docx-hose-handwork.webp",
  "3-3": "/images/production/process/docx-hose-rack.webp",
};

export function ProductionProcess() {
  return (
    <section className={styles.section} id="production-process" aria-labelledby="process-title">
      <Container>
        <header className={styles.intro}>
          <h2 className={styles.title} id="process-title">{aboutCopy.stagesTitle}</h2>
        </header>
        <div className={styles.atlas}>
          <nav className={styles.stageNav} aria-labelledby="process-title">
            {aboutCopy.stages.map((stage, index) => <a key={stage.title} href={`#${stageIds[index]}`}>{stage.title}</a>)}
          </nav>
          <div className={styles.stages}>
            {aboutCopy.stages.map((stage, stageIndex) => (
              <article className={styles.stage} id={stageIds[stageIndex]} key={stage.title}>
                <header className={styles.stageHeader}>
                  <h3>{stage.title}</h3>
                  <p>{stage.intro}</p>
                </header>
                {stage.steps.map(([title, ...paragraphs], stepIndex) => {
                  const photo = operationPhotos[`${stageIndex}-${stepIndex}`];
                  return (
                    <section className={styles.operation} key={title}>
                      <div className={styles.copy}>
                        <h4>{title}</h4>
                        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                      {photo && (
                        <figure className={styles.visual}>
                          <Image className={styles.image} src={photo} alt="" fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1439px) 34vw, 410px" />
                        </figure>
                      )}
                    </section>
                  );
                })}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
