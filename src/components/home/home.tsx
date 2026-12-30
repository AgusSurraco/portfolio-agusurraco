import { ClientBar } from "@/components/home/client-bar";
import { ContactBanner } from "@/components/home/contact-banner";
import { EducationSection } from "@/components/home/education";
import { ExperienceSection } from "@/components/home/experience";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Interests } from "@/components/home/interests";
import { WorkApproach } from "@/components/home/work-approach";
import { Footer } from "@/components/layout/footer";
export function HomePage(){return <main className="theme-nk"><Hero/><ClientBar/><FeaturedProjects/><ExperienceSection/><WorkApproach/><EducationSection/><ContactBanner/><Interests/><Footer/></main>}
