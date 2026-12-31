import { motion } from 'framer-motion';
import { CORE_STACK_LOGOS, getTechBrand } from './TechLogo';

export function TechLogoStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="logo-ribbon relative z-10 w-full overflow-hidden border-t border-zinc-200/70 bg-white/40 py-4 backdrop-blur-sm dark:border-white/[0.06] dark:bg-[#0d0f0f]/60"
    >
      <div className="mx-auto max-w-[1400px] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-logo-glide items-center gap-10 pr-10">
          {[...CORE_STACK_LOGOS, ...CORE_STACK_LOGOS].map((item, idx) => {
            const brand = getTechBrand(item.key);
            const Icon = brand.icon;
            return (
              <motion.div
                key={`${item.key}-${idx}`}
                whileHover={{ y: -2, scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="group flex shrink-0 cursor-default items-center gap-2.5 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center transition-transform duration-500 ${
                    brand.spinOnHover ? 'group-hover:rotate-180' : 'group-hover:scale-110'
                  }`}
                >
                  <Icon
                    className="h-[18px] w-[18px] opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ color: brand.color }}
                  />
                </span>
                <span className="font-mono text-xs font-medium tracking-tight">{item.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
