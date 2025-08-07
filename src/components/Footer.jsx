import React, { useState } from "react";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp,
  Send,
  Heart,
  Zap,
  Book,
  Play,
  Users,
  Globe
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    content: [
      { name: "Manhwa", href: "#manhwa" },
      { name: "Anime", href: "#anime" },
      { name: "Characters", href: "#characters" },
      { name: "Story Arc", href: "#story" },
      { name: "Gallery", href: "#gallery" }
    ],
    community: [
      { name: "Fan Forum", href: "#forum" },
      { name: "Discord", href: "#discord" },
      { name: "Fan Art", href: "#fanart" },
      { name: "Discussions", href: "#discussions" },
      { name: "Events", href: "#events" }
    ],
    resources: [
      { name: "Reading Guide", href: "#guide" },
      { name: "Episode List", href: "#episodes" },
      { name: "News", href: "#news" },
      { name: "Reviews", href: "#reviews" },
      { name: "FAQ", href: "#faq" }
    ],
    support: [
      { name: "Contact Us", href: "#contact" },
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Report Issue", href: "#report" },
      { name: "Help Center", href: "#help" }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-600" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-blue-400" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-500" },
    { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-red-500" }
  ];

  const stats = [
    { icon: Users, value: "2.5M+", label: "Active Fans" },
    { icon: Book, value: "200+", label: "Chapters" },
    { icon: Play, value: "24", label: "Episodes" },
    { icon: Globe, value: "50+", label: "Countries" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-purple-500 rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border border-blue-500 rounded-full"></div>
        <div className="absolute bottom-10 left-1/4 w-16 h-16 border border-indigo-500 rounded-full"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-pink-500 rounded-full"></div>
      </div>

      {/* Scroll to top button */}
      <button
        className="absolute top-6 right-6 bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-full hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-110 shadow-lg z-10"
        aria-label="Scroll to top"
      >
        <a href="#NavBar">
          <ArrowUp className="w-5 h-5" />
        </a>
      </button>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Brand section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                SOLO LEVELING
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mb-4"></div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                Join millions of fans in the ultimate journey of growth, power, and determination. 
                Experience the world where only the strong survive.
              </p>
            </div>

            {/* Newsletter */}
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Mail className="w-5 h-5 text-purple-400" />
                Stay Updated
              </h3>
              <p className="text-gray-400 mb-4">Get the latest news, episodes, and exclusive content.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                />
                <button
                  onClick={handleSubscribe}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2 font-medium"
                >
                  <Send className="w-4 h-4" />
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                </button>
              </div>
              {isSubscribed && (
                <p className="text-green-400 text-sm mt-2 flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  Thank you for subscribing!
                </p>
              )}
            </div>
          </div>

          {/* Stats section */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 text-center hover:bg-gray-800/50 transition-all">
                <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Links section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div>
            <h4 className="text-lg font-bold mb-4 text-purple-400 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Content
            </h4>
            <ul className="space-y-2">
              {footerLinks.content.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-blue-400 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Community
            </h4>
            <ul className="space-y-2">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-pink-400 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Resources
            </h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-green-400 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Support
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 mb-12">
          <h3 className="text-xl font-bold mb-4 text-center">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Mail className="w-5 h-5 text-purple-400" />
              <span className="text-gray-300">contact@azelmaddev.com</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="text-gray-300">+212 6000-00000</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MapPin className="w-5 h-5 text-pink-400" />
              <span className="text-gray-300">Global Community</span>
            </div>
          </div>
        </div>

        {/* Social media and bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-400 text-center md:text-left">
              <p>&copy; 2025 Azelmad Dev. All rights reserved.</p>
              <p className="text-sm mt-1">
                Made with <Heart className="w-4 h-4 text-red-500 inline mx-1" /> for Solo Leveling fans worldwide
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-gray-400 hidden md:block">Follow us:</span>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`bg-gray-800 p-3 rounded-full transition-all transform hover:scale-110 ${social.color} hover:bg-gray-700`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500"></div>
    </footer>
  );
};

export default Footer;