"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ActivityCategory } from "@/data/activities";
import { activities, getActivitiesByCategory } from "@/data/activities";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { EmptyState } from "@/components/activities/EmptyState";

type ActivitiesGridProps = { activeCategory: ActivityCategory; onReset: () => void };

export function ActivitiesGrid({ activeCategory, onReset }: ActivitiesGridProps) {
  const reducedMotion = useReducedMotion();
  const visibleActivities = activeCategory === "todas" ? activities : getActivitiesByCategory(activeCategory);
  if (visibleActivities.length === 0) return <EmptyState onReset={onReset} />;

  return <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"><AnimatePresence mode="popLayout">{visibleActivities.map((activity) => <motion.div layout key={activity.slug} initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}><ActivityCard activity={activity} /></motion.div>)}</AnimatePresence></motion.div>;
}
