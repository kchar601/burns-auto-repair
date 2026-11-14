import PageHeader from "./../../components/PageHeader/PageHeader";
import RatingDisplay from "./../../components/RatingDisplay/RatingDisplay";
import ReviewList from "./../../components/ReviewList/ReviewList";
import noBreak from "./../../hooks/noBreak.module.css";
import Seo from "../../components/Seo/Seo";
import { buildBreadcrumbSchema } from "../../seo/seoConfig";

const TESTIMONIALS_TITLE = "Auto Repair Reviews in Newtown, PA | Burns' Auto Repair";
const TESTIMONIALS_DESCRIPTION =
  "Read reviews from Newtown-area drivers who trust Burns' Auto Repair for honest mechanics, clear communication, and reliable auto repair service.";

function Testimonials() {
  return (
    <main>
      <Seo
        title={TESTIMONIALS_TITLE}
        description={TESTIMONIALS_DESCRIPTION}
        canonicalPath="/testimonials"
        structuredData={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Testimonials", path: "/testimonials" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Reviews"
        title={
          <>
            What Your Neighbors{" "}
            <span className={noBreak.noBreak}>Are Saying</span>
          </>
        }
        sub="Don't just take our word for it. With a 5.0 rating across 1,500+ reviews, we are proud to be Newtown's most trusted mechanics."
      />
      <section className="section">
        <div className="container">
          <RatingDisplay />
          <ReviewList />
        </div>
      </section>
    </main>
  );
}

export default Testimonials;
