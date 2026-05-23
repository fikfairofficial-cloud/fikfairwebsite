import Container from './ui/Container.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import { AccordionItem } from './ui/Accordion.jsx'

export default function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Quick answers for participants"
          subtitle="Everything you need to know before registering for FIKFAIR 2026."
        />

        <div className="mx-auto grid max-w-3xl gap-3">
          <AccordionItem title="Who can join FIKFAIR 2026?" defaultOpen>
            University and high school students who love building, designing, analyzing, or pitching ideas are
            welcome. The final eligibility rules can be written in the registration guide.
          </AccordionItem>
          <AccordionItem title="Is this event online or onsite?">
            The event can be hybrid. Use the Contact section to publish updated location and online meeting
            information when ready.
          </AccordionItem>
          <AccordionItem title="Can I join more than one competition track?">
            To keep the experience fair and focused, participants usually choose one track. If you want to allow
            multiple tracks, it is easy to update the rule.
          </AccordionItem>
          <AccordionItem title="Where do I register?">
            Hit any Register button and contact us. When your registration form is ready, replace the link with
            your official registration URL.
          </AccordionItem>
        </div>
      </Container>
    </section>
  )
}
