import { motion } from 'motion/react';
const Divider = ({
className = "",
delay = 1.5,
skipDiamond = false
}) => {
  return (
    <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: delay, duration:1 }}
            className={`flex items-center gap-3 ${className}`}
          >
            <div className="h-px flex-1 bg-primary/40" />
            {!skipDiamond ? <span className="text-secondary-foreground text-xs">✦</span> : <></>}
            <div className="h-px flex-1 bg-primary/40" />
          </motion.div>
  )
}

export default Divider