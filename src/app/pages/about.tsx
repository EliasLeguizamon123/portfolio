/* eslint-disable tailwindcss/no-custom-classname */
import { User } from "lucide-react";

export default function About () {
    return (
        <section id="about" data-section="about">
            <div className="p-4 sm:px-4 md:px-32 lg:px-44">
                <h2 className="mb-6 flex items-center gap-x-3 pt-12 text-3xl font-semibold text-black/80 dark:text-white">
                    <User className="animate-bounce text-cyan-700" />
                    <p>
                        About
                    </p>
                </h2>
                <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                    <p>
                        I’m Elías Leguizamón, a Software Engineer and Tech Lead from Buenos Aires,
                        Argentina. I build web, mobile, and desktop applications, combining fullstack
                        development with experience in cloud infrastructure and DevOps.
                    </p>
                    <p>
                        At Giftitto, I lead the development of web and mobile products, guide
                        architectural decisions, and support the team in delivering reliable
                        software. At BiometricPro, I work on Azure infrastructure, deployment
                        pipelines, and automation to keep systems running smoothly.
                    </p>
                    <p>
                        I value simple, maintainable solutions, continuous learning, and sharing
                        knowledge. My background spans development, infrastructure, and teaching,
                        and I enjoy bringing those perspectives together to solve practical
                        problems. I’m also an open source enthusiast who enjoys contributing
                        to the community.
                    </p>
                </div>
            </div>
        </section>
    )
}