import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Bell, History, Upload, Brain, Calendar, FileText } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Features() {
  const features = [
    {
      icon: Bell,
      title: "Medication Reminder",
      description: "Never miss a dose again with smart, personalized medication reminders that adapt to your schedule.",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "Customizable reminder times",
        "Multiple medication tracking",
        "Dose history tracking",
        "Family caregiver notifications"
      ]
    },
    {
      icon: History,
      title: "Medical History",
      description: "Access your complete medical history anytime, anywhere. Keep track of appointments, prescriptions, and health trends.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "Comprehensive health timeline",
        "Doctor visit summaries",
        "Lab results tracking",
        "Prescription history"
      ]
    },
    {
      icon: Upload,
      title: "AI-Powered Report Analysis",
      description: "Upload medical reports and get instant AI analysis powered by Gemini. Add manual health conditions for complete tracking.",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd95026?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "Gemini AI integration",
        "Instant report analysis",
        "Manual condition entry",
        "Health insights generation"
      ]
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            How HealthCare+ Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive healthcare platform combines smart technology with intuitive design 
            to give you complete control over your health management.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-card">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-background rounded-full p-3 shadow-lg">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-card-foreground">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Process Flow */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">
            Simple 3-Step Process
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2 text-foreground">1. Set Up Your Profile</h4>
              <p className="text-muted-foreground text-sm">Create your account and add your medications and health information</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2 text-foreground">2. Upload Reports</h4>
              <p className="text-muted-foreground text-sm">Upload medical reports and let our AI analyze them for insights</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2 text-foreground">3. Get Insights</h4>
              <p className="text-muted-foreground text-sm">Receive personalized health insights and medication reminders</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}