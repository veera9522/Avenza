import { Users, Award, Globe, Heart } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { webPageSchema, breadcrumbSchema } from '../utils/schema';
import { siteMetadata } from '../utils/seo';

export const About = () => {
  const values = [
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our priority. We build lasting partnerships based on trust and results.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We deliver exceptional quality in everything we do, exceeding expectations consistently.',
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'We embrace new ideas and technologies to provide cutting-edge solutions.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and ethical practices in all interactions.',
    },
  ];

  const breadcrumbItems = [{ name: 'About Us', path: '/about' }];

  const schemas = [
    webPageSchema(
      'About Us | Avenza Consulting',
      'Learn about Avenza Consulting',
      `${siteMetadata.siteUrl}/about`
    ),
    breadcrumbSchema([
      { name: 'Home', url: siteMetadata.siteUrl },
      { name: 'About Us', url: `${siteMetadata.siteUrl}/about` },
    ]),
  ];

  return (
    <>
      <SEOHead page="about" additionalSchemas={schemas} />
      <Breadcrumb items={breadcrumbItems} />

      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Avenza Consulting</h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We are a team of experienced consultants dedicated to helping businesses achieve
              sustainable growth and operational excellence.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              At Avenza Consulting, our mission is to empower organizations to reach their full
              potential through strategic guidance, innovative solutions, and unwavering support.
              We believe that every business has unique challenges and opportunities, and we tailor
              our approach to deliver results that matter.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With decades of combined experience across industries, our team brings deep expertise
              in strategic planning, digital transformation, process optimization, and change
              management. We partner with our clients to navigate complex challenges and seize
              growth opportunities.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us</h2>
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Proven Track Record</h3>
                <p className="text-gray-600 leading-relaxed">
                  We have successfully partnered with organizations across various industries,
                  delivering measurable results and lasting impact.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Team</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our consultants bring diverse expertise and real-world experience, ensuring
                  practical solutions that work.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Tailored Approach</h3>
                <p className="text-gray-600 leading-relaxed">
                  We understand that one size doesn't fit all. Every engagement is customized to
                  meet your specific needs and objectives.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Long-Term Partnership</h3>
                <p className="text-gray-600 leading-relaxed">
                  We're committed to your ongoing success, providing support beyond project
                  completion to ensure sustainable results.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
              Discover how Avenza Consulting can help transform your business and achieve your
              strategic goals.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Contact Us Today
            </a>
          </section>
        </div>
      </article>
    </>
  );
};
