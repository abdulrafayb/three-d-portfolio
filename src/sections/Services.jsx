import AnimatedHeaderSection from '../components/AnimatedHeaderSection';

function Services() {
  const text =
    'I build secure, high-performance full-stack apps with smoothUX to drive growth not headaches.';

  return (
    <section id='services' className='min-h-screen bg-black rounded-t-4xl'>
      <AnimatedHeaderSection
        subTitle={'Behind the scene, Beyond the screen'}
        title={'Services'}
        text={text}
        textColor={'text-white'}
      />
    </section>
  );
}

export default Services;
