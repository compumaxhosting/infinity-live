import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import PhoneCall from "@/components/PhoneCall";
import HistoricalLandmarkNav from "../extras/HistoricalLandmarkNav";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const sectionHeadingClass =
  "mb-4 text-xl sm:text-2xl text-orange-600 dark:text-orange-400";
const paragraphClass =
  "mb-5 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300";
const questionClass = "mb-2 text-lg sm:text-xl text-slate-900 dark:text-white";

const HistoricalLandmarkRestorationBrooklyn = () => {
  return (
    <>
      <main
        className={`${merriweather.className} brownstone-reference-page border-b bg-accent p-4 dark:bg-slate-950`}
      >
        <article className="container mx-auto max-w-5xl space-y-10 pb-14 pt-32 sm:pt-44">
          <HistoricalLandmarkNav />
          <header className="border-b border-slate-300 pb-8 dark:border-slate-700">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg">
                <Image
                  src="/historical-landmark/historical-img-2.webp"
                  alt="Historical landmark restoration in Brooklyn, NY"
                  width={1200}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div>
                <h1 className="mb-6 text-3xl text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
                  Historical Landmark Restoration in Brooklyn, NY
                </h1>

                <p className={paragraphClass}>
                  Historical landmark restoration in Brooklyn requires careful
                  attention to original materials, architectural details, facade
                  conditions, and applicable preservation requirements. Infinity
                  Construction NYC provides brownstone, limestone, masonry,
                  facade, and stoop restoration services for historic properties
                  throughout Brooklyn.
                </p>
              </div>
            </div>
          </header>
          <section>
            <h2 className={sectionHeadingClass}>Brooklyn Historic Districts</h2>
            <p className={paragraphClass}>
              Brooklyn contains many historic neighborhoods and designated
              historic districts, including Brooklyn Heights, Cobble Hill,
              Carroll Gardens, Clinton Hill, Park Slope, Boerum Hill, Crown
              Heights North, and Bedford-Stuyvesant.
            </p>
            <p className={paragraphClass}>
              Owners of properties in historic districts should determine
              whether proposed exterior work requires review or approval before
              construction begins. Requirements can vary depending on the
              property&apos;s designation and the type of work being proposed.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Brownstone Restoration in Brooklyn
            </h2>
            <p className={paragraphClass}>
              Brooklyn brownstones are known for distinctive facades, decorative
              stonework, stoops, cornices, masonry details, and other
              architectural features. Over time, exposure to moisture, weather,
              freeze-thaw conditions, and previous repairs can contribute to
              surface deterioration and masonry problems.
            </p>
            <p className={paragraphClass}>
              Brownstone facade restoration may include repairing damaged stone,
              restoring deteriorated surfaces, repointing masonry joints,
              repairing decorative elements, addressing water infiltration, and
              restoring the appearance of the exterior.
            </p>
            <p className={paragraphClass}>
              The appropriate restoration method depends on the existing
              material, condition, previous repairs, and architectural details
              of the building.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Brownstone Facade Restoration
            </h2>
            <p className={paragraphClass}>
              A brownstone facade should be evaluated before restoration work
              begins. Cracking, loose material, deteriorated mortar joints,
              staining, water damage, and damaged architectural details can
              indicate areas that require attention.
            </p>
            <p className={paragraphClass}>
              Restoration should focus on repairing existing materials where
              practical while maintaining the character of the property. For
              historic buildings, material selection and repair techniques are
              especially important because incompatible repairs can affect the
              appearance and performance of older masonry.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>Limestone Restoration</h2>
            <p className={paragraphClass}>
              Limestone is another common architectural material found on
              historic Brooklyn properties. Limestone restoration can include
              surface repair, patching, cleaning, replacement of severely
              deteriorated sections, and restoration of decorative architectural
              details.
            </p>
            <p className={paragraphClass}>
              The goal is to address deterioration while preserving the original
              appearance and character of the building.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Brownstone Stoop Restoration
            </h2>
            <p className={paragraphClass}>
              Historic Brooklyn stoops can include steps, risers, railings,
              cheek walls, landings, and decorative stonework. Deterioration may
              appear as cracks, worn surfaces, damaged masonry, or missing
              material.
            </p>
            <p className={paragraphClass}>
              Stoop restoration should consider both visible damage and
              contributing moisture or drainage conditions. Properly addressing
              the surrounding masonry and water exposure can help protect
              restored areas.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Brooklyn Historic Restoration Projects
            </h2>
            <p className={paragraphClass}>
              Historic restoration work can be found throughout Brooklyn
              neighborhoods such as Brooklyn Heights, Park Slope, Crown Heights,
              Bedford-Stuyvesant, Cobble Hill, and Carroll Gardens.
            </p>
            <p className={paragraphClass}>
              This section should display only verified Infinity Construction
              NYC projects. Add actual project addresses or neighborhood names,
              project descriptions, and before-and-after photographs when those
              details can be confirmed.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>Brooklyn Project Photos</h2>
            <p className={paragraphClass}>
              Use verified Infinity Construction NYC photographs to show:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Brownstone facade restoration</li>
              <li>Brownstone surface repair</li>
              <li>Historic stoop restoration</li>
              <li>Limestone restoration</li>
              <li>Masonry repointing</li>
              <li>Exterior restoration before-and-after results</li>
            </ul>
            <p className={paragraphClass}>
              Each image should have an accurate caption describing the work
              shown.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Frequently Asked Questions About Brooklyn Landmark Restoration
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className={questionClass}>
                  What is historical landmark restoration in Brooklyn?
                </h3>
                <p className={paragraphClass}>
                  Historical landmark restoration involves repairing and
                  preserving historically significant buildings while
                  maintaining their architectural character and meeting
                  applicable preservation requirements.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  Does a Brooklyn landmark property require approval for
                  exterior work?
                </h3>
                <p className={paragraphClass}>
                  Some work on designated landmarks or properties within
                  historic districts may require review or approval from the NYC
                  Landmarks Preservation Commission. Requirements depend on the
                  property and proposed work.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  Can a damaged Brooklyn brownstone facade be restored?
                </h3>
                <p className={paragraphClass}>
                  Yes. Depending on the condition and material, restoration may
                  include surface repair, patching, repointing, masonry repair,
                  and restoration of architectural details.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  Do you restore brownstone stoops in Brooklyn?
                </h3>
                <p className={paragraphClass}>
                  Brownstone stoop restoration can include repairs to steps,
                  risers, walls, landings, surfaces, and related masonry,
                  depending on the condition of the existing structure.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  Can limestone details be restored?
                </h3>
                <p className={paragraphClass}>
                  Yes. Limestone restoration can address damaged surfaces,
                  deteriorated sections, and architectural details while
                  maintaining the character of the original building.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  How can I check whether my Brooklyn property is landmarked?
                </h3>
                <p className={paragraphClass}>
                  Property owners can check the NYC Landmarks Preservation
                  Commission&apos;s official landmark maps and property
                  information to determine whether a building is located within
                  a designated historic district or has another landmark
                  designation.
                </p>
              </div>
              <div>
                <h3 className={questionClass}>
                  What should I do before restoring a historic Brooklyn
                  property?
                </h3>
                <p className={paragraphClass}>
                  First, determine the property&apos;s landmark status and
                  identify the condition of the facade, masonry, stonework,
                  stoop, and other exterior elements. Required approvals should
                  be confirmed before exterior work begins.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Explore Brownstone and Historic Restoration Services
            </h2>
            <p className={paragraphClass}>
              Infinity Construction NYC provides brownstone, limestone, masonry,
              facade, waterproofing, and historic restoration services
              throughout NYC. Visit the{" "}
              <Link
                href="/historical-landmark"
                className="text-orange-500 underline"
              >
                NYC restoration
              </Link>{" "}
              to explore additional restoration services and locations.
            </p>
          </section>
        </article>

        <HistoricalLandmarkNav />
      </main>
      <Footer />
      <PhoneCall />
    </>
  );
};

export default HistoricalLandmarkRestorationBrooklyn;
