"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RoadmapNode } from "./roadmap-node"
import { useEffect, useState } from "react"
import { NodePopover } from "./node-popover"
import { CheckCircle2, Lock, Circle } from 'lucide-react';
import axios from "axios"

// const milestones = [
//   {
//     id: "1",
//     title: "Introduction",
//     description: "Get started with the basics of programming",
//     status: "completed",
//     position: { x: 10, y: 30 },
//   },
//   {
//     id: "2",
//     title: "Variables",
//     description: "Learn about variables and data types",
//     status: "completed",
//     position: { x: 25, y: 50 },
//   },
//   {
//     id: "3",
//     title: "Control Flow",
//     description: "Master if statements and loops",
//     status: "current",
//     position: { x: 50, y: 35 },
//   },
//   {
//     id: "4",
//     title: "Functions",
//     description: "Write reusable functions and methods",
//     status: "locked",
//     position: { x: 75, y: 55 },
//   },
//   {
//     id: "5",
//     title: "Mini Project",
//     description: "Apply what you've learned",
//     status: "locked",
//     position: { x: 85, y: 25 },
//   },
//   {
//     id: "6",
//     title: "Assessment",
//     description: "Final evaluation and certification",
//     status: "locked",
//     position: { x: 95, y: 50 },
//   },
// ]

const milestones = [
  {
    id: '1',
    title: 'Introduction',
    description: 'Get started with programming fundamentals',
    status: 'completed',
    x: 80,
    y: 350,
  },
  {
    id: '2',
    title: 'Variables',
    description: 'Learn about variables and data types',
    status: 'completed',
    x: 200,
    y: 280,
  },
  {
    id: '3',
    title: 'Control Flow',
    description: 'Master if statements, loops, and logic',
    status: 'current',
    x: 350,
    y: 200,
  },
  {
    id: '4',
    title: 'Functions',
    description: 'Create reusable code with functions',
    status: 'locked',
    x: 500,
    y: 250,
  },
  {
    id: '5',
    title: 'Mini Project',
    description: 'Apply your skills in a real project',
    status: 'locked',
    x: 620,
    y: 340,
  },
  {
    id: '6',
    title: 'Final Assessment',
    description: 'Test your knowledge and earn your certificate',
    status: 'locked',
    x: 720,
    y: 280,
  },
  {
    id: '7',
    title: 'Final Assessment',
    description: 'Test your knowledge and earn your certificate',
    status: 'locked',
    x: 820,
    y: 200,
  },
  {
    id: '8',
    title: 'Final Assessment',
    description: 'Test your knowledge and earn your certificate',
    status: 'locked',
    x: 920,
    y: 290,
  },
  {
    id: '9',
    title: 'Final Assessment',
    description: 'Test your knowledge and earn your certificate',
    status: 'locked',
    x: 1040,
    y: 280,
  },
];

interface Milestone {
  _id: string;
  title: string;
  description: string;
  status: string;
  index:number
  x?: number;
  y?: number;
}

interface UnitId{
  id:string|undefined
}


export function LearningRoadmap({id}:UnitId) {
  const [selectedNode, setSelectedNode] = useState<any[0] | null>(null)
   const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);
   const [milestoneNodes,setMilestoneNodes]=useState<Milestone[]>([])
  const [openPopover, setOpenPopover] = useState(false);
  const url='http://localhost:8000/course_units/get_nodes'
  const unit_id={
    unit_id:id
  }

  const fetchMilestones=async()=>{
    const nodes=await axios.get(url,{params:unit_id})
    console.log('alll nodes',nodes)
    const VERTICAL_SPACING = 150

    if (nodes.data.length >0){
      console.log("there are some nodes")
      const milestonesdata=addPositionsToMilestones(nodes.data)
      // =generatenodepositions(nodes.data,600,80 + nodes.data.length * VERTICAL_SPACING)
      console.log('milestones',milestonesdata)
      setMilestoneNodes(milestonesdata)
    }else{
      setMilestoneNodes([])
    }

  }

  useEffect(()=>{
    fetchMilestones()
  },[])

