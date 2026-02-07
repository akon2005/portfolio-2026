import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";

export const Dock = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div className={cn("fixed bottom-8 left-1/2 -translate-x-1/2 z-50", className)}>
            <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 pb-3 pt-4 backdrop-blur-xl">
                {children}
            </div>
        </div>
    );
};

export const DockIcon = ({
    children,
    className,
    onClick,
}: {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}) => {
    const ref = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(Infinity);
    const distance = useTransform(mouseX, (val) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
    const width = useSpring(widthSync, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });

    return (
        <motion.div
            ref={ref}
            style={{ width }}
            onClick={onClick}
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className={cn(
                "aspect-square cursor-pointer rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/5",
                className
            )}
        >
            <motion.div className="w-5 h-5 text-white">{children}</motion.div>
        </motion.div>
    );
};
