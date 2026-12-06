import CallToAction from '@/components/features/home/CalltoAction/CalltoAction'
import FeatureDcotor from '@/components/features/home/FeatureDoctor/FeatureDcotor'
import FeaturesSection from '@/components/features/home/FeaturesSection/FeaturesSection'
import Hero from '@/components/features/home/Hero/Hero'
import PopularSpecialties from '@/components/features/home/PopularSpecialtiesSection/PopularSpecialties'
import Process from '@/components/features/home/ProcessSection/Process'
import StatisticsSection from '@/components/features/home/StatisticsSection/StatisticsSection'
import Testimonial from '@/components/features/home/Testimonial/Testimonial'
import React from 'react'

const page = () => {
  return (
    <div className={`flex flex-col gap-12 md:gap-18 lg:gap-36 min-h-screen pt-10 md:pt-12 lg:pt-16`}>
      {/* Hero Section Start */}
      <section>
      <Hero />
      </section>
      {/* Hero Section End */}

      {/* Process Section */}
      <section>
        <Process />
      </section>

      {/* Popular Specialties Section*/}
      <section>
        <PopularSpecialties />
      </section>

      {/* Feature Doctor */}
      <section>
        <FeatureDcotor />
      </section>

      {/* Features Section */}
      <section>
        <FeaturesSection />
      </section>

      {/* Testimonials Section */}
      <section>
        <Testimonial />
      </section>

      {/* Statistics Section */}
      <section>
        <StatisticsSection />
      </section>

      {/* Call to Action Section */}
      <section>
        <CallToAction />
      </section>
    </div>
  )
}

export default page