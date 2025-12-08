"use client"

import type React from "react"

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"

type Position = "front" | "right" | "back" | "left" | "topRight" | "bottomRight" | "bottomLeft"
type AnimationType = "spin" | "rise" | "fade" | "slide"

const services = [
  {
    id: "01",
    title: "AI Strategy",
    subtitle: "Consulting",
    description: "We architect intelligent systems that transform how your organization operates and competes.",
    capabilities: ["Vision", "Design", "Scale"],
    accent: "#E5E4E2",
    animation: "spin" as AnimationType,
  },
  {
    id: "02",
    title: "Custom Models",
    subtitle: "Development",
    description: "Bespoke machine learning solutions engineered for your specific domain and requirements.",
    capabilities: ["Fine-tuning", "Training", "Deployment"],
    accent: "#E5E4E2",
    animation: "rise" as AnimationType,
  },
  {
    id: "03",
    title: "Integrations",
    subtitle: "Engineering",
    description:
      "Seamless implementation of AI capabilities into your existing technology ecosystem, across all model providers, and the AI SDK's that matter.",
    capabilities: ["Pipelines", "API's", "Automation"],
    accent: "#E5E4E2",
    animation: "fade" as AnimationType,
  },
  {
    id: "04",
    title: "Research",
    subtitle: "Innovation",
    description: "Cutting-edge exploration pushing the boundaries of what artificial intelligence can achieve.",
    capabilities: ["Papers", "Prototypes", "Insights"],
    accent: "#E5E4E2",
    animation: "slide" as AnimationType,
  },
  {
    id: "05",
    title: "MCP & A2A",
    subtitle: "Model Context & Agent2Agent",
    description:
      "Implement and develop custom use cases for standardized protocols that enable seamless AI model interoperability, and interagent communication.",
    capabilities: ["Context", "Standards", "Interop"],
    accent: "#E5E4E2",
    animation: "spin" as AnimationType,
  },
  {
    id: "06",
    title: "AI Agents",
    subtitle: "Autonomous Systems",
    description:
      "Design and deploy intelligent agents across the frameworks you can trust, that reason, plan, and execute complex tasks autonomously, with human in the loop approval.",
    capabilities: ["Reasoning", "Planning", "Execution"],
    accent: "#E5E4E2",
    animation: "rise" as AnimationType,
  },
  {
    id: "07",
    title: "Web & App",
    subtitle: "Development",
    description:
      "Craft premium digital experiences with cutting-edge web and mobile applications powered by AI. We provide transparency in AI tool use, while maintaining clean, intuitive interfaces",
    capabilities: ["Frontend", "Backend", "Mobile"],
    accent: "#E5E4E2",
    animation: "fade" as AnimationType,
  },
]

function StrategyAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <linearGradient id="strategyGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ff87" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#60efff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7b68ee" stopOpacity="0.4" />
        </linearGradient>
        <filter id="strategyGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Neural network nodes */}
      {[
        { cx: 50, cy: 80, delay: 0 },
        { cx: 150, cy: 120, delay: 0.3 },
        { cx: 80, cy: 200, delay: 0.6 },
        { cx: 140, cy: 280, delay: 0.9 },
        { cx: 60, cy: 340, delay: 1.2 },
      ].map((node, i) => (
        <g key={i}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="6"
            fill="url(#strategyGrad1)"
            filter="url(#strategyGlow)"
            initial={{ scale: 0.5, opacity: 0.3 }}
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, delay: node.delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="12"
            fill="none"
            stroke="#00ff87"
            strokeWidth="1"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [1, 2], opacity: [0.6, 0] }}
            transition={{ duration: 2, delay: node.delay, repeat: Number.POSITIVE_INFINITY }}
          />
        </g>
      ))}
      {/* Connection paths */}
      <motion.path
        d="M50,80 Q100,100 150,120 M150,120 Q110,160 80,200 M80,200 Q110,240 140,280 M140,280 Q100,310 60,340"
        stroke="url(#strategyGrad1)"
        strokeWidth="2"
        fill="none"
        filter="url(#strategyGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      {/* Flowing data particles */}
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={`particle-${i}`}
          r="3"
          fill="#60efff"
          filter="url(#strategyGlow)"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            cx: [50, 150, 80, 140, 60],
            cy: [80, 120, 200, 280, 340],
          }}
          transition={{ duration: 4, delay: i * 1.3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
      ))}
    </svg>
  )
}

function ModelsAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <linearGradient id="modelsGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff0080" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#ff6ec4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7b68ee" stopOpacity="0.6" />
        </linearGradient>
        <filter id="modelsGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* DNA Helix strands */}
      <motion.path
        d="M60,380 Q100,340 140,300 Q100,260 60,220 Q100,180 140,140 Q100,100 60,60 Q100,20 140,0"
        stroke="url(#modelsGrad)"
        strokeWidth="3"
        fill="none"
        filter="url(#modelsGlow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", ease: "easeInOut" }}
      />
      <motion.path
        d="M140,380 Q100,340 60,300 Q100,260 140,220 Q100,180 60,140 Q100,100 140,60 Q100,20 60,0"
        stroke="url(#modelsGrad)"
        strokeWidth="3"
        fill="none"
        filter="url(#modelsGlow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 2,
          delay: 0.5,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      {/* Cross rungs */}
      {[50, 130, 210, 290, 370].map((y, i) => (
        <motion.line
          key={i}
          x1="70"
          y1={y}
          x2="130"
          y2={y}
          stroke="#ff6ec4"
          strokeWidth="2"
          filter="url(#modelsGlow)"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: [0.3, 0.8, 0.3], scaleX: 1 }}
          transition={{ duration: 1.5, delay: i * 0.3, repeat: Number.POSITIVE_INFINITY }}
        />
      ))}
      {/* Rising particles */}
      {[0, 1, 2, 3].map((i) => (
        <motion.circle
          key={`rise-${i}`}
          cx={80 + i * 15}
          r="4"
          fill="#ff0080"
          filter="url(#modelsGlow)"
          initial={{ cy: 400, opacity: 0 }}
          animate={{ cy: -20, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3, delay: i * 0.7, repeat: Number.POSITIVE_INFINITY, ease: "easeOut" }}
        />
      ))}
    </svg>
  )
}

function IntegrationsAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <linearGradient id="intGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#00ff87" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd93d" stopOpacity="0.5" />
        </linearGradient>
        <filter id="intGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Puzzle pieces connecting */}
      {[
        { y: 60, delay: 0 },
        { y: 140, delay: 0.4 },
        { y: 220, delay: 0.8 },
        { y: 300, delay: 1.2 },
      ].map((piece, i) => (
        <g key={i}>
          <motion.rect
            x="40"
            y={piece.y}
            width="50"
            height="50"
            rx="8"
            fill="none"
            stroke="url(#intGrad)"
            strokeWidth="2"
            filter="url(#intGlow)"
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 40, opacity: 1 }}
            transition={{ duration: 1, delay: piece.delay, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
          />
          <motion.rect
            x="110"
            y={piece.y}
            width="50"
            height="50"
            rx="8"
            fill="none"
            stroke="url(#intGrad)"
            strokeWidth="2"
            filter="url(#intGlow)"
            initial={{ x: 220, opacity: 0 }}
            animate={{ x: 110, opacity: 1 }}
            transition={{ duration: 1, delay: piece.delay + 0.2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
          />
          {/* Connection line */}
          <motion.line
            x1="90"
            y1={piece.y + 25}
            x2="110"
            y2={piece.y + 25}
            stroke="#00ff87"
            strokeWidth="3"
            filter="url(#intGlow)"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: [0, 1, 1, 0], pathLength: 1 }}
            transition={{ duration: 0.5, delay: piece.delay + 1, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3.5 }}
          />
        </g>
      ))}
      {/* Unified pulse */}
      <motion.rect
        x="30"
        y="50"
        width="140"
        height="320"
        rx="12"
        fill="none"
        stroke="#00d4ff"
        strokeWidth="1"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 0.5, 0], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2, delay: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 2 }}
      />
    </svg>
  )
}

function ResearchAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <radialGradient id="researchGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd93d" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#ff6ec4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7b68ee" stopOpacity="0.2" />
        </radialGradient>
        <filter id="researchGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Concentric discovery circles */}
      {[30, 60, 90, 120, 150].map((r, i) => (
        <motion.circle
          key={i}
          cx="100"
          cy="200"
          r={r}
          fill="none"
          stroke="url(#researchGrad)"
          strokeWidth="1.5"
          filter="url(#researchGlow)"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3, delay: i * 0.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      ))}
      {/* Discovery sparks */}
      {[
        { angle: 45, delay: 0.5 },
        { angle: 135, delay: 1.5 },
        { angle: 225, delay: 2.5 },
        { angle: 315, delay: 3.5 },
      ].map((spark, i) => {
        const rad = (spark.angle * Math.PI) / 180
        const x = 100 + Math.cos(rad) * 100
        const y = 200 + Math.sin(rad) * 100
        return (
          <motion.g key={i}>
            <motion.circle
              cx={x}
              cy={y}
              r="8"
              fill="#ffd93d"
              filter="url(#researchGlow)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, delay: spark.delay, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4 }}
            />
            {/* Spark rays */}
            {[0, 45, 90, 135].map((rayAngle, j) => {
              const rayRad = ((spark.angle + rayAngle) * Math.PI) / 180
              return (
                <motion.line
                  key={j}
                  x1={x}
                  y1={y}
                  x2={x + Math.cos(rayRad) * 20}
                  y2={y + Math.sin(rayRad) * 20}
                  stroke="#ffd93d"
                  strokeWidth="2"
                  filter="url(#researchGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.6,
                    delay: spark.delay + 0.1,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 4.2,
                  }}
                />
              )
            })}
          </motion.g>
        )
      })}
      {/* Central core */}
      <motion.circle
        cx="100"
        cy="200"
        r="8"
        fill="url(#researchGrad)"
        filter="url(#researchGlow)"
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
    </svg>
  )
}

function MCPAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <linearGradient id="mcpGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#60efff" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#00ff87" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7b68ee" stopOpacity="0.8" />
        </linearGradient>
        <filter id="mcpGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Two entities */}
      <motion.circle
        cx="50"
        cy="150"
        r="25"
        fill="none"
        stroke="#60efff"
        strokeWidth="3"
        filter="url(#mcpGlow)"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="150"
        cy="250"
        r="25"
        fill="none"
        stroke="#7b68ee"
        strokeWidth="3"
        filter="url(#mcpGlow)"
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      {/* Bidirectional energy flow */}
      <motion.path
        d="M75,160 Q100,200 125,240"
        stroke="url(#mcpGrad)"
        strokeWidth="2"
        fill="none"
        filter="url(#mcpGlow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      />
      <motion.path
        d="M125,240 Q100,200 75,160"
        stroke="url(#mcpGrad)"
        strokeWidth="2"
        fill="none"
        filter="url(#mcpGlow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, delay: 0.75, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      />
      {/* Flowing particles between entities */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={`flow-a-${i}`}
          r="4"
          fill="#60efff"
          filter="url(#mcpGlow)"
          initial={{ opacity: 0 }}
          animate={{
            cx: [50, 75, 100, 125, 150],
            cy: [150, 170, 200, 230, 250],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{ duration: 2, delay: i * 0.4, repeat: Number.POSITIVE_INFINITY }}
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={`flow-b-${i}`}
          r="4"
          fill="#7b68ee"
          filter="url(#mcpGlow)"
          initial={{ opacity: 0 }}
          animate={{
            cx: [150, 125, 100, 75, 50],
            cy: [250, 230, 200, 170, 150],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{ duration: 2, delay: i * 0.4 + 1, repeat: Number.POSITIVE_INFINITY }}
        />
      ))}
      {/* Entity cores */}
      <motion.circle
        cx="50"
        cy="150"
        r="8"
        fill="#60efff"
        filter="url(#mcpGlow)"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="150"
        cy="250"
        r="8"
        fill="#7b68ee"
        filter="url(#mcpGlow)"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, delay: 0.75, repeat: Number.POSITIVE_INFINITY }}
      />
    </svg>
  )
}

function AgentsAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <radialGradient id="agentGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff6ec4" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#7b68ee" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.3" />
        </radialGradient>
        <filter id="agentGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Central autonomous core */}
      <motion.circle
        cx="100"
        cy="200"
        r="30"
        fill="url(#agentGrad)"
        filter="url(#agentGlow)"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.circle
        cx="100"
        cy="200"
        r="40"
        fill="none"
        stroke="#ff6ec4"
        strokeWidth="2"
        filter="url(#agentGlow)"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        style={{ transformOrigin: "100px 200px" }}
      />
      {/* Orbiting decision nodes */}
      {[0, 72, 144, 216, 288].map((startAngle, i) => (
        <motion.g
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: i * 0.2 }}
          style={{ transformOrigin: "100px 200px" }}
        >
          <circle
            cx={100 + Math.cos((startAngle * Math.PI) / 180) * 70}
            cy={200 + Math.sin((startAngle * Math.PI) / 180) * 70}
            r="10"
            fill="none"
            stroke={i % 2 === 0 ? "#00d4ff" : "#7b68ee"}
            strokeWidth="2"
            filter="url(#agentGlow)"
          />
          <motion.circle
            cx={100 + Math.cos((startAngle * Math.PI) / 180) * 70}
            cy={200 + Math.sin((startAngle * Math.PI) / 180) * 70}
            r="5"
            fill={i % 2 === 0 ? "#00d4ff" : "#7b68ee"}
            filter="url(#agentGlow)"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, delay: i * 0.3, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.g>
      ))}
      {/* Sync pulse rings */}
      <motion.circle
        cx="100"
        cy="200"
        r="60"
        fill="none"
        stroke="#ff6ec4"
        strokeWidth="1"
        filter="url(#agentGlow)"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1 }}
      />
      {/* Core inner detail */}
      <motion.circle
        cx="100"
        cy="200"
        r="12"
        fill="#ff6ec4"
        filter="url(#agentGlow)"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
      />
    </svg>
  )
}

function WebAppAuroraSVG({ side }: { side: "left" | "right" }) {
  const mirror = side === "right" ? -1 : 1
  return (
    <svg viewBox="0 0 200 400" className="w-full h-full" style={{ transform: `scaleX(${mirror})` }}>
      <defs>
        <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ff87" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7b68ee" stopOpacity="0.7" />
        </linearGradient>
        <filter id="webGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Layered interface planes */}
      {[
        { y: 80, delay: 0, color: "#00ff87" },
        { y: 160, delay: 0.3, color: "#00d4ff" },
        { y: 240, delay: 0.6, color: "#7b68ee" },
        { y: 320, delay: 0.9, color: "#ff6ec4" },
      ].map((layer, i) => (
        <motion.g key={i}>
          <motion.rect
            x="30"
            y={layer.y}
            width="140"
            height="60"
            rx="8"
            fill="none"
            stroke={layer.color}
            strokeWidth="2"
            filter="url(#webGlow)"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 30, opacity: 1 }}
            transition={{ duration: 0.8, delay: layer.delay, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4 }}
          />
          {/* Inner elements representing UI components */}
          <motion.rect
            x="40"
            y={layer.y + 15}
            width="40"
            height="8"
            rx="2"
            fill={layer.color}
            filter="url(#webGlow)"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.7 }}
            transition={{ duration: 0.5, delay: layer.delay + 0.4, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4.3 }}
          />
          <motion.rect
            x="40"
            y={layer.y + 30}
            width="80"
            height="4"
            rx="2"
            fill={layer.color}
            filter="url(#webGlow)"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.5 }}
            transition={{ duration: 0.5, delay: layer.delay + 0.6, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4.3 }}
          />
          <motion.circle
            cx="145"
            cy={layer.y + 30}
            r="12"
            fill="none"
            stroke={layer.color}
            strokeWidth="1.5"
            filter="url(#webGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 0.4, delay: layer.delay + 0.8, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4.4 }}
          />
        </motion.g>
      ))}
      {/* Parallax shift indicator */}
      <motion.line
        x1="100"
        y1="60"
        x2="100"
        y2="400"
        stroke="url(#webGrad)"
        strokeWidth="1"
        strokeDasharray="4 4"
        filter="url(#webGlow)"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.4, 0] }}
        transition={{ duration: 3, delay: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 2 }}
      />
    </svg>
  )
}

// Map service id to SVG component
const serviceSVGMap: Record<string, React.FC<{ side: "left" | "right" }>> = {
  "01": StrategyAuroraSVG,
  "02": ModelsAuroraSVG,
  "03": IntegrationsAuroraSVG,
  "04": ResearchAuroraSVG,
  "05": MCPAuroraSVG,
  "06": AgentsAuroraSVG,
  "07": WebAppAuroraSVG,
}

