"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronDown,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  MapPin,
} from "lucide-react";

interface CompanionReaction {
  name: string;
  reaction: string;
}

interface DeathScenario {
  id: string;
  scenarioName: string;
  location: string;
  deathTitle: string;
  fable: string;
  excerpt: string;
  companionReactions: CompanionReaction[];
}

const DEATH_LOGS: DeathScenario[] = [
  {
    id: "minotaur",
    scenarioName: "Main Scenario #1",
    location: "Subway Train, Line 3",
    deathTitle: "The First Sacrifice (Minotaur)",
    fable: "One Who Overcame the Improbable",
    excerpt:
      "To ensure the survival of his group in the initial chaos, Kim Dokja deliberately steps into the maw of death, setting the precedent for his endless cycle of self-sacrifice.",
    companionReactions: [
      {
        name: "Yoo Joonghyuk",
        reaction:
          "Watches with cold intrigue, questioning if this incarnation is a regressor or a fool.",
      },
      {
        name: "Lee Hyunsung",
        reaction:
          "Screams in horror, trying desperately to reach out before the doors lock.",
      },
    ],
  },
  {
    id: "dark-castle",
    scenarioName: "Main Scenario #10",
    location: "Dark Castle, Top Floor",
    deathTitle: "Death by the Loved One",
    fable: "One Who Opposed Fate",
    excerpt:
      "Fulfilling the cruel prophecy of Olympus, Kim Dokja forces Yoo Joonghyuk to strike him down so the scenario can be cleared without sacrificing the rest of the party.",
    companionReactions: [
      {
        name: "Yoo Joonghyuk",
        reaction:
          '"Kim Dokja... why must you always choose this path?" Trembles as his sword pierces Dokja\'s chest.',
      },
      {
        name: "Han Sooyoung",
        reaction:
          "Curses violently through tears, frantically trying to stop the scenario activation.",
      },
      {
        name: "Jung Heewon",
        reaction:
          "Falls to her knees, clutching Judgment Time as the constellation lights dim.",
      },
    ],
  },
  {
    id: "demon-king",
    scenarioName: "73rd Demon Realm Scenario",
    location: "Demon World Arena",
    deathTitle: "Becoming the 73rd Demon King",
    fable: "Demon King of Salvation",
    excerpt:
      "To save his companions from becoming the target of the Star Stream, Kim Dokja voluntarily accepts the Demon King transformation and invites his team to execute him.",
    companionReactions: [
      {
        name: "Shin Yoosung",
        reaction:
          'Sobbing hysterically: "Ahjussi, please no! Don\'t make us do this!"',
      },
      {
        name: "Lee Gilyoung",
        reaction:
          "Summons every insect in range in a desperate attempt to break the barrier separating them.",
      },
      {
        name: "Yoo Joonghyuk",
        reaction:
          "Delivers the final blow with eyes completely devoid of light.",
      },
    ],
  },
  {
    id: "journey-west",
    scenarioName: "Great War of Saints and Demons",
    location: "Journey to the West Simulation",
    deathTitle: "The Storyteller's Demise",
    fable: "The Life and Death Companion",
    excerpt:
      "Navigating the vast narrative forces, Dokja disintegrates his incarnation body once more to force a breakthrough for the Korean Peninsula nebula.",
    companionReactions: [
      {
        name: "Han Sooyoung",
        reaction:
          'Clenches her fist until it bleeds: "If he dies again, I\'m rewriting his stupid story."',
      },
      {
        name: "Lee Jihye",
        reaction: "Stares at the shattered sky in silent disbelief.",
      },
    ],
  },
  {
    id: "split-51-49",
    scenarioName: "Final Scenario - The Epilogue",
    location: "The Arc & The Train at the End of Dreams",
    deathTitle: "The 51% / 49% Disintegration",
    fable: "The Most Ancient Dream",
    excerpt:
      "Dividing his soul so his friends can live in a peaceful world while he stays behind forever to dream their reality into existence.",
    companionReactions: [
      {
        name: "Yoo Joonghyuk",
        reaction:
          "Embarks on a multi-universe journey across space and time to gather his scattered fragments.",
      },
      {
        name: "Han Sooyoung",
        reaction:
          "Begins writing the ultimate novel so it reaches Kim Dokja across all dimensions.",
      },
    ],
  },
];

export default function DeathLog() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showCompanions, setShowCompanions] = useState<Record<string, boolean>>(
    {},
  );

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const toggleCompanionView = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setShowCompanions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 bg-transparent text-gray-200">
      <div className="space-y-16">
        {DEATH_LOGS.map((item, index) => {
          const isExpanded = expandedCard === item.id;
          const isCompanionActive = !!showCompanions[item.id];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative group"
            >
              {/* Subtle timeline connector line */}
              {index !== DEATH_LOGS.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/40 via-red-500/20 to-transparent pointer-events-none" />
              )}

              {/* Card Container (Glassmorphic & Transparent) */}
              <div
                onClick={() => toggleExpand(item.id)}
                className="cursor-pointer border border-slate-700/40 bg-[oklch(0.14_0.02_260_/_0.65)]/20 backdrop-blur-md rounded-xl p-6 transition-all duration-300 hover:border-amber-500/50 hover:bg-[oklch(0.16_0.02_260_/_0.8)] hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 font-mono text-xs">
                      {index + 1}
                    </span>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-amber-400/80 font-mono">
                        {item.scenarioName}
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-wide mt-0.5">
                        {item.deathTitle}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`text-gray-400 transition-transform duration-300 ${
                      isExpanded ? "rotate-180 text-amber-400" : ""
                    }`}
                  />
                </div>

                {/* Narrative Excerpt (visible immediately on scroll) */}
                <p className="mt-4 text-sm text-gray-300 leading-relaxed font-serif italic border-l-2 border-red-500/40 pl-4 py-1">
                  "{item.excerpt}"
                </p>

                {/* Expandable Content (Location, Fable, Companion Reactions) */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t border-white/10 space-y-4"
                  >
                    {/* Location & Fable Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-lg border border-white/5">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <span className="text-gray-400 block">Location</span>
                          <span className="text-gray-200 font-medium">
                            {item.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                        <div>
                          <span className="text-amber-300/70 block">
                            Fable Acquired
                          </span>
                          <span className="text-amber-200 font-semibold">
                            {item.fable}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Companion Toggle Button */}
                    <div className="pt-2">
                      <button
                        onClick={(e) => toggleCompanionView(e, item.id)}
                        className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg border transition-all duration-200 ${
                          isCompanionActive
                            ? "bg-red-500/20 border-red-500/50 text-red-300"
                            : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        {isCompanionActive
                          ? "Hide Companion Reactions"
                          : "View Companion Reactions"}
                      </button>
                    </div>

                    {/* Companion Reactions Panel */}
                    {isCompanionActive && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-950/30 border border-red-900/40 rounded-lg p-4 space-y-3 mt-3"
                      >
                        <div className="flex items-center gap-2 text-red-400 text-xs font-mono uppercase tracking-wider">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Companion Log at Moment of Death</span>
                        </div>
                        <div className="space-y-2">
                          {item.companionReactions.map((c, i) => (
                            <div
                              key={i}
                              className="text-xs border-b border-red-900/20 pb-2 last:border-0 last:pb-0"
                            >
                              <span className="font-bold text-red-300">
                                {c.name}:{" "}
                              </span>
                              <span className="text-gray-300 italic">
                                {c.reaction}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