// Function to calculate points along a quadratic Bezier curve
// const getPointOnPath = (t: number): { x: number; y: number } => {
//   // Quadratic Bezier curve formula: P(t) = (1-t)²P0 + 2(1-t)tP1 + t²P2
//   // We'll approximate the curve with multiple Bezier segments
  
//   if (t <= 0.3) {
//     // First curve: M 80 350 Q 140 340 200 280
//     const localT = t / 0.3;
//     const p0 = { x: 80, y: 350 };
//     const p1 = { x: 140, y: 340 };
//     const p2 = { x: 200, y: 280 };
    
//     const x = Math.pow(1 - localT, 2) * p0.x + 2 * (1 - localT) * localT * p1.x + Math.pow(localT, 2) * p2.x;
//     const y = Math.pow(1 - localT, 2) * p0.y + 2 * (1 - localT) * localT * p1.y + Math.pow(localT, 2) * p2.y;
//     return { x, y };
//   } else if (t <= 0.6) {
//     // Second curve: Q 260 220 350 200
//     const localT = (t - 0.3) / 0.3;
//     const p0 = { x: 200, y: 280 };
//     const p1 = { x: 260, y: 220 };
//     const p2 = { x: 350, y: 200 };
    
//     const x = Math.pow(1 - localT, 2) * p0.x + 2 * (1 - localT) * localT * p1.x + Math.pow(localT, 2) * p2.x;
//     const y = Math.pow(1 - localT, 2) * p0.y + 2 * (1 - localT) * localT * p1.y + Math.pow(localT, 2) * p2.y;
//     return { x, y };
//   } else if (t <= 0.75) {
//     // Third curve: Q 420 190 500 250
//     const localT = (t - 0.6) / 0.15;
//     const p0 = { x: 350, y: 200 };
//     const p1 = { x: 420, y: 190 };
//     const p2 = { x: 500, y: 250 };
    
//     const x = Math.pow(1 - localT, 2) * p0.x + 2 * (1 - localT) * localT * p1.x + Math.pow(localT, 2) * p2.x;
//     const y = Math.pow(1 - localT, 2) * p0.y + 2 * (1 - localT) * localT * p1.y + Math.pow(localT, 2) * p2.y;
//     return { x, y };
//   } else if (t <= 0.9) {
//     // Fourth curve: Q 560 300 620 340
//     const localT = (t - 0.75) / 0.15;
//     const p0 = { x: 500, y: 250 };
//     const p1 = { x: 560, y: 300 };
//     const p2 = { x: 620, y: 340 };
    
//     const x = Math.pow(1 - localT, 2) * p0.x + 2 * (1 - localT) * localT * p1.x + Math.pow(localT, 2) * p2.x;
//     const y = Math.pow(1 - localT, 2) * p0.y + 2 * (1 - localT) * localT * p1.y + Math.pow(localT, 2) * p2.y;
//     return { x, y };
//   } else {
//     // Fifth curve: Q 670 360 720 280
//     const localT = (t - 0.9) / 0.1;
//     const p0 = { x: 620, y: 340 };
//     const p1 = { x: 670, y: 360 };
//     const p2 = { x: 720, y: 280 };
    
//     const x = Math.pow(1 - localT, 2) * p0.x + 2 * (1 - localT) * localT * p1.x + Math.pow(localT, 2) * p2.x;
//     const y = Math.pow(1 - localT, 2) * p0.y + 2 * (1 - localT) * localT * p1.y + Math.pow(localT, 2) * p2.y;
//     return { x, y };
//   }
// };

