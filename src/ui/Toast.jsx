import React, { useCallback, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiX } from "react-icons/fi";
import { ToastContext } from "../context/ToastContext";

const icons = {
  success: FiCheckCircle,
  error: FiAlertTriangle,
  info: FiInfo,
};

const accents = {
  success: "text-emerald-400",
  error: "text-red-400",
  info: "t-accent",
};

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const remove = useCallback(
    (id) => setItems((list) => list.filter((t) => t.id !== id)),
    []
  );

  const toast = useCallback(
    (message, type = "info", ttl = 4500) => {
      const id = Date.now() + Math.random();
      setItems((list) => [...list, { id, message, type }]);
      setTimeout(() => remove(id), ttl);
    },
    [remove]
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[160] flex flex-col gap-2.5 w-[min(92vw,22rem)]"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {items.map(({ id, message, type }) => {
            const Icon = icons[type] || FiInfo;
            return (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="card !rounded-xl flex items-start gap-3 px-4 py-3 text-sm"
              >
                <Icon className={`${accents[type]} mt-0.5 shrink-0`} size={16} />
                <p className="flex-1 t-body">{message}</p>
                <button
                  onClick={() => remove(id)}
                  aria-label="Dismiss notification"
                  className="t-muted hover:t-accent cursor-pointer"
                >
                  <FiX size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
