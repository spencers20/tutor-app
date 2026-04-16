<div className="relative h-96 overflow-hidden rounded-lg bg-background/50">
          {/* SVG Path */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="oklch(0.65 0.15 180)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="oklch(0.65 0.15 180)" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 100 150 Q 250 50 400 200 T 700 120 L 950 200"
              stroke="url(#pathGradient)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>

          {/* Nodes */}
          {milestones.map((milestone, index) => (
            <RoadmapNode
              key={milestone.id}
              id={milestone.id}
              title={milestone.title}
              status={milestone.status as any}
              position={milestone.position}
              onClick={() => setSelectedNode(milestone)}
              delay={0.3 + index * 0.1}
            />
          ))}

          {/* Popover */}
          
        </div>