const getPointOnPath = (t: number): { x: number; y: number } => {
  const points = [
    { x: 80, y: 300 },
    { x: 380, y: 240 },
    { x: 700, y: 140 },
    { x: 1100, y: 220 },
    { x: 1500, y: 340 },
    { x: 2000, y: 260 },
    { x: 2280, y: 280 },
  ];

  // generate smooth segments
  const segments = [];

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p2 = points[i + 1];

    const prev = points[i - 1] || p0;
    const next = points[i + 2] || p2;

    // 🔥 smooth control point (key fix)
    const p1 = {
      x: p0.x + (p2.x - prev.x) * 0.25,
      y: p0.y + (p2.y - prev.y) * 0.25,
    };

    segments.push({ p0, p1, p2 });
  }

  // same logic as yours
  const segmentCount = segments.length;
  const scaledT = Math.min(t, 0.9999) * segmentCount;
  const segmentIndex = Math.floor(scaledT);
  const localT = scaledT - segmentIndex;

  const { p0, p1, p2 } = segments[segmentIndex];

  const x =
    (1 - localT) ** 2 * p0.x +
    2 * (1 - localT) * localT * p1.x +
    localT ** 2 * p2.x;

  const y =
    (1 - localT) ** 2 * p0.y +
    2 * (1 - localT) * localT * p1.y +
    localT ** 2 * p2.y;

  return { x, y };
};
// Function to add x, y positions to milestones based on their position along the path
const addPositionsToMilestones = (milestonesData:Milestone[]):Milestone[] => {
  return milestonesData.map((milestone, index) => {
    const t = index / (milestonesData.length - 1); // Distribute evenly from 0 to 1
    const point = getPointOnPath(t);
    return {
      ...milestone,
      x: point.x,
      y: point.y,
    };
  });
};

  const generatenodepositions=( nodes:any[],container_width=800,containerHeight=400)=>{
    const verticalspacing=150
    const amplitude=120
    const centerY=containerHeight/2
    const horizontalspacing=container_width/(nodes.length-1)
    const centerX=container_width/2
    return nodes.map((node,i)=>({
      ...node,
      x:i*horizontalspacing,
      y:centerY + Math.sin(i * (Math.PI / (nodes.length - 1)) * 3) * amplitude,
    }))

  }

  const gen_node_pstns=(data:any[])=>{
    const path:SVGPathElement|null  = document.querySelector("path");
    const length = path?.getTotalLength();
    const leng=length?length:0

const nodes = data.map((node, i) => {
  const point = path?.getPointAtLength((i / (data.length - 1)) * leng);

  return {
    ...node,
    x: point?.x,
    y: point?.y
  };
}); 
 return nodes
  }

  const selected = milestoneNodes.find((m:any) => m._id === selectedMilestone)
//    // Create a curved SVG path that looks like a winding road
//   const pathD = `
//     M 80 350
//     Q 140 340 200 280
//     Q 260 220 350 200
//     Q 420 190 500 250
//     Q 560 300 620 340
//     Q 670 360 720 280
//     Q 770 250 800 280
//   `;
      
      const generateWindingPath = (points:any) => {
  if (!points.length) return '';

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];

    const curveOffset = i % 2 === 0 ? 40 : -40;

    const controlX = (prev.x + curr.x) / 2;
    const controlY = (prev.y + curr.y) / 2 + curveOffset;

    d += ` Q ${controlX} ${controlY} ${curr.x} ${curr.y}`;
  }

  return d;
};



 const pathD = generateWindingPath(milestoneNodes);



   const getStatusColor = (status:any) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white';
      case 'ongoing':
        return 'bg-blue-500 text-white ring-4 ring-blue-200 animate-pulse';
      case 'pending':
        return 'bg-gray-300 text-gray-600';
    }
  };

  const getStatusIcon = (status:any) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'ongoing':
        return <Circle className="w-5 h-5" />;
      case 'pending':
        return <Lock className="w-5 h-5" />;
    }
  };
  const minX = Math.min(...milestoneNodes.map((p:any) => p.x));
const minY = Math.min(...milestoneNodes.map((p:any) => p.y));

