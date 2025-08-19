import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Reviews() {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Chronic Disease Patient",
      rating: 5,
      review: "HealthCare+ has been a game-changer for managing my diabetes. The medication reminders are so helpful, and the AI analysis of my lab reports gives me insights I never had before.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b60b6e78?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Dr. Michael Chen",
      role: "Family Physician",
      rating: 5,
      review: "I recommend HealthCare+ to all my patients. The comprehensive medical history feature helps me provide better care, and patients come more prepared to appointments.",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Emily Rodriguez",
      role: "Elderly Care Coordinator",
      rating: 5,
      review: "Managing my mother's medications was overwhelming until we found HealthCare+. The family notifications feature keeps me informed, and the report analysis is incredibly accurate.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "James Thompson",
      role: "Heart Disease Survivor",
      rating: 5,
      review: "The peace of mind this app gives me is invaluable. I never miss my heart medications, and having all my medical history in one place makes doctor visits so much easier.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Lisa Park",
      role: "Working Mother",
      rating: 5,
      review: "As a busy mom, I was constantly forgetting to take my vitamins and prescriptions. HealthCare+ keeps me on track, and the AI insights help me understand my health better.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Robert Williams",
      role: "Senior Citizen",
      rating: 5,
      review: "At 75, managing multiple medications was confusing. This app simplified everything. The large text and simple interface make it perfect for seniors like me.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            What Our Users Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of satisfied users who have transformed their healthcare experience with HealthCare+
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">4.9★</div>
            <div className="text-sm text-muted-foreground">App Store Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Downloads</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Support Available</div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-card border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <ImageWithFallback
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {renderStars(review.rating)}
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-200 dark:text-blue-800" />
                  <p className="text-muted-foreground pl-6 italic leading-relaxed">
                    "{review.review}"
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-8">Trusted by healthcare professionals and patients worldwide</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="h-12 w-32 bg-muted rounded flex items-center justify-center">
              <span className="text-sm font-medium text-muted-foreground">HIPAA Compliant</span>
            </div>
            <div className="h-12 w-32 bg-muted rounded flex items-center justify-center">
              <span className="text-sm font-medium text-muted-foreground">FDA Approved</span>
            </div>
            <div className="h-12 w-32 bg-muted rounded flex items-center justify-center">
              <span className="text-sm font-medium text-muted-foreground">SOC 2 Certified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}