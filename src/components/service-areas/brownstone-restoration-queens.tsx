import Footer from "@/components/Footer";
import PhoneCall from "@/components/PhoneCall";
import Image from "next/image";
import Link from "next/link";
import BrownstoneRestorationNav from "../extras/BrownstoneRestorationNav";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
	subsets: ["latin"],
	weight: ["300", "400", "700", "900"],
	variable: "--font-merriweather",
	display: "swap",
});

const sectionHeadingClass =
	"mb-4 text-xl text-orange-600 dark:text-orange-400 sm:text-2xl";
const subheadingClass =
	"mb-3 text-lg text-slate-900 dark:text-white sm:text-xl";
const paragraphClass =
	"mb-5 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg";
const listClass =
	"mb-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg";
const orderedListClass =
	"mb-5 list-decimal space-y-3 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg";

const BrownstoneRestorationQueens = () => {
	return (
    <>
      <main
        className={`${merriweather.className} brownstone-reference-page border-b bg-accent p-4 dark:bg-slate-950`}
      >
        <article className="container mx-auto max-w-5xl space-y-10 pb-14 pt-32 sm:pt-44">
          <header className="border-b border-slate-300 pb-8 dark:border-slate-700">
            <h1 className="mb-6 text-3xl text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Brownstone Restoration in Queens, NY
            </h1>
            <div className="relative overflow-hidden rounded-2xl sm:m-10 border border-slate-200 shadow-xl dark:border-slate-700">
              <Image
                src="/historical-landmark/brownstone-restoration-queens.webp"
                alt="Brownstone Restoration in Queens, NY"
                width={1600}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <BrownstoneRestorationNav />

            <p className={paragraphClass}>
              <Link
                href="/brownstone-restoration"
                className="text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-600"
              >
                Brownstone restoration in Queens
              </Link>{" "}
              involves repairing deteriorated facades, stoops, masonry,
              architectural details, and moisture-related damage while
              preserving the property&apos;s original character. The right
              restoration approach depends on the condition of the brownstone,
              the cause of deterioration, and whether the property has historic
              or landmark requirements.
            </p>
            <p className={paragraphClass}>
              <Link
                href="/"
                className="text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-600"
              >
                Infinity Construction NYC
              </Link>{" "}
              provides brownstone and limestone restoration, masonry repair,
              waterproofing, and stoop restoration services throughout New York
              City, including Queens.
            </p>
          </header>

          <section>
            <h2 className={sectionHeadingClass}>
              Brownstone Restoration Services in Queens
            </h2>
            <h3 className={subheadingClass}>Brownstone Facade Restoration</h3>
            <p className={paragraphClass}>
              Brownstone facades can develop cracks, erosion, surface
              deterioration, and loose material because of weather, moisture,
              temperature changes, and previous repairs. Restoration may include
              localized brownstone repair, resurfacing, masonry work, and
              restoration of architectural details.
            </p>
            <p className={paragraphClass}>
              A proper assessment should identify both visible damage and the
              conditions contributing to it.
            </p>

            <h3 className={subheadingClass}>Brownstone Stoop Restoration</h3>
            <p className={paragraphClass}>
              Brownstone stoops are exposed to weather and daily foot traffic.
              Restoration can include repairing damaged steps, deteriorated
              surfaces, masonry joints, and related architectural features.
            </p>

            <h3 className={subheadingClass}>Masonry Repair and Repointing</h3>
            <p className={paragraphClass}>
              Deteriorated mortar can allow moisture to enter masonry.
              Repointing replaces damaged mortar joints with compatible material
              and can help protect surrounding masonry from further water
              penetration.
            </p>

            <h3 className={subheadingClass}>Brownstone Waterproofing</h3>
            <p className={paragraphClass}>
              Water infiltration can contribute to brownstone and masonry
              deterioration. Waterproofing should address the source of moisture
              rather than simply covering visible damage.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              How Does Brownstone Restoration Work?
            </h2>
            <p className={paragraphClass}>A typical project includes:</p>
            <ol className={orderedListClass}>
              <li>
                <strong>Inspection</strong> of the facade, stoop, masonry, and
                architectural details.
              </li>
              <li>
                <strong>Condition assessment</strong> to identify deterioration
                and possible causes.
              </li>
              <li>
                <strong>Scope development</strong> for the required repairs.
              </li>
              <li>
                <strong>Permit review</strong> to determine whether NYC or LPC
                approvals apply.
              </li>
              <li>
                <strong>Restoration work</strong> including brownstone, masonry,
                stoop, or waterproofing repairs.
              </li>
              <li>
                <strong>Final inspection</strong> to review the completed work.
              </li>
            </ol>
            <p className={paragraphClass}>
              The exact process depends on the property&apos;s condition and
              project requirements.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Does Brownstone Restoration Require an LPC Permit?
            </h2>
            <p className={paragraphClass}>
              <strong>Not always.</strong> Requirements depend on the
              property&apos;s landmark status and the proposed exterior work.
              Properties located within NYC historic districts or individually
              designated landmarks may require Landmarks Preservation Commission
              review before certain work begins.
            </p>
            <p className={paragraphClass}>
              Property owners should verify the property&apos;s status and
              applicable requirements before starting exterior restoration.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              How Much Does Brownstone Restoration in Queens Cost?
            </h2>
            <p className={paragraphClass}>
              There is no standard price because every property is different.
              Cost can depend on facade size, extent of deterioration, stoop
              condition, masonry repairs, accessibility, architectural details,
              waterproofing, materials, and permitting requirements.
            </p>
            <p className={paragraphClass}>
              A professional inspection and detailed scope are needed for an
              accurate estimate.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              How to Choose a Brownstone Restoration Contractor
            </h2>
            <p className={paragraphClass}>
              Look for a contractor with experience in brownstone, limestone,
              masonry, and historic exterior restoration. Before hiring, ask
              about:
            </p>
            <ul className={listClass}>
              <li>Previous brownstone restoration experience</li>
              <li>Proposed repair methods and materials</li>
              <li>Waterproofing and moisture problems</li>
              <li>Historic preservation requirements</li>
              <li>Licensing and insurance</li>
              <li>Written scope of work and estimate</li>
            </ul>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Why Choose Infinity Construction NYC?
            </h2>
            <p className={paragraphClass}>
              Infinity Construction NYC offers brownstone and limestone
              restoration, masonry repair, waterproofing, historical
              restoration, and brownstone stoop services in Queens and
              throughout New York City.
            </p>
            <p className={paragraphClass}>
              The appropriate restoration solution depends on the
              property&apos;s specific condition. A professional assessment can
              determine whether the project requires localized repairs,
              resurfacing, masonry work, stoop restoration, waterproofing, or a
              combination of services.
            </p>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className={subheadingClass}>
                  What is brownstone restoration?
                </h3>
                <p className={paragraphClass}>
                  It is the repair and preservation of deteriorated brownstone,
                  facades, stoops, masonry, and architectural details.
                </p>
              </div>
              <div>
                <h3 className={subheadingClass}>
                  Can damaged brownstone be repaired?
                </h3>
                <p className={paragraphClass}>
                  Often, yes. Depending on the severity of deterioration,
                  brownstone may be repaired or resurfaced instead of completely
                  replaced.
                </p>
              </div>
              <div>
                <h3 className={subheadingClass}>
                  What causes brownstone to deteriorate?
                </h3>
                <p className={paragraphClass}>
                  Moisture, weathering, freeze-thaw cycles, deteriorated mortar,
                  poor drainage, and previous repairs can contribute to
                  deterioration.
                </p>
              </div>
              <div>
                <h3 className={subheadingClass}>
                  Does every Queens brownstone need an LPC permit?
                </h3>
                <p className={paragraphClass}>
                  No. Requirements depend on the property&apos;s landmark status
                  and the proposed work.
                </p>
              </div>
              <div>
                <h3 className={subheadingClass}>
                  How long does brownstone restoration take?
                </h3>
                <p className={paragraphClass}>
                  The timeline varies according to the size, condition,
                  accessibility, and scope of the property.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className={sectionHeadingClass}>
              Professional Brownstone Restoration in Queens
            </h2>
            <p className={paragraphClass}>
              Proper brownstone restoration addresses both visible damage and
              its underlying causes. Evaluating the facade, masonry, stoop,
              architectural details, and moisture conditions helps determine the
              right restoration strategy.
            </p>
            <p className={paragraphClass}>
              If your Queens property needs brownstone repair, stoop
              restoration, masonry work, or waterproofing, Infinity Construction
              NYC can assess the property and determine the appropriate next
              steps.
            </p>
          </section>
        </article>
      </main>
      <Footer />
      <PhoneCall />
    </>
  );
};

export default BrownstoneRestorationQueens;