const maxX = Math.max(...milestoneNodes.map((p:any) => p.x));
const maxY = Math.max(...milestoneNodes.map((p:any) => p.y));
 


  return (
    <>
    <Card className="border-0 bg-gradient-to-br from-card to-secondary shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Your Learning Journey</CardTitle>
      </CardHeader>
      <CardContent className="flex overflow-x-auto">
         {/* SVG Canvas */}
        <div className="relative w-full overflow-x-auto bg-green-200 flex items-center justify-center">
            <div style={{ width: maxX + 100 }}>
          <svg
            // width="100%"
            // width={maxX + 200}
            height="500"
            // viewBox="0 0 800 450"
            // viewBox={`${minX - 50} ${minY - 50} ${maxX - minX + 100} ${maxY - minY + 100}`}
            // preserveAspectRatio="none"
            viewBox={`0 0 ${maxX + 200} 450`}
            preserveAspectRatio="xMinYMid meet"
            className="min-w-full"
            style={{ minHeight: '420px' }}
          >
            {/* Road background - lighter background for road context */}
            <defs>
              <linearGradient
                id="roadGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>
            </defs>

            {/* Curved Road Path - resembles a real winding road */}
            <path
              d={pathD}
              stroke="#64748b"
              strokeWidth="32"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
              className="animate-in fade-in duration-1000"
            />

            {/* Lighter road overlay for better contrast */}
            <path
              d={pathD}
              stroke="#cbd5e1"
              strokeWidth="24"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
              className="animate-in fade-in duration-1000 delay-200"
            />

            {/* Center line of the road */}
            <path
              d={pathD}
              stroke="#94a3b8"
              strokeWidth="2"
              fill="none"
              strokeDasharray="8,6"
              strokeLinecap="round"
              opacity="0.5"
              className="animate-in fade-in duration-1000 delay-300"
            />

            {/* Milestone Nodes */}
            {milestoneNodes.map((milestone:any, index) => (
              <g key={milestone._id}>
                {/* Glow effect for current milestone */}
                {milestone.status === 'ongoing' && (
                  <circle
                    cx={milestone.x}
                    cy={milestone.y}
                    r="32"
                    fill="#3b82f6"
                    opacity="0.1"
                    className="animate-pulse"
                  />
                )}

                {/* Node circle */}
                <circle
                  cx={milestone.x}
                  cy={milestone.y}
                  r="24"
                  className={`transition-all duration-300 cursor-pointer hover:r-28 
                    ${getStatusColor(
                    milestone.status
                  )}`}
                  style={{
                    filter:
                      milestone.status === 'current'
                        ? 'drop-shadow(0 0 12px rgba(59, 130, 246, 0.5))'
                        : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
                  }}
                  onClick={() => {
                    console.log("chosen milestone",milestone)
                    setSelectedNode(milestone)
                    // setSelectedMilestone(milestone.id);
                    // setOpenPopover(true);
                  }}
                />

                {/* Icon inside circle */}
                <foreignObject
                 onClick={() => {
                    console.log("chosen milestone",milestone)
                    setSelectedNode(milestone)
                    // setSelectedMilestone(milestone.id);
                    // setOpenPopover(true);
                  }}
                  x={milestone.x - 10}
                  y={milestone.y - 10}
                  width="20"
                  height="20"
                >
                  <div className="flex items-center justify-center h-full cursor-pointer"
                   onClick={() => {
                    console.log("chosen milestone",milestone)
                    setSelectedNode(milestone)
                    // setSelectedMilestone(milestone.id);
                    // setOpenPopover(true);
                  }}>
                    {getStatusIcon(milestone.status)}
                  </div>
                </foreignObject>
              </g>
            ))}
          </svg>
</div>
         {selectedNode && (
            <NodePopover
              node={selectedNode}
              onClose={() => setSelectedNode(null)}
            />
          )}
        </div>

      </CardContent>
     
    </Card>
    
    </>
      )
}
