import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ProposalCardProps {
  title: string;
  problem: string;
  solution: string;
  icon: React.ReactNode;
  delay?: number;
}

export function ProposalCard({ title, problem, solution, icon, delay = 0 }: ProposalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
        {icon}
      </div>
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        
        <div className="space-y-4">
          <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
            <p className="text-xs font-bold text-primary uppercase mb-1">El Problema</p>
            <p className="text-sm text-slate-600">{problem}</p>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-green-600 uppercase mb-1">Nuestra Solución</p>
              <p className="text-sm text-slate-700 font-medium">{solution}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center text-primary text-sm font-semibold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Leer propuesta completa <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </motion.div>
  );
}
