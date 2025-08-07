import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, User, Calendar } from "lucide-react";
import p from "../assets/caracters/p.jpg"; 
const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const reviewsData = [
    {
      id: 1,
      name: "Alex Chen",
      avatar: p,
      rating: 5,
      date: "2 weeks ago",
      title: "Absolutely Mind-Blowing!",
      review: "Solo Leveling has completely redefined what I expect from manhwa. The character development is incredible, and watching Sung Jin-Woo's transformation from the weakest hunter to an unstoppable force is absolutely thrilling. The art style is phenomenal!",
      verified: true,
      helpful: 124
    },
    {
      id: 2,
      name: "Sarah Williams",
      avatar: p,
      rating: 5,
      date: "1 month ago",
      title: "Best Manhwa Ever Created",
      review: "I've read countless manhwa series, but nothing comes close to Solo Leveling. The power system is unique, the battles are epic, and the emotional depth keeps you invested. I couldn't put it down once I started reading!",
      verified: true,
      helpful: 89
    },
    {
      id: 3,
      name: "Marcus Johnson",
      avatar: p,
      rating: 4,
      date: "3 weeks ago",
      title: "Incredible Animation Quality",
      review: "The anime adaptation exceeded all my expectations. The animation quality is top-tier, and they really captured the essence of the manhwa perfectly. Some pacing issues in the middle, but overall an amazing experience.",
      verified: false,
      helpful: 67
    },
    {
      id: 4,
      name: "Emma Rodriguez",
      avatar:p,
      rating: 5,
      date: "1 week ago",
      title: "Addictive Storytelling",
      review: "Solo Leveling is pure addiction in the best way possible. Every chapter leaves you wanting more. The world-building is fantastic, and the supporting characters are well-developed. This is a masterpiece of modern storytelling.",
      verified: true,
      helpful: 156
    },
    {
      id: 5,
      name: "David Kim",
      avatar:p,
      rating: 5,
      date: "4 days ago",
      title: "Emotional Rollercoaster",
      review: "I laughed, I cried, I cheered. Solo Leveling takes you on an emotional journey like no other. The character growth is phenomenal, and the plot twists keep you on the edge of your seat. Absolutely recommended!",
      verified: true,
      helpful: 92
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  const currentReview = reviewsData[currentIndex];

  return (
    <section className="mt-50 py-20 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-7xl font-bold text-gray-800 mb-6">
            WHAT FANS SAY
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover why millions of fans around the world are obsessed with Solo Leveling
          </p>
        </div>

        {/* Main Review Display */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl p-8 lg:p-12 mb-8 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-100 to-yellow-100 rounded-full translate-y-12 -translate-x-12 opacity-50"></div>

            {/* Quote icon */}
            <Quote className="w-12 h-12 text-blue-500 mb-6 opacity-20 absolute top-6 left-6" />

            <div className="relative z-10">
              {/* User info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img
                    src={currentReview.avatar}
                    alt={currentReview.name}
                    className="w-16 h-16 rounded-full border-4 border-blue-100"
                  />
                  {currentReview.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{currentReview.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{currentReview.date}</span>
                    {currentReview.verified && (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {renderStars(currentReview.rating)}
                </div>
                <span className="text-gray-600 text-sm">({currentReview.rating}/5)</span>
              </div>

              {/* Review title */}
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {currentReview.title}
              </h3>

              {/* Review text */}
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                "{currentReview.review}"
              </p>

              {/* Helpful counter */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="font-medium">{currentReview.helpful} people found this helpful</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevSlide}
              className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all group"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
              <span className="text-gray-600 group-hover:text-blue-600 font-medium">Previous</span>
            </button>

            {/* Dots indicator */}
            <div className="flex gap-2">
              {reviewsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  onMouseEnter={() => setIsAutoPlay(false)}
                  onMouseLeave={() => setIsAutoPlay(true)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-blue-600 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all group"
            >
              <span className="text-gray-600 group-hover:text-blue-600 font-medium">Next</span>
              <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">4.8/5</div>
            <div className="text-gray-600">Average Rating</div>
            <div className="flex justify-center mt-2">
              {renderStars(5)}
            </div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">2.5M+</div>
            <div className="text-gray-600">Total Reviews</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-gray-600">Recommend Rate</div>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default Reviews;