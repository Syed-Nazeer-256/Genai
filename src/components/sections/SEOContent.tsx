const faqs = [
  {
    question: "What are Generative AI services?",
    answer:
      "Generative AI services help businesses design, build, integrate and operate AI systems that can create content, summarize information, answer questions, analyze documents, automate workflows and generate insights from enterprise data. For enterprises, the service usually includes strategy, data readiness, model selection, cloud architecture, governance, deployment and ongoing optimization.",
  },
  {
    question: "Why choose Rapyder for GenAI services in India?",
    answer:
      "Rapyder combines GenAI expertise with cloud, data, DevOps, managed services and regulated-industry delivery experience. Its GenAI positioning focuses on secure production systems, not one-off demos, with use cases across chatbots, post-call analysis, intelligent document processing, analytics, recommendations, voice search, BFSI, healthcare and retail.",
  },
  {
    question: "Does Rapyder build GenAI solutions on AWS?",
    answer:
      "Yes. Rapyder highlights AWS Premier Partner status and AWS GenAI Competency, and its GenAI services can use AWS technologies such as Amazon Bedrock, Amazon SageMaker, AWS Lambda and Amazon S3 depending on the architecture and business use case.",
  },
  {
    question: "Which industries can use Rapyder's GenAI solutions?",
    answer:
      "Rapyder's GenAI solutions are relevant for BFSI and fintech, healthcare, retail and e-commerce, contact centers, IT-ITeS, media and entertainment, manufacturing, education, and other data-heavy businesses that need secure automation, personalization, analytics or document intelligence.",
  },
  {
    question: "How does Rapyder help move from GenAI POC to production?",
    answer:
      "Rapyder starts with discovery and readiness assessment, identifies high-value use cases, prepares data, selects and configures the right model pattern, builds the cloud architecture, integrates the solution into existing workflows, then monitors cost, quality, latency, security and user adoption after launch.",
  },
  {
    question: "Is enterprise data secure in a GenAI implementation?",
    answer:
      "Enterprise GenAI must be designed with access control, encryption, audit logs, grounding, monitoring and compliance requirements from the start. Rapyder's GenAI messaging emphasizes data governance, ethical AI, privacy, security, SOC 2, ISO 27001 and regulated-industry compliance needs.",
  },
  {
    question: "What is a good first GenAI use case?",
    answer:
      "A good first use case has clear data access, measurable ROI and manageable risk. Strong starting points include customer support chatbots, post-call analysis, document processing, internal knowledge assistants, executive reporting, conversational BI, retail recommendations and BFSI document workflows.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function SEOContent() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-black px-6 py-24 text-white md:px-10 md:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-white/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(251,191,36,0.09),transparent_34%),radial-gradient(ellipse_at_80%_20%,rgba(14,165,233,0.1),transparent_32%)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
            SEARCH / PRODUCTION CONTEXT
          </div>
          <h2 className="mt-6 max-w-[13ch] text-4xl font-semibold leading-[0.98] tracking-tighter md:text-6xl lg:text-[76px]">
            Generative AI services in India,
            <span className="block bg-gradient-to-r from-amber-200 via-white to-amber-300 bg-clip-text text-transparent">
              built for real enterprise constraints.
            </span>
          </h2>
          <p className="mt-8 max-w-[58ch] text-base leading-relaxed text-white/68 md:text-lg">
            Start with one high-value workflow. Rapyder will help you validate
            feasibility, define success metrics and build a GenAI roadmap that
            can move beyond the demo.
          </p>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {[
              "AWS GenAI",
              "Amazon Bedrock",
              "BFSI",
              "Healthcare",
              "Retail",
              "SOC 2",
              "ISO 27001",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-5 text-sm leading-relaxed text-white/68 md:text-base">
            <p>
              Rapyder Cloud Solutions helps enterprises move from AI
              experimentation to production-ready Generative AI systems. As a
              cloud-native consulting partner with deep AWS, data, DevOps,
              migration, modernization and managed-services experience, Rapyder
              designs GenAI solutions that connect safely to existing business
              systems, handle enterprise data responsibly and deliver outcomes
              teams can measure after launch.
            </p>
            <p>
              For Indian enterprises, GenAI adoption is rarely just a model
              choice. BFSI teams need KYC, AML, PCI DSS and audit-aware
              workflows. Healthcare teams need privacy-first handling for
              sensitive patient information. Retail and e-commerce teams need
              multilingual discovery, recommendations, inventory intelligence
              and support automation that can scale during demand spikes.
            </p>
            <p>
              Rapyder&apos;s Generative AI services address these requirements
              through a production path: readiness workshops, data preparation,
              foundation model selection, secure cloud architecture,
              integration, deployment, monitoring and continuous optimization.
              Depending on the use case, solutions can use AWS services such as
              Amazon Bedrock, Amazon SageMaker, AWS Lambda and Amazon S3, plus
              the broader cloud and data stack needed to support real workloads.
            </p>
            <p>
              The result is GenAI that can be piloted quickly, deployed
              responsibly and improved continuously. Whether the need is a GenAI
              customer support chatbot, intelligent document processing,
              conversational BI, voice search, recommendation systems,
              automated reporting, healthcare documentation or BFSI risk
              intelligence, Rapyder focuses on one question: what should AI help
              the business do better, faster and more securely?
            </p>
          </div>

          <div>
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
              Common Questions
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium tracking-tight text-white md:text-lg">
                    <span>{faq.question}</span>
                    <span className="mt-1 font-mono text-xs text-amber-300 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-white/62 md:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
