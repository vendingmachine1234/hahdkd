import React from 'react';
import { SparklesIcon, CreditCardIcon, PhoneIcon, BookOpenIcon } from '../components/icons';

interface ServicesPageProps {
    onNavigateHome: () => void;
}

const services = [
    {
        icon: <BookOpenIcon className="w-10 h-10 text-primary" />,
        title: 'Extensive Hotel Collection',
        description: 'Browse a wide variety of curated hotels to find the perfect match for your travel needs, from budget-friendly options to luxury suites.'
    },
    {
        icon: <CreditCardIcon className="w-10 h-10 text-primary" />,
        title: 'Seamless & Secure Booking',
        description: 'Enjoy a hassle-free booking process with transparent pricing and secure payment gateways. Your dream stay is just a few clicks away.'
    },
    {
        icon: <PhoneIcon className="w-10 h-10 text-primary" />,
        title: '24/7 Customer Support',
        description: 'Our dedicated support team is available around the clock to assist you with any questions or concerns, before, during, and after your trip.'
    },
    {
        icon: <SparklesIcon className="w-10 h-10 text-primary" />,
        title: 'Exclusive Deals',
        description: 'Get access to special rates and exclusive deals that you won\'t find anywhere else. We work hard to bring you the best value for your money.'
    }
];

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigateHome }) => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">How We Elevate Your Travel</h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">At Hotel Finder, we are committed to providing you with unparalleled service and convenience for a memorable journey.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {services.map((service, index) => (
                        <div key={index} className="flex items-start gap-6 p-8 bg-white rounded-lg border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="flex-shrink-0 bg-primary/10 p-4 rounded-full">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* How It Works Section */}
                <div className="mt-20 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-12">A Simple Path to Your Perfect Stay</h2>
                    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                         {/* Connecting Line - purely decorative */}
                        <div className="hidden md:block absolute w-full h-0.5 bg-gray-200" style={{ top: '2.5rem', left: 0, transform: 'translateY(-50%)' }} aria-hidden="true"></div>
                        
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-20 h-20 flex items-center justify-center bg-gray-50 border-4 border-white rounded-full text-primary mb-4">
                                <span className="text-3xl font-bold">1</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Search</h3>
                            <p className="text-gray-600">Enter your destination and dates to explore a vast collection of hotels.</p>
                        </div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-20 h-20 flex items-center justify-center bg-gray-50 border-4 border-white rounded-full text-primary mb-4">
                                <span className="text-3xl font-bold">2</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Select & Book</h3>
                            <p className="text-gray-600">Choose your ideal room and complete your booking with our secure system.</p>
                        </div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-20 h-20 flex items-center justify-center bg-gray-50 border-4 border-white rounded-full text-primary mb-4">
                               <span className="text-3xl font-bold">3</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Enjoy</h3>
                            <p className="text-gray-600">Relax and look forward to your well-deserved, amazing getaway.</p>
                        </div>
                    </div>
                </div>
                
                <div className="text-center mt-20">
                    <button onClick={onNavigateHome} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors text-lg">
                        Find Your Perfect Stay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
