'use client'

import { useState } from 'react'

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: 'Modern Urban Residence',
      location: 'New York, NY',
      year: '2023',
      description: 'A contemporary 4-story townhouse featuring floor-to-ceiling windows, sustainable materials, and seamless indoor-outdoor integration.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90'
    },
    {
      id: 2,
      title: 'Coastal Retreat',
      location: 'Malibu, CA',
      year: '2023',
      description: 'Minimalist oceanfront villa with panoramic views, natural stone finishes, and climate-responsive design elements.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90'
    },
    {
      id: 3,
      title: 'Mountain Sanctuary',
      location: 'Aspen, CO',
      year: '2022',
      description: 'Alpine residence harmonizing with natural landscape through timber construction and thoughtful site integration.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90'
    },
    {
      id: 4,
      title: 'Industrial Loft Conversion',
      location: 'Brooklyn, NY',
      year: '2022',
      description: 'Adaptive reuse project transforming historic warehouse into light-filled residential spaces with exposed structural elements.',
      image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=90'
    },
    {
      id: 5,
      title: 'Desert Oasis',
      location: 'Palm Springs, CA',
      year: '2021',
      description: 'Mid-century modern inspired residence featuring clean lines, natural ventilation, and xeriscaping design principles.',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=90'
    }
  ]

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="text-2xl font-semibold tracking-tight text-gray-900">
              NEXUS
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#projects" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
                Projects
              </a>
              <a href="#about" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
                About
              </a>
              <a href="#services" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
                Services
              </a>
              <a href="#contact" className="px-6 py-2.5 bg-accent text-white text-sm font-medium rounded hover:bg-accent-light transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000&q=90)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6">
            NEXUS Architecture Studio
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 text-gray-200 tracking-wide">
            Crafting timeless spaces where form meets function
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-10 py-4 bg-accent text-white text-sm font-medium tracking-wide rounded hover:bg-accent-light transition-all hover:scale-105"
            >
              View Our Work
            </a>
            <a
              href="#contact"
              className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-medium tracking-wide rounded border border-white/30 hover:bg-white/20 transition-all"
            >
              Start a Project
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A curated selection of our most recent architectural achievements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="relative overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-500 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-2xl font-medium mb-2">{project.title}</h3>
                      <p className="text-sm text-gray-300 mb-3">{project.location} • {project.year}</p>
                      <p className="text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Design Philosophy
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At NEXUS, we believe architecture is more than structures—it's about creating experiences. Our approach combines minimalist aesthetics with functional innovation, ensuring every space we design serves its purpose while inspiring those who inhabit it.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With over two decades of experience, we've cultivated a reputation for excellence in residential, commercial, and institutional architecture. Our designs are characterized by clean lines, thoughtful material selection, and a deep respect for environmental sustainability.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-4xl font-light text-accent mb-2">150+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div>
                  <div className="text-4xl font-light text-accent mb-2">25+</div>
                  <div className="text-sm text-gray-600">Awards Won</div>
                </div>
                <div>
                  <div className="text-4xl font-light text-accent mb-2">20+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=90"
                alt="Studio workspace"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-accent/10 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Residential Design',
                description: 'Custom homes and renovations that reflect your lifestyle and values, from concept to completion.',
                icon: '🏠'
              },
              {
                title: 'Commercial Architecture',
                description: 'Innovative workspaces and retail environments that enhance productivity and brand identity.',
                icon: '🏢'
              },
              {
                title: 'Interior Design',
                description: 'Cohesive interior solutions that complement architectural vision with refined material palettes.',
                icon: '✨'
              },
              {
                title: 'Urban Planning',
                description: 'Strategic site planning and urban design that creates vibrant, sustainable communities.',
                icon: '🌆'
              },
              {
                title: 'Sustainable Design',
                description: 'Environmentally responsible solutions incorporating passive strategies and renewable materials.',
                icon: '🌿'
              },
              {
                title: 'Consultation',
                description: 'Expert guidance on design feasibility, code compliance, and project development strategies.',
                icon: '💡'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-medium text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 lg:px-8 bg-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Let's Create Together
          </h2>
          <p className="text-xl mb-12 text-gray-200">
            Ready to bring your architectural vision to life? We'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a
              href="mailto:studio@nexusarch.com"
              className="px-10 py-4 bg-white text-accent text-sm font-medium tracking-wide rounded hover:bg-gray-100 transition-all hover:scale-105"
            >
              studio@nexusarch.com
            </a>
            <a
              href="tel:+12125551234"
              className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-medium tracking-wide rounded border border-white/30 hover:bg-white/20 transition-all"
            >
              +1 (212) 555-1234
            </a>
          </div>
          <div className="text-sm text-gray-300">
            <p>123 Design Avenue, Suite 500</p>
            <p>New York, NY 10001</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-semibold text-white mb-4 md:mb-0">
              NEXUS
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
          <div className="text-center mt-8 text-sm">
            © 2024 NEXUS Architecture Studio. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div className="max-w-6xl w-full">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 text-white text-4xl hover:text-gray-300 transition-colors"
            >
              ×
            </button>
            {projects.find(p => p.id === selectedProject) && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <img
                  src={projects.find(p => p.id === selectedProject)!.image}
                  alt={projects.find(p => p.id === selectedProject)!.title}
                  className="w-full rounded-lg"
                />
                <div className="text-white">
                  <h3 className="text-4xl font-light mb-4">
                    {projects.find(p => p.id === selectedProject)!.title}
                  </h3>
                  <p className="text-lg text-gray-300 mb-6">
                    {projects.find(p => p.id === selectedProject)!.location} • {projects.find(p => p.id === selectedProject)!.year}
                  </p>
                  <p className="text-lg leading-relaxed text-gray-300">
                    {projects.find(p => p.id === selectedProject)!.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
