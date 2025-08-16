import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Mail, Linkedin, ExternalLink } from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-sm border-b border-purple-900/30">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-heading font-bold text-xl text-white">Obonumah Eunice Ojimaojo</div>
            <div className="flex items-center gap-6">
              <a href="#work" className="text-purple-300 hover:text-white transition-colors">
                Work
              </a>
              <a href="#about" className="text-purple-300 hover:text-white transition-colors">
                About
              </a>
              <a href="#contact" className="text-purple-300 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading font-bold text-5xl md:text-6xl text-white mb-6 leading-tight">
                Crafting Digital Experiences That <span className="text-purple-400">Matter</span>
              </h1>
              <p className="text-xl text-purple-200 mb-8 leading-relaxed">
                I'm Obonumah Eunice Ojimaojo, a UI/UX designer passionate about creating intuitive, user-centered
                designs that solve real problems and drive meaningful engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
                  asChild
                >
                  <a href="mailto:euniceobonumah@gmail.com">Get In Touch</a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl overflow-hidden border-4 border-purple-600/30 shadow-2xl">
                  <img
                    src="/images/eunice-profile.jpg"
                    alt="Obonumah Eunice Ojimaojo - UI/UX Designer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="work" className="py-20 px-6 bg-purple-950/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">Featured Projects</h2>
            <p className="text-lg text-purple-200 max-w-2xl mx-auto">
              A selection of projects that showcase my approach to solving complex design challenges across fintech,
              logistics, and e-commerce
            </p>
          </div>

          <div className="grid gap-8 mb-12">
            {/* PayKing Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-8 flex items-center justify-center min-h-[400px]">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-2">PayKing</h3>
                    <p className="text-purple-300">Fintech Payment Platform</p>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Fintech
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Mobile App
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Payments
                      </Badge>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-4">
                      Revolutionizing Digital Payments
                    </h3>
                    <p className="text-purple-200 mb-6 leading-relaxed">
                      Designed a comprehensive fintech platform that simplifies digital payments and financial
                      management. The solution focused on creating secure, intuitive interfaces for seamless money
                      transfers and financial tracking.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                    asChild
                  >
                    <a
                      href="https://www.figma.com/design/hL5ENHfSUjfCcBAh1yTNUd/PayKing?m=auto&t=NEAiJ7SbxCPwJviG-6"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Design
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Picme Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-purple-800/20 to-purple-600/20 p-8 flex items-center justify-center min-h-[400px]">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-purple-700 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 2l3 3 3-3 3 3v14l-3-3-3 3-3-3-3 3V5l3-3z" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-2">Picme</h3>
                    <p className="text-purple-300">Creative Booking Platform</p>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Photography
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Booking
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Creative
                      </Badge>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-4">
                      Connecting Creatives with Clients
                    </h3>
                    <p className="text-purple-200 mb-6 leading-relaxed">
                      Created a booking platform that connects photographers and creative professionals with clients.
                      The design emphasizes portfolio showcasing and streamlined booking workflows.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                    asChild
                  >
                    <a
                      href="https://www.figma.com/design/8BW75uslhloSGyvQzG0JnW/PICME?node-id=100-1014&t=keem2bsT7i5uANms-0"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Design
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Vplaza Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-8 flex items-center justify-center min-h-[400px]">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                        <path d="M1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-2">Vplaza</h3>
                    <p className="text-purple-300">Student E-commerce Platform</p>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        E-commerce
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Multi-vendor
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30">
                        Education
                      </Badge>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-4">Student-Focused Marketplace</h3>
                    <p className="text-purple-200 mb-6 leading-relaxed">
                      Designed a multi-vendor e-commerce platform specifically for students, featuring affordable
                      products and student-friendly payment options with an intuitive shopping experience.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                    asChild
                  >
                    <a
                      href="https://www.figma.com/design/GWi8EULQn1fb0yG6gs34yT/SMART?m=auto&t=T1E9vWyRPL6XHC1B-6"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Design
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Strapre Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-800/20 to-purple-600/20 p-6 flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-700 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H7V4h10v16z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Strapre</h3>
                  <p className="text-sm text-purple-300">Gadget E-commerce</p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Electronics
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Multi-vendor
                  </Badge>
                </div>
                <p className="text-sm text-purple-200 mb-4 leading-relaxed">
                  Multi-vendor platform for gadgets and electronics with advanced filtering and comparison features.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                  asChild
                >
                  <a
                    href="https://www.figma.com/design/j8z5oAzOPKZeVLf7WLChyI/Nwanni-Telecom?m=auto&t=NEAiJ7SbxCPwJviG-6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Design
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* BitzyBidz Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-6 flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1">BitzyBidz</h3>
                  <p className="text-sm text-purple-300">Auction Platform</p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Auction
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Bidding
                  </Badge>
                </div>
                <p className="text-sm text-purple-200 mb-4 leading-relaxed">
                  Real-time auction platform with live bidding features and comprehensive seller/buyer dashboards.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                  asChild
                >
                  <a
                    href="https://www.figma.com/design/edMmen7YQtHMsksYTKowGp/BizyBidz?node-id=0-1&p=f&t=l4XoF0OrLvCAGAiP-0"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Design
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Vinkol Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-800/20 to-purple-600/20 p-6 flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-700 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Vinkol</h3>
                  <p className="text-sm text-purple-300">Logistics Platform</p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Logistics
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    B2B
                  </Badge>
                </div>
                <p className="text-sm text-purple-200 mb-4 leading-relaxed">
                  Comprehensive logistics management platform streamlining operations and delivery tracking.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                  asChild
                >
                  <a
                    href="https://www.figma.com/design/jiEnOByfpL0uiyzzAaBvP1/Vinkol?m=auto&t=NEAiJ7SbxCPwJviG-6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Design
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Pika Project Card */}
            <Card className="overflow-hidden bg-purple-900/30 border-purple-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-6 flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1">Pika</h3>
                  <p className="text-sm text-purple-300">Logistics Connector</p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Logistics
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-800/30 text-purple-300 border-purple-600/30 text-xs">
                    Marketplace
                  </Badge>
                </div>
                <p className="text-sm text-purple-200 mb-4 leading-relaxed">
                  Connecting riders with users for efficient last-mile delivery solutions and logistics coordination.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit bg-transparent border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black"
                  asChild
                >
                  <a
                    href="https://www.figma.com/design/PMKg7MdyusrNdDgtgrYdfa/Pika?m=auto&t=T1E9vWyRPL6XHC1B-6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Design
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-6">Design Philosophy</h2>
              <p className="text-lg text-purple-200 mb-6 leading-relaxed">
                I believe great design is invisible—it solves problems so elegantly that users don't have to think about
                it. My approach combines user research, strategic thinking, and creative execution to deliver
                experiences that are both beautiful and functional.
              </p>
              <p className="text-lg text-purple-200 mb-8 leading-relaxed">
                With expertise in user research, interaction design, and design systems, I help businesses create
                digital products that users love and that drive measurable results.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">User Research</h3>
                  <p className="text-sm text-purple-300">
                    Understanding user needs through interviews, surveys, and usability testing
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">Design Systems</h3>
                  <p className="text-sm text-purple-300">
                    Creating scalable, consistent design languages for growing products
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-purple-900/30 rounded-2xl p-8 text-center border border-purple-700/50">
              <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-purple-600/50">
                <img
                  src="/images/eunice-profile.jpg"
                  alt="Obonumah Eunice Ojimaojo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">Obonumah Eunice Ojimaojo</h3>
              <p className="text-purple-300 mb-4">UI/UX Designer & Design Strategist</p>
              <div className="flex justify-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-400 hover:text-white hover:bg-purple-600"
                  asChild
                >
                  <a href="https://LinkedIn.com/in/euniceobonumah" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-400 hover:text-white hover:bg-purple-600"
                  asChild
                >
                  <a href="mailto:euniceobonumah@gmail.com">
                    <Mail className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-purple-950/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-6">Let's Work Together</h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just
            want to chat about design, I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white" asChild>
              <a href="mailto:euniceobonumah@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-purple-900/30">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-purple-300">© 2024 Obonumah Eunice Ojimaojo. Crafted with care and attention to detail.</p>
        </div>
      </footer>
    </div>
  )
}
