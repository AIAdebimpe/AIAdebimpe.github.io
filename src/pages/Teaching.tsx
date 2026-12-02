
import { teachingExperience } from '../data/teaching'

import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'

import TeachingHighlights from '../components/teaching/TeachingHighlights'
import TeachingExperienceCard from '../components/teaching/TeachingExperienceCard'
import TeachingExpertise from '../components/teaching/TeachingExpertise'
import TeachingPhilosophy from '../components/teaching/TeachingPhilosophy'
import SupervisionMentorship from '../components/teaching/SupervisionMentorship'

import CallToAction from '../components/home/CallToAction'

export default function Teaching() {
  return (
    <>
      <PageHeader
        label="Academic Teaching & Mentorship"
        title="Teaching"
        description="Developing the next generation of engineers through research-informed teaching, computational problem-solving and practical learning."
      />

      <TeachingHighlights />

      <section className="py-16">
        <Container>

          <SectionHeading
            title="Teaching Experience"
            subtitle="Academic teaching contributions across undergraduate and postgraduate engineering education."
          />

          <div className="mt-8 space-y-8">

            {teachingExperience.map((experience) => (
              <TeachingExperienceCard
                key={experience.id}
                experience={experience}
              />
            ))}

          </div>

        </Container>
      </section>

      <TeachingExpertise />

      <TeachingPhilosophy />

      <SupervisionMentorship />

      <CallToAction />
    </>
  )
}
