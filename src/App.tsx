import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Doctors } from './components/Doctors';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { Testimonials } from './components/Testimonials';
import { FaqAccordion } from './components/FaqAccordion';
import { AppointmentForm } from './components/AppointmentForm';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('Teeth Cleaning');
  const [prefilledNote, setPrefilledNote] = useState('');

  const scrollToAppointment = () => {
    const section = document.getElementById('appointment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('booking-name');
      if (nameInput instanceof HTMLInputElement) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToAppointment();
  };

  const handleConsultDoctor = (doctorName: string) => {
    setPrefilledNote(`Preferred doctor: ${doctorName}`);
    scrollToAppointment();
  };

  const handleBookSmileAssessment = () => {
    setSelectedService('Teeth Whitening');
    setPrefilledNote('Interested in a Smile Assessment / Cosmetic Consultation');
    scrollToAppointment();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar onBookClick={scrollToAppointment} />

      <main className="flex-1">
        <Hero onBookClick={scrollToAppointment} />
        <Services onSelectService={handleSelectService} />
        <WhyChooseUs />
        <Doctors onConsultDoctor={handleConsultDoctor} />
        <BeforeAfterGallery onBookAssessment={handleBookSmileAssessment} />
        <Testimonials />
        <FaqAccordion />
        <AppointmentForm
          selectedService={selectedService}
          prefilledNote={prefilledNote}
        />
      </main>

      <Footer onBookClick={scrollToAppointment} />
    </div>
  );
}
