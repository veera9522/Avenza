import { ArrowRight, CheckCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Link } from '../components/Link';
import { Breadcrumb } from '../components/Breadcrumb';
import { webPageSchema, breadcrumbSchema, serviceSchema } from '../utils/schema';
import { siteMetadata, pageMetadata } from '../utils/seo';

interface ServiceDetailProps {
  serviceKey: 'strategic-planning' | 'digital-transformation' | 'process-optimization' | 'change-management';
}

const serviceContent = {
  'strategic-planning': {
    title: 'Strategic Planning',
    description: 'Develop winning strategies with our expert strategic planning services. We help businesses define vision, set objectives, and create actionable roadmaps for sustainable growth and competitive advantage.',
    overview: 'Our strategic planning services help organizations chart their course for long-term success. We work closely with leadership teams to develop comprehensive strategies that align with your vision, capitalize on opportunities, and navigate challenges effectively.',
    approach: [
      'Vision and Mission Development: Define clear purpose and direction',
      'Market Analysis: Understand competitive landscape and opportunities',
      'Strategic Goal Setting: Establish measurable objectives',
      'Roadmap Creation: Develop actionable implementation plans',
      'Performance Metrics: Define KPIs to track progress',
    ],
    benefits: [
      'Clear strategic direction and alignment',
      'Improved decision-making framework',
      'Enhanced competitive positioning',
      'Measurable goals and accountability',
      'Increased stakeholder engagement',
    ],
    deliverables: [
      'Comprehensive strategic plan document',
      'Market analysis and insights report',
      'Strategic roadmap with timelines',
      'Performance dashboard and KPIs',
      'Implementation support and guidance',
    ],
  },
  'digital-transformation': {
    title: 'Digital Transformation',
    description: 'Accelerate your digital journey with our transformation consulting. We provide technology integration, process automation, and digital innovation solutions to modernize your business operations.',
    overview: 'In today\'s rapidly evolving digital landscape, transformation is essential for staying competitive. Our digital transformation services help you leverage technology to enhance operations, improve customer experiences, and drive innovation.',
    approach: [
      'Digital Maturity Assessment: Evaluate current capabilities',
      'Technology Strategy: Identify optimal digital solutions',
      'Process Automation: Streamline operations with technology',
      'Cloud Migration: Move to scalable infrastructure',
      'Innovation Workshops: Foster digital-first culture',
    ],
    benefits: [
      'Improved operational efficiency',
      'Enhanced customer experience',
      'Increased agility and scalability',
      'Data-driven decision making',
      'Competitive advantage through innovation',
    ],
    deliverables: [
      'Digital transformation roadmap',
      'Technology assessment report',
      'Process automation recommendations',
      'Cloud migration strategy',
      'Change management plan',
    ],
  },
  'process-optimization': {
    title: 'Process Optimization',
    description: 'Streamline operations and boost efficiency with our process optimization services. We apply lean methodologies, workflow analysis, and continuous improvement practices to eliminate waste and maximize value.',
    overview: 'Operational excellence is achieved through continuous process improvement. Our process optimization services identify bottlenecks, eliminate inefficiencies, and implement best practices to enhance productivity and reduce costs.',
    approach: [
      'Process Mapping: Document current state workflows',
      'Performance Analysis: Identify inefficiencies and bottlenecks',
      'Lean Implementation: Apply proven methodologies',
      'Workflow Redesign: Create optimized processes',
      'Continuous Improvement: Establish ongoing optimization culture',
    ],
    benefits: [
      'Reduced operational costs',
      'Improved process efficiency',
      'Higher quality outputs',
      'Better resource utilization',
      'Increased customer satisfaction',
    ],
    deliverables: [
      'Current state process maps',
      'Process optimization recommendations',
      'Redesigned workflow documentation',
      'Implementation roadmap',
      'Performance metrics and monitoring tools',
    ],
  },
  'change-management': {
    title: 'Change Management',
    description: 'Navigate organizational change successfully with our change management consulting. We ensure smooth transitions, stakeholder engagement, and lasting results through proven methodologies.',
    overview: 'Successful change requires more than just a good plan—it requires people buy-in and effective execution. Our change management services help organizations navigate transitions smoothly while maintaining productivity and morale.',
    approach: [
      'Change Impact Assessment: Understand scope and implications',
      'Stakeholder Analysis: Identify key influencers and concerns',
      'Communication Strategy: Develop clear messaging',
      'Training Programs: Equip teams with new skills',
      'Resistance Management: Address concerns proactively',
    ],
    benefits: [
      'Higher adoption rates',
      'Reduced resistance to change',
      'Maintained productivity during transition',
      'Improved employee engagement',
      'Sustainable change outcomes',
    ],
    deliverables: [
      'Change impact assessment report',
      'Stakeholder engagement plan',
      'Communication strategy and materials',
      'Training program and resources',
      'Change monitoring dashboard',
    ],
  },
};

export const ServiceDetail = ({ serviceKey }: ServiceDetailProps) => {
  const service = serviceContent[serviceKey];
  const metadata = pageMetadata[serviceKey];

  const breadcrumbItems = [
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${serviceKey}` },
  ];

  const schemas = [
    webPageSchema(
      metadata.title,
      metadata.description,
      `${siteMetadata.siteUrl}/services/${serviceKey}`
    ),
    serviceSchema(service.title, service.description),
    breadcrumbSchema([
      { name: 'Home', url: siteMetadata.siteUrl },
      { name: 'Services', url: `${siteMetadata.siteUrl}/services` },
      { name: service.title, url: `${siteMetadata.siteUrl}/services/${serviceKey}` },
    ]),
  ];

  return (
    <>
      <SEOHead page={serviceKey} additionalSchemas={schemas} />
      <Breadcrumb items={breadcrumbItems} />

      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">{service.description}</p>
          </header>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-600 leading-relaxed">{service.overview}</p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Approach</h2>
            <div className="space-y-4">
              {service.approach.map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-600 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Benefits</h2>
            <div className="bg-blue-50 rounded-xl p-6 space-y-3">
              {service.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">•</span>
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Deliverables</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.deliverables.map((deliverable, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors"
                >
                  <p className="text-gray-700">{deliverable}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
              Contact us to learn how our {service.title.toLowerCase()} services can transform
              your business.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Schedule Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </section>
        </div>
      </article>
    </>
  );
};
