import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, ShoppingCart, Mail, Star, ArrowRight, CheckCircle, Play, 
  Clock, Lightbulb, MessageCircle, Bell 
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const Automation = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const steps = [
    "New Purchase",
    "Wait 7 Days",
    "Send Email",
    "Collect Review",
    "Review Received",
    "AI Analysis",
    "Auto Response",
    "Notify Team",
  ];

  const handleSimulation = () => {
    setIsSimulating(true);
    setActiveStep(0);

    steps.forEach((_, index) => {
      setTimeout(() => {
        setActiveStep(index);
        if (index === steps.length - 1) {
          setTimeout(() => {
            setIsSimulating(false);
            setActiveStep(-1);
          }, 1500);
        }
      }, index * 1200);
    });
  };

  const benefits = [
    'Zero manual intervention required',
    'Increase review collection by 300%',
    'Perfect timing for review requests',
    'Multi-platform support',
    'Customizable email templates',
    'Real-time analytics tracking',
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Powered by n8n
            </div>
            <h1 className="text-4xl font-bold mb-4">Automated Review Collection</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Automatically request and collect reviews from customers with intelligent n8n workflows
            </p>
          </motion.div>

          {/* WORKFLOW NEW */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="glass-card rounded-2xl p-8">

  <div className="flex flex-col md:flex-row items-center justify-between mb-8">
    <h2 className="text-2xl font-bold">How It Works</h2>
    <Button
      onClick={handleSimulation}
      disabled={isSimulating}
      className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg mt-4 md:mt-0"
    >
      {isSimulating ? (
        <>
          <Zap className="mr-2 w-4 h-4 animate-pulse" />
          Simulating...
        </>
      ) : (
        <>
          <Play className="mr-2 w-4 h-4" />
          Simulate Flow
        </>
      )}
    </Button>
  </div>

  {/* Top Row */}
  <div className="grid grid-cols-4 gap-12 text-center">

    {[
      { icon: ShoppingCart, label: "New Purchase" },
      { icon: Clock, label: "Wait 7 Days" },
      { icon: Mail, label: "Send Email" },
      { icon: Star, label: "Collect Review" }
    ].map((step, index) => (
      <div key={index} className="relative flex flex-col items-center">
        
        <div className={`p-6 rounded-xl bg-black/30 transition-all duration-300
          ${activeStep === index ? "border border-primary shadow-lg scale-110" : ""}
        `}>
          <step.icon className={`w-7 h-7 
            ${activeStep === index ? "text-primary animate-pulse" : "text-muted-foreground"}
          `}/>
        </div>

        <p className="mt-3 font-medium">{step.label}</p>

        {index < 3 && (
          <div className="absolute top-9 right-[-48px] w-12 h-[2px] bg-gradient-to-r from-primary to-secondary" />
        )}
      </div>
    ))}
  </div>

  {/* Divider */}
  <div className="my-10 w-full h-px bg-muted/40"></div>

  {/* Bottom Row */}
  <div className="grid grid-cols-4 gap-12 text-center">

    {[
      { icon: CheckCircle, label: "Review Received" },
      { icon: Lightbulb, label: "AI Analysis" },
      { icon: MessageCircle, label: "Auto Response" },
      { icon: Bell, label: "Notify Team" }
    ].map((step, index) => {
      const global = index + 4;
      return (
        <div key={global} className="relative flex flex-col items-center">

          <div className={`p-6 rounded-xl bg-black/30 transition-all duration-300
            ${activeStep === global ? "border border-primary shadow-lg scale-110" : ""}
          `}>
            <step.icon className={`w-7 h-7 
              ${activeStep === global ? "text-primary animate-pulse" : "text-muted-foreground"}
            `}/>
          </div>

          <p className="mt-3 font-medium">{step.label}</p>

          {index < 3 && (
            <div className="absolute top-9 right-[-48px] w-12 h-[2px] bg-gradient-to-r from-primary to-secondary" />
          )}
        </div>
      );
    })}
  </div>

  {/* Progress Bar */}
  {isSimulating && (
    <div className="mt-10 h-2 bg-muted rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
        transition={{ duration: 0.5 }}
        className="h-full bg-gradient-to-r from-primary to-secondary"
      />
    </div>
  )}

</div>

          </motion.div>

          {/* Benefits + Stats (UNCHANGED) */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Benefits Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Key Benefits</h2>
              </div>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-muted-foreground">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-card rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Automation Stats</h2>
              
              <div className="space-y-6">
                {[
                  { label: "Review Collection Rate", value: "87%" },
                  { label: "Automation Success", value: "99.5%" },
                  { label: "Time Saved", value: "95%" },
                ].map((stat, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-muted-foreground">{stat.label}</span>
                      <span className="font-bold text-primary">{stat.value}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: stat.value }}
                        transition={{ delay: 0.8 + index * 0.2, duration: 1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card rounded-2xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Automate?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Set up your automated review collection workflow in minutes with our n8n integration
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg glow-effect">
              Get Started <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Automation;