function AuroraSVGContainer({ serviceId, isActive }: { serviceId: string; isActive: boolean }) {
  const SVGComponent = serviceSVGMap[serviceId]
  if (!SVGComponent) return null

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* Left side */}
          <motion.div
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[200px] h-[400px] pointer-events-none hidden lg:block"
            style={{ x: "-100%" }}
            initial={{ opacity: 0, x: "-80%" }}
            animate={{ opacity: 1, x: "-100%" }}
            exit={{ opacity: 0, x: "-80%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SVGComponent side="left" />
          </motion.div>
          {/* Right side */}
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[200px] h-[400px] pointer-events-none hidden lg:block"
            style={{ x: "100%" }}
            initial={{ opacity: 0, x: "80%" }}
            animate={{ opacity: 1, x: "100%" }}
            exit={{ opacity: 0, x: "80%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SVGComponent side="right" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

const positionStyles: Record<
  Position,
  { x: number; z: number; scale: number; rotateY: number; opacity: number; blur: number }
> = {
  front: { x: 0, z: 0, scale: 1, rotateY: 0, opacity: 1, blur: 0 },
  right: { x: 350, z: -250, scale: 0.5, rotateY: -35, opacity: 0.15, blur: 6 },
  back: { x: 0, z: -400, scale: 0.35, rotateY: 0, opacity: 0.05, blur: 10 },
  left: { x: -350, z: -250, scale: 0.5, rotateY: 35, opacity: 0.15, blur: 6 },
  topRight: { x: 280, z: -320, scale: 0.4, rotateY: -25, opacity: 0.08, blur: 8 },
  bottomRight: { x: 200, z: -380, scale: 0.35, rotateY: -20, opacity: 0.05, blur: 10 },
  bottomLeft: { x: -200, z: -380, scale: 0.35, rotateY: 20, opacity: 0.05, blur: 10 },
}

const positionOrder: Position[] = ["front", "right", "back", "left", "topRight", "bottomRight", "bottomLeft"]

function getPosition(cardIndex: number, activeIndex: number, total: number): Position {
  const offset = (cardIndex - activeIndex + total) % total
  return positionOrder[offset]
}

function SpinReveal({
  description,
  capabilities,
  accent,
}: { description: string; capabilities: string[]; accent: string }) {
  // Content fades in elegantly after the card's 360 spin completes
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: 90 }}
      animate={{ opacity: 1, rotateY: 0 }}
      exit={{ opacity: 0 }}
      transition={{
        delay: 1, // 1 second after arriving
        duration: 3, // 3 seconds to fully reveal
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.p
        className="text-white/50 text-sm leading-relaxed mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
      >
        {description}
      </motion.p>

      <div className="flex flex-wrap gap-2 justify-center">
        {capabilities.map((cap, i) => (
          <motion.span
            key={cap}
            className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase border"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}10` }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 2 + i * 0.5, // Staggered over remaining time
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            {cap}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

function RiseReveal({
  description,
  capabilities,
  accent,
}: { description: string; capabilities: string[]; accent: string }) {
  // Content rises up from below
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        delay: 1,
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.p
        className="text-white/50 text-sm leading-relaxed mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1.5 }}
      >
        {description}
      </motion.p>

      <div className="flex flex-wrap gap-2 justify-center">
        {capabilities.map((cap, i) => (
          <motion.span
            key={cap}
            className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase border"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}10` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 2.2 + i * 0.4,
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            {cap}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

function FadeReveal({
  description,
  capabilities,
  accent,
}: { description: string; capabilities: string[]; accent: string }) {
  // Elegant slow fade with subtle scale
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        delay: 1,
        duration: 2.5,
        ease: "easeOut",
      }}
    >
      <motion.p
        className="text-white/50 text-sm leading-relaxed mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
      >
        {description}
      </motion.p>

      <div className="flex flex-wrap gap-2 justify-center">
        {capabilities.map((cap, i) => (
          <motion.span
            key={cap}
            className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase border"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}10` }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 2 + i * 0.5,
              duration: 1,
              ease: "easeOut",
            }}
          >
            {cap}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

function SlideReveal({
  description,
  capabilities,
  accent,
}: { description: string; capabilities: string[]; accent: string }) {
  // Slide in from the right
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{
        delay: 1,
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.p
        className="text-white/50 text-sm leading-relaxed mb-6"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 1.5 }}
      >
        {description}
      </motion.p>

      <div className="flex flex-wrap gap-2 justify-center">
        {capabilities.map((cap, i) => (
          <motion.span
            key={cap}
            className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase border"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}10` }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 2.2 + i * 0.4,
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            {cap}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

function AnimatedContent({
  animation,
  description,
  capabilities,
  accent,
  isActive,
}: {
  animation: AnimationType
  description: string
  capabilities: string[]
  accent: string
  isActive: boolean
}) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <>
          {animation === "spin" && <SpinReveal description={description} capabilities={capabilities} accent={accent} />}
          {animation === "rise" && <RiseReveal description={description} capabilities={capabilities} accent={accent} />}
          {animation === "fade" && <FadeReveal description={description} capabilities={capabilities} accent={accent} />}
          {animation === "slide" && (
            <SlideReveal description={description} capabilities={capabilities} accent={accent} />
          )}
        </>
      )}
    </AnimatePresence>
  )
}

function ServiceCard({
  service,
  position,
  isActive,
  onClick,
  mouseX,
  mouseY,
}: {
  service: (typeof services)[0]
  position: Position
  isActive: boolean
  onClick: () => void
  mouseX: ReturnType<typeof useMotionValue<number>>
  mouseY: ReturnType<typeof useMotionValue<number>>
}) {
  const style = positionStyles[position]
  const [hasArrived, setHasArrived] = useState(false)

  const springConfig = { stiffness: 80, damping: 20, mass: 1 }
  const x = useSpring(style.x, springConfig)
  const z = useSpring(style.z, springConfig)
  const scale = useSpring(style.scale, springConfig)
  const rotateY = useSpring(style.rotateY, springConfig)
  const opacity = useSpring(style.opacity, springConfig)
  const blur = useSpring(style.blur, springConfig)

  const extraRotation = useSpring(0, { stiffness: 40, damping: 25 })

  const tiltX = useTransform(mouseY, [0, 1], [5, -5])
  const tiltY = useTransform(mouseX, [0, 1], [-5, 5])
  const blurFilter = useTransform(blur, (v) => `blur(${v}px)`)

  const combinedRotateY = useTransform(
    [rotateY, extraRotation],
    ([base, extra]) => (base as number) + (extra as number),
  )

  const zIndexMap: Record<Position, number> = {
    front: 40,
    left: 30,
    right: 30,
    back: 20,
    topRight: 25,
    bottomRight: 25,
    bottomLeft: 25,
  }

  useEffect(() => {
    setHasArrived(false)

    x.set(style.x)
    z.set(style.z)
    scale.set(style.scale)
    rotateY.set(style.rotateY)
    opacity.set(style.opacity)
    blur.set(style.blur)

    if (isActive) {
      extraRotation.set(360)
    } else {
      extraRotation.set(0)
    }

    // Mark as arrived after position transition completes
    const timer = setTimeout(() => {
      setHasArrived(true)
    }, 800)

    return () => clearTimeout(timer)
  }, [position, style, x, z, scale, rotateY, opacity, blur, isActive, extraRotation])

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        x,
        z,
        scale,
        opacity,
        rotateY: combinedRotateY,
        rotateX: 0,
        filter: blurFilter,
        zIndex: zIndexMap[position],
        transformStyle: "preserve-3d",
      }}
      onClick={onClick}
      whileHover={!isActive ? { scale: style.scale * 1.05 } : {}}
    >
      <AuroraSVGContainer serviceId={service.id} isActive={isActive} />

      <div className="relative w-[320px] md:w-[400px] h-[440px] md:h-[540px]">
        {/* Ambient glow */}
        <motion.div
          className="absolute -inset-20 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 50% 40% at 50% 50%, ${service.accent}30 0%, transparent 60%)`,
          }}
          animate={isActive ? { opacity: [0.5, 0.9, 0.5], scale: [1, 1.15, 1] } : { opacity: 0.1 }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />

        {/* 3D Card layers */}
        <div className="relative h-full" style={{ transformStyle: "preserve-3d" }}>
          {/* Deep shadow layer */}
          <div
            className="absolute inset-0 bg-black"
            style={{ transform: "translateZ(-50px)", filter: "blur(40px)", opacity: 0.9 }}
          />

          {/* Mid depth layer */}
          <div className="absolute inset-4 bg-[#080808]" style={{ transform: "translateZ(-25px)" }} />

          {/* Raised edge frame */}
          <div
            className="absolute inset-0"
            style={{
              transform: "translateZ(-8px)",
              background: `linear-gradient(135deg, ${service.accent}20 0%, transparent 50%, ${service.accent}10 100%)`,
            }}
          />

          {/* Main card surface */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              transformStyle: "preserve-3d",
              boxShadow: isActive
                ? `0 0 80px ${service.accent}30, 0 25px 50px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)`
                : "0 15px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.03)",
            }}
          >
            {/* Rich base gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#161616] via-[#0d0d0d] to-[#080808]" />

            {/* Brushed metal texture */}
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    transparent 0px,
                    rgba(255,255,255,0.02) 1px,
                    transparent 2px,
                    transparent 3px
                  )
                `,
              }}
            />

            {/* Fine noise grain */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                mixBlendMode: "overlay",
              }}
            />

            {/* Embossed grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage: `
                  linear-gradient(${service.accent} 1px, transparent 1px),
                  linear-gradient(90deg, ${service.accent} 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            />

            {/* Top highlight edge */}
            <div
              className="absolute inset-x-0 top-0 h-[1px]"
              style={{ background: `linear-gradient(90deg, transparent 5%, ${service.accent}50, transparent 95%)` }}
            />

            {/* Colored ambient orb */}
            <motion.div
              className="absolute -top-32 -right-32 w-80 h-80"
              style={{
                background: `radial-gradient(circle, ${service.accent}25 0%, transparent 50%)`,
              }}
              animate={isActive ? { scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] } : {}}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />

            {/* Second orb bottom left */}
            <motion.div
              className="absolute -bottom-24 -left-24 w-64 h-64"
              style={{
                background: `radial-gradient(circle, ${service.accent}15 0%, transparent 50%)`,
              }}
              animate={isActive ? { scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] } : {}}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />

            {/* Scanning light effect */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(
                  105deg,
                  transparent 0%,
                  transparent 40%,
                  ${service.accent}10 48%,
                  ${service.accent}20 50%,
                  ${service.accent}10 52%,
                  transparent 60%,
                  transparent 100%
                )`,
              }}
              animate={{ x: ["-250%", "350%"] }}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4, ease: "easeInOut" }}
            />

            {/* Border layers */}
            <div className="absolute inset-0 border border-white/[0.1]" />
            <div className="absolute inset-[1px] border border-white/[0.05]" />
            <div className="absolute inset-[2px] border border-black/50" />

            {/* Active accent border */}
            <motion.div
              className="absolute inset-0 border-2"
              style={{ borderColor: service.accent }}
              initial={{ opacity: 0 }}
              animate={{ opacity: isActive ? 0.7 : 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Corner brackets */}
            {[
              { pos: "top-4 left-4", transform: "" },
              { pos: "top-4 right-4", transform: "rotate-90" },
              { pos: "bottom-4 right-4", transform: "rotate-180" },
              { pos: "bottom-4 left-4", transform: "-rotate-90" },
            ].map((corner, i) => (
              <div key={i} className={`absolute ${corner.pos} ${corner.transform} w-8 h-8`}>
                <motion.div
                  className="w-full h-[2px] absolute top-0"
                  style={{ background: isActive ? service.accent : "rgba(255,255,255,0.12)" }}
                  animate={{ boxShadow: isActive ? `0 0 15px ${service.accent}` : "none" }}
                />
                <motion.div
                  className="h-full w-[2px] absolute left-0"
                  style={{ background: isActive ? service.accent : "rgba(255,255,255,0.12)" }}
                  animate={{ boxShadow: isActive ? `0 0 15px ${service.accent}` : "none" }}
                />
              </div>
            ))}

            {/* Card content */}
            <div className="relative h-full flex flex-col p-8 md:p-10">
              {/* Top row */}
              <div className="flex items-start justify-between mb-auto">
                {/* Number badge */}
                <motion.div
                  className="w-16 h-16 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${service.accent}30, ${service.accent}10)`
                      : "rgba(255,255,255,0.03)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      background: "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.25) 0%, transparent 50%)",
                    }}
                  />
                  <span
                    className="font-mono text-base tracking-[0.3em] relative z-10 transition-all duration-500"
                    style={{
                      color: isActive ? service.accent : "rgba(255,255,255,0.25)",
                      textShadow: isActive ? `0 0 25px ${service.accent}` : "none",
                    }}
                  >
                    {service.id}
                  </span>
                  <div
                    className="absolute inset-0 border-2 transition-colors duration-500"
                    style={{ borderColor: isActive ? `${service.accent}70` : "rgba(255,255,255,0.08)" }}
                  />
                </motion.div>

                {/* Status orb with rings */}
                <div className="relative">
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: service.accent }}
                    animate={
                      isActive
                        ? {
                            boxShadow: [
                              `0 0 8px ${service.accent}`,
                              `0 0 25px ${service.accent}, 0 0 50px ${service.accent}60`,
                              `0 0 8px ${service.accent}`,
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                  {isActive && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full border-2"
                        style={{ borderColor: service.accent }}
                        animate={{ scale: [1, 3], opacity: [0.8, 0] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full border"
                        style={{ borderColor: service.accent }}
                        animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Main content */}
              <div className="mt-auto">
                <motion.span
                  className="block text-[11px] tracking-[0.4em] uppercase mb-3 transition-all duration-500"
                  style={{ color: isActive ? service.accent : "rgba(255,255,255,0.18)" }}
                >
                  {service.subtitle}
                </motion.span>

                <h3
                  className="font-serif text-4xl md:text-5xl mb-6 leading-[0.9] tracking-tight transition-all duration-500"
                  style={{
                    color: isActive ? "#ffffff" : "rgba(255,255,255,0.35)",
                    textShadow: isActive ? `0 0 40px ${service.accent}30` : "none",
                  }}
                >
                  {service.title}
                </h3>

                <AnimatedContent
                  animation={service.animation}
                  description={service.description}
                  capabilities={service.capabilities}
                  accent={service.accent}
                  isActive={isActive && hasArrived}
                />
              </div>
            </div>

            {/* Bottom accent bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[3px] origin-left"
              style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.6 }}
            />

            {/* Side accent */}
            <motion.div
              className="absolute top-[15%] bottom-[15%] left-0 w-[3px]"
              style={{ background: `linear-gradient(to bottom, transparent, ${service.accent}, transparent)` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: isActive ? 1 : 0, opacity: isActive ? 0.9 : 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const [orbPosition, setOrbPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isPaused])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  useEffect(() => {
    let animationFrame: number
    let time = 0

    const animateOrb = () => {
      time += 0.005
      setOrbPosition({
        x: Math.sin(time * 0.7) * 100,
        y: Math.cos(time * 0.5) * 60,
      })
      animationFrame = requestAnimationFrame(animateOrb)
    }

    animateOrb()
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % services.length)
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + services.length) % services.length)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <section id="services" className="relative pt-16 md:pt-24 pb-32 md:pb-48 overflow-hidden bg-[#050505]">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 80% 50% at 50% 50%, rgba(212, 175, 55, 0.08) 0%, transparent 60%)
            `,
          }}
        />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            mixBlendMode: "overlay",
          }}
        />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ perspective: "1000px" }}>
        <motion.div
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px]"
          animate={{
            x: orbPosition.x,
            y: orbPosition.y,
            scale: [1, 1.08, 1],
          }}
          transition={{
            x: { duration: 0.5, ease: "linear" },
            y: { duration: 0.5, ease: "linear" },
            scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
          }}
          style={{
            transform: "translate(-50%, -50%)",
            background: `
              radial-gradient(
                ellipse at center,
                rgba(212, 175, 55, 0.12) 0%,
                rgba(212, 175, 55, 0.06) 25%,
                rgba(30, 30, 40, 0.08) 50%,
                transparent 70%
              )
            `,
            filter: "blur(80px)",
          }}
        />
        {/* Secondary subtle orb for depth */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px]"
          animate={{
            x: -orbPosition.x * 0.5,
            y: -orbPosition.y * 0.7,
            scale: [1, 1.12, 1],
          }}
          transition={{
            x: { duration: 0.5, ease: "linear" },
            y: { duration: 0.5, ease: "linear" },
            scale: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 },
          }}
          style={{
            transform: "translate(-50%, -50%)",
            background: `
              radial-gradient(
                ellipse at center,
                rgba(40, 35, 50, 0.15) 0%,
                rgba(25, 25, 35, 0.08) 40%,
                transparent 65%
              )
            `,
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Section header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-[11px] tracking-[0.4em] text-[#D4AF37]/60 uppercase mb-4 block">What We Offer</span>
          <h2 className="font-serif text-5xl md:text-7xl text-white/90">Services</h2>
        </motion.div>
      </div>

      {/* Carousel container */}
      <div
        ref={containerRef}
        className="relative h-[600px] md:h-[700px] cursor-default"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ perspective: "1200px" }}
      >
        <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              position={getPosition(index, activeIndex, services.length)}
              isActive={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>

        {/* Navigation dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
          {services.map((service, index) => (
            <button key={service.id} onClick={() => setActiveIndex(index)} className="group relative p-2">
              <motion.div
                className="w-2 h-2 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: index === activeIndex ? service.accent : "rgba(255,255,255,0.2)",
                }}
                animate={index === activeIndex ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              />
              {index === activeIndex && (
                <motion.div
                  className="absolute inset-0 rounded-full border"
                  style={{ borderColor: service.accent }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1.8, opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
