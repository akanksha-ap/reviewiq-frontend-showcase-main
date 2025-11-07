import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { autoSummary } from '@/data/mockData';

const Summarizer = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Auto-Generated Every 7 Days
            </div>
            <h1 className="text-4xl font-bold mb-4">AI Review Summary</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Automated insights from your customer reviews, refreshed weekly
            </p>
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Updated {autoSummary.lastUpdated}</span>
            </div>
          </motion.div>

          {/* Highlights Section */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Positive Highlights */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-green-500/20">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Positive Highlights</h2>
              </div>
              
              <div className="space-y-4">
                {autoSummary.positiveHighlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-primary">{index + 1}</span>
                    </div>
                    <p className="text-foreground">{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Negative Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-destructive/20 to-orange-500/20">
                  <TrendingDown className="w-6 h-6 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold">Negative Highlights</h2>
              </div>
              
              <div className="space-y-4">
                {autoSummary.negativeHighlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-lg bg-destructive/5 border border-destructive/10"
                  >
                    <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-destructive">{index + 1}</span>
                    </div>
                    <p className="text-foreground">{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Combined Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">7-Day Summary</h2>
            </div>
            
            <div className="p-6 rounded-lg bg-muted/30 border border-border">
              <p className="text-lg leading-relaxed text-foreground">
                {autoSummary.summary}
              </p>
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid md:grid-cols-3 gap-4 mt-8"
          >
            {[
              { title: 'Auto-Generated', desc: 'Refreshed every 7 days' },
              { title: 'Sentiment Analysis', desc: 'Positive & negative trends' },
              { title: 'Actionable Insights', desc: 'Know what to improve' },
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Summarizer;
