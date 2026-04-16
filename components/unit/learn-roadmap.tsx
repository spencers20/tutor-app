'use client';

import { useState,useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { CheckCircle2, Lock, Circle, Clock, Zap } from 'lucide-react';
import axios from 'axios';

interface Milestone {
  _id: string;
  title: string;
  description: string;
  status: string;
  timeEstimate: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prerequisites?: string[];
}

const milestonesnodes: Milestone[] = [
  {
    id: '1',
    title: 'Introduction',
    description: 'Get started with programming fundamentals',
    status: 'completed',
    timeEstimate: '2 hours',
    difficulty: 'easy',
    prerequisites: [],
  },
  {
    id: '2',
    title: 'Variables & Data Types',
    description: 'Learn about variables, constants, and data types',
    status: 'completed',
    timeEstimate: '3 hours',
    difficulty: 'easy',
    prerequisites: ['1'],
  },
  {
    id: '3',
    title: 'Control Flow',
    description: 'Master if statements, loops, and logic',
    status: 'current',
    timeEstimate: '4 hours',
    difficulty: 'medium',
    prerequisites: ['2'],
  },
  {
    id: '4',
    title: 'Functions & Methods',
    description: 'Create reusable code with functions',
    status: 'locked',
    timeEstimate: '4 hours',
    difficulty: 'medium',
    prerequisites: ['3'],
  },
  {
    id: '5',
    title: 'Object-Oriented Programming',
    description: 'Learn classes, objects, and inheritance',
    status: 'locked',
    timeEstimate: '5 hours',
    difficulty: 'hard',
    prerequisites: ['4'],
  },
  {
    id: '6',
    title: 'Mini Project',
    description: 'Apply your skills in a real project',
    status: 'locked',
    timeEstimate: '6 hours',
    difficulty: 'hard',
    prerequisites: ['5'],
  },
  {
    id: '7',
    title: 'Advanced Concepts',
    description: 'Explore advanced programming patterns',
    status: 'locked',
    timeEstimate: '5 hours',
    difficulty: 'hard',
    prerequisites: ['6'],
  },
  {
    id: '8',
    title: 'Final Assessment',
    description: 'Test your knowledge and earn your certificate',
    status: 'locked',
    timeEstimate: '2 hours',
    difficulty: 'medium',
    prerequisites: ['7'],
  },
];

interface Milestones{
    _id:string;
    title:string;
    description:string;
    status:string;
    index:string;   
}

interface UnitId{
  id:string|undefined
}

export function LearningRoadmap({id}:UnitId) {
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);
  const [milestones,setMilestones]=useState<Milestone[] | Milestones[]>(milestonesnodes)
  const [openPopover, setOpenPopover] = useState(false);
//   const [milestoneProgress, setMilestoneProgress] = useState<Record<string, 'not-started' | 'in-progress' | 'completed'>>({
//     '1': 'completed',
//     '2': 'completed',
//     '3': 'in-progress',
//     '4': 'not-started',
//     '5': 'not-started',
//     '6': 'not-started',
//     '7': 'not-started',
//     '8': 'not-started',
//   });
  const url='http://localhost:8000/course_units/get_nodes'

   const fetchMilestones=async()=>{
      const nodes=await axios.get(url,{params:{unit_id:id}})
      console.log('alll nodes',nodes)
    //   const VERTICAL_SPACING = 150
  
      if (nodes.data.length >0){
        console.log("there are some nodes")
        console.log('milestones',nodes.data)
        setMilestones(nodes.data)
      }else{
        setMilestones([])
      }
  
    }
    useEffect(()=>{
        fetchMilestones()
      },[])


  const selected = milestones.find((m) => m._id === selectedMilestone);

//   const handleMarkCompleted = (milestoneId: string) => {
//     setMilestoneProgress((prev) => ({
//       ...prev,
//       [milestoneId]: 'completed',
//     }));
//   };


  // Check if prerequisites are completed
//   const isPrerequisiteMet = (milestone: Milestone): boolean => {
//     if (!milestone.prerequisites || milestone.prerequisites.length === 0) {
//       return true;
//     }
//     return milestone.prerequisites.every(
//       (prereqId) => milestoneProgress[prereqId] === 'completed'
//     );
//   };

  // Get difficulty color
//   const getDifficultyColor = (difficulty: string) => {
//     switch (difficulty) {
//       case 'easy':
//         return 'bg-green-100 text-green-700';
//       case 'medium':
//         return 'bg-yellow-100 text-yellow-700';
//       case 'hard':
//         return 'bg-red-100 text-red-700';
//       default:
//         return 'bg-gray-100 text-gray-700';
//     }
//   };

  // Get difficulty label
//   const getDifficultyLabel = (difficulty: string) => {
//     return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
//   };

  // Get node colors based on status
  const getNodeColor = (milestone: Milestone|Milestones) => {
    if (milestone.status === 'completed') return 'bg-green-500 ring-4 ring-green-200';
    if (milestone.status === 'ongoing') return 'bg-blue-500 ring-4 ring-blue-200 animate-pulse';
    if (milestone.status==='pending') return 'bg-gray-400 ring-4 ring-gray-200';
    return 'bg-amber-500 ring-4 ring-amber-200';
  };

  // Calculate progress
//   const completedCount = Object.values(milestoneProgress).filter((p) => p === 'completed').length;
  const completedCount=milestones.filter((m)=>m.status=='completed').length
  const totalCount = milestones.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  // Get current milestone
  const currentMilestone = milestones.find((m) => m.status === 'ongoing');
//   const nextMilestone = milestones.find((m) => m.status === 'locked' && isPrerequisiteMet(m));

  return (
    <div className="w-full bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200 overflow-hidden">
      {/* Header Section with Progress */}
      <div className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h2 className="text-3xl font-bold mb-2">Learning Roadmap</h2>
           
          </div>
          {/* <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
            Continue Learning
          </Button> */}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="font-semibold">Your Progress</span>
            <span className="text-lg font-bold">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-blue-500 rounded-full h-3 overflow-hidden">
            <div
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-blue-100 mt-1">
            {completedCount} of {totalCount} milestones completed
          </p>
        </div>
      </div>

      {/* Main Content with Timeline and Side Panel */}
      <div className="flex">
        {/* Vertical Timeline Container */}

        <div className="flex-1 relative max-h-[700px] overflow-y-auto p-8 pt-6"
             style={{
               scrollBehavior: 'smooth',
               WebkitOverflowScrolling: 'touch',
             }}
        >
          {/* Timeline vertical center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-300 via-blue-500 to-cyan-400 transform -translate-x-1/2" 
               style={{ height: '100%' }}
          />

          {/* Milestone Timeline Items - Zig-zag Layout */}
          <div className="space-y-12 relative">
            {milestones.map((milestone, index) => {
            //   const isLocked = (milestone:Milestone|Milestones)=>{}
            //   const canAccess = !isLocked;
              const isLeftSide = index % 2 === 0;

              return (
                <Popover key={milestone._id} open={selectedMilestone === milestone._id && openPopover} onOpenChange={setOpenPopover}>
                  <PopoverTrigger asChild>
                    <div
                    //   onClick={() => {
                    //     if (canAccess) {
                    //       setSelectedMilestone(milestone.id);
                    //       setOpenPopover(true);
                    //     }
                    //   }}
                      className={`relative group cursor-pointer flex ${isLeftSide ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      {/* Timeline Node - Circle at center */}
                      <div className={`absolute left-1/2 top-0 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform -translate-x-1/2 ${getNodeColor(milestone)} ${milestone.status!=='pending' ? 'hover:scale-125 shadow-xl' : 'opacity-75'}`}
                      >
                        {milestone.status === 'completed' && <CheckCircle2 className="w-7 h-7 text-white" />}
                        {milestone.status === 'ongoing' && <Circle className="w-7 h-7 text-white" />}
                        {milestone.status=='pending' && <Lock className="w-7 h-7 text-white" />}
                        {milestone.status==='pending' && (
                          <div className="w-3 h-3 rounded-full bg-white" />
                        )}
                      </div>

                      {/* Timeline Content Card - Alternating Left/Right */}
                      <div className={`w-5/12 ${isLeftSide ? 'pr-8' : 'pl-8'}`}>
                        <div className={`p-5 rounded-xl border-2 transition-all duration-200 h-full ${
                        milestone.status === 'completed'
                          ? 'border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg hover:shadow-green-200'
                          : milestone.status === 'ongoing'
                            ? 'border-blue-400 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-lg hover:shadow-blue-200 ring-2 ring-blue-200'
                            : milestone.status=='pending'
                              ? 'border-gray-200 bg-gradient-to-br from-gray-50 to-slate-50 opacity-60'
                              : 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-lg hover:shadow-amber-200'
                      }`}>
                        {/* Milestone Number and Title */}
                        <div className="flex items-start gap-3 mb-2">
                          <span className="text-xs font-bold text-slate-500 bg-slate-200 px-2.5 py-1 rounded-full">
                            Step {index + 1}
                          </span>
                          <h3 className="font-bold text-base text-slate-900 group-hover:text-slate-700 transition-colors flex-1">
                            {milestone.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                          {milestone.description}
                        </p>

                        {/* Metadata Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {/* Time Estimate */}
                          {/* <Badge variant="outline" className="text-xs bg-white border-slate-300 text-slate-700">
                            <Clock className="w-3 h-3 mr-1" />
                            {milestone.timeEstimate}
                          </Badge> */}

                          {/* Difficulty */}
                          {/* <Badge className={`text-xs font-semibold ${getDifficultyColor(milestone.difficulty)}`}>
                            <Zap className="w-3 h-3 mr-1" />
                            {getDifficultyLabel(milestone.difficulty)}
                          </Badge> */}
                        </div>

                        {/* Prerequisites - Only show if exists */}
                        {/* {milestone.prerequisites && milestone.prerequisites.length > 0 && (
                          <div className="text-xs text-slate-600 mb-3 pb-3 border-t border-slate-200 pt-3">
                            <p className="font-semibold text-slate-700 mb-1.5">Complete first:</p>
                            <div className="flex flex-wrap gap-1.5">
                              {milestone.prerequisites.map((prereqId) => {
                                const prereq = milestones.find((m) => m.id === prereqId);
                                const isPrereqDone = milestoneProgress[prereqId] === 'completed';
                                return (
                                  <Badge
                                    key={prereqId}
                                    variant="outline"
                                    className={`text-xs ${isPrereqDone ? 'bg-green-100 border-green-300 text-green-700' : 'bg-slate-100 border-slate-300 text-slate-700'}`}
                                  >
                                    {isPrereqDone ? '✓ ' : ''}{prereq?.title}
                                  </Badge>
                                );
                              })}
                            </div>
                          </div>
                        )} */}

                        {/* Progress Button */}
                        {milestone.status!=='pending' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (milestone.status === 'ongoing') {
                                // handleMarkCompleted(milestone.id);
                              }
                            }}
                            disabled={milestone.status === 'pending'}
                            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                              milestone.status === 'completed'
                                ? 'bg-green-600 text-white'
                                : milestone.status === 'ongoing'
                                  ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                                  : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                            }`}
                          >
                            {milestone.status === 'completed'
                              ? 'Completed ✓'
                              : milestone.status === 'ongoing'
                                ? 'Mark Complete'
                                : 'Mark In Progress'}
                          </button>
                        )}
                      </div>
                        </div>
                    </div>
                  </PopoverTrigger>

                  {/* {selected?.id === milestone.id && canAccess && (
                    <PopoverContent className="w-80">
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-bold text-lg">{selected.title}</h3>
                          <p className="text-sm text-slate-600 mt-2">
                            {selected.description}
                          </p>
                        </div>

                        <div className="flex gap-2 flex-wrap">
                          <Badge className={`${getDifficultyColor(selected.difficulty)}`}>
                            {getDifficultyLabel(selected.difficulty)} Level
                          </Badge>
                          <Badge variant="outline">
                            <Clock className="w-3 h-3 mr-1" />
                            {selected.timeEstimate}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-slate-700">
                            Resources:
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                            >
                              Notes
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                            >
                              Video
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                            >
                              Questions
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                            >
                              AI Tutor
                            </Button>
                          </div>
                        </div>

                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          {milestone.status === 'completed'
                            ? 'Review Material'
                            : 'Start Learning'}
                        </Button>
                      </div>
                    </PopoverContent>
                  )} */}
                </Popover>
              );
            })}
          </div>
        </div>

        {/* Sticky Side Panel */}
        <div className="w-80 bg-white border-l border-slate-200 p-6 sticky top-0 h-[700px] overflow-y-auto flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Learning Progress</h3>

          {/* Current Step */}
          {currentMilestone && (
            <div className="mb-8 p-4 bg-blue-50 border-2 border-blue-300 rounded-xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">CURRENT STEP</p>
              <h4 className="font-bold text-slate-900 text-sm mb-1">{currentMilestone.title}</h4>
              <p className="text-xs text-slate-600 mb-3">{currentMilestone.description}</p>
              {/* <div className="flex gap-2">
                <Badge className="bg-blue-600 text-white text-xs"></Badge>
                <Badge variant="outline" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {currentMilestone.timeEstimate}
                </Badge>
              </div> */}
            </div>
          )}

          {/* Next Milestone */}
          {/* {nextMilestone && (
            <div className="mb-8 p-4 bg-amber-50 border-2 border-amber-300 rounded-xl">
              <p className="text-xs font-semibold text-amber-700 mb-2">NEXT MILESTONE</p>
              <h4 className="font-bold text-slate-900 text-sm mb-1">{nextMilestone.title}</h4>
              <p className="text-xs text-slate-600 mb-3">{nextMilestone.description}</p>
              <Badge className={`text-xs ${getDifficultyColor(nextMilestone.difficulty)}`}>
                {getDifficultyLabel(nextMilestone.difficulty)} Level
              </Badge>
            </div>
          )} */}

          {/* Stats */}
          <div className="mt-auto space-y-4 pt-6 border-t border-slate-200">
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2">COMPLETION RATE</p>
              <div className="text-3xl font-bold text-blue-600">{progressPercentage}%</div>
              <p className="text-xs text-slate-500 mt-1">{completedCount} of {totalCount} milestones</p>
            </div>

            {/* <div>
              <p className="text-xs font-semibold text-slate-600 mb-2">ESTIMATED TIME</p>
              <div className="text-lg font-bold text-slate-900">
                {milestones.reduce((acc, m) => {
                  const hours = parseInt(m.timeEstimate.split(' ')[0]);
                  return acc + hours;
                }, 0)} hours
              </div>
            </div> */}

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">
              Resume Learning
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
