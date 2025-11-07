import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Sparkles, MessageSquare, Zap, Star, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FeatureCard from '@/components/FeatureCard';
import { Button } from '@/components/ui/button';

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Review Analytics
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Understand Your Reviews{' '}
              <span className="gradient-text">with AI</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform customer feedback into actionable insights. Analyze reviews from all platforms with powerful AI-driven analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all glow-effect">
                <Link to="/dashboard">
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/summarizer">Try AI Summarizer</Link>
              </Button>
            </div>
          </motion.div>

          {/* UPDATED: Video Preview Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16 relative"
          >
            <div className="glass-card rounded-2xl p-4 shadow-2xl overflow-hidden">
              
              <div className="aspect-video rounded-xl overflow-hidden bg-black/20">
                <video
                  className="w-full h-full rounded-xl"
                  src="https://res.cloudinary.com/dc4yjx0dc/video/upload/v1762520507/From_KlickPin_CF_Accuwise_on_Instagram_Utilize_a_tax-efficient_investment_strategy_by_investing_in_qualified_opportunity_zones_to_defer_and_reduce_capital_gains_taxes_Visit_w_Video_Video_in_2025___Youtube_fact_y3totd.mp4"
                  autoPlay
                  loop
                  muted
                  
                />
              </div>

            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need to understand your customers</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={BarChart3}
              title="AI Dashboard"
              description="Visualize sentiment trends, ratings, and key metrics with beautiful charts and insights."
              delay={0.1}
            />
            <FeatureCard
              icon={Sparkles}
              title="AI Summarizer"
              description="Generate instant summaries of reviews with advanced natural language processing."
              delay={0.2}
            />
            <FeatureCard
              icon={MessageSquare}
              title="All Platform Reviews"
              description="Aggregate reviews from Google, Trustpilot, Amazon, Yelp and more in one place."
              delay={0.3}
            />
            <FeatureCard
              icon={Zap}
              title="Automation"
              description="Automatically collect reviews with n8n workflows after customer purchases."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Demo Preview */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">See It In Action</h2>
            <p className="text-xl text-muted-foreground">Real-time insights from your customer reviews</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Key Insights</h3>
              <div className="space-y-4">
                {[
                  'Customers love product quality',
                  '87% positive sentiment',
                  'Fast delivery highly praised',
                  'Excellent customer service',
                ].map((insight, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{insight}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Latest Review</h3>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "Absolutely love this product! The quality exceeded my expectations and delivery was super fast."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary" />
                <div>
                  <p className="font-semibold text-sm">Sarah Johnson</p>
                  <p className="text-xs text-muted-foreground">Google Reviews</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-12"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of businesses using ReviewIQ to understand their customers better.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg glow-effect">
              <Link to="/dashboard">
                Start Analyzing Reviews <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
