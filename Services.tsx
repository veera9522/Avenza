import { Target, Zap, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Link } from '../components/Link';
import { Breadcrumb } from '../components/Breadcrumb';
import { webPageSchema, breadcrumbSchema } from '../utils/schema';
import { siteMetadata } from '../utils/seo';

export const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Strategic Planning',
      description:
        'Develop winning strategies with our expert planning services. We help businesses define vision, set objectives, and create actionable roadmaps for sustainable growth.',
      benefits: [
        'Vision and mission development',
        'Market analysis and positioning',
        'Strategic roadmap creation',
        'Performance metrics definition',
      ],
      path: '/services/strategic-planning',
    },
    {
      icon: Zap,
      title: 'Digital Transformation',
      description:
        'Accelerate your digital journey with our transformation consulting. We provide technology integration, process automation, and digital innovation solutions.',
      benefits: [
        'Technology assessment and strategy',
        'Digital process automation',
        'Cloud migration and integration',
        'Innovation workshops',
      ],
      path: '/services/digital-transformation',
    },
    {
      icon: Shield,
      title: 'Process Optimization',
      description:
        'Streamline operations and boost efficiency with our process optimization services. Lean methodologies, workflow analysis, and continuous improvement.',
      benefits: [
        'Workflow analysis and mapping',
        'Lean methodology implementation',
        'Performance optimization',
        'Cost reduction strategies',
      ],
      path: '/services/process-optimization',
    },
    {
      icon: TrendingUp,
      title: 'Change Management',
      description:
        'Navigate organizational change successfully. Our change management experts ensure smooth transitions, stakeholder engagement, and lasting results.',
      benefits: [
        'Change impact assessment',
        'Stakeholder engagement plans',
        'Communication strategies',
        'Training and support programs',
      ],
      path: '/services/change-management',
    },
  ];

  const breadcrumbItems = [{ name: 'Services', path: '/services' }];

  const schemas = [
    webPageSchema(
      'Our Services | Avenza Consulting',
      'Comprehensive consulting services',
      `${siteMetadata.siteUrl}/services`
    ),
    breadcrumbSchema([
      { name: 'Home', url: siteMetadata.siteUrl },
      { name: 'Services', url: `${siteMetadata.siteUrl}/services` },
    ]),
  ];

  return (
    <>
      <SEOHead page="services" additionalSchemas={schemas} />
      <Breadcrumb items={breadcrumbItems} />

      <section className="py-12 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Consulting Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive solutions designed to drive your business forward and achieve
              sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <article
                key={service.path}
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow"
              >
                <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <h3 className="font-semibold text-gray-900 mb-3">Key Benefits:</h3>
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={service.path}
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how our services can help transform your business.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Schedule Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